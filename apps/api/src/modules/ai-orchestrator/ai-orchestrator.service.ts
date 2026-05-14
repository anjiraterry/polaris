import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { MessageRole, ToolCallStatus } from '@prisma/client';
import { OllamaProvider } from './providers/ollama.provider';
import { McpClient } from './mcp.client';
import { buildSystemPrompt } from './prompts/system.prompt';
import { AiContextService } from '../ai-context/ai-context.service';
import { ConfigService } from '@nestjs/config';
import { ALL_TOOLS } from './tools/all.tools';

@Injectable()
export class AiOrchestratorService {
  private readonly logger = new Logger(AiOrchestratorService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly ollamaProvider: OllamaProvider,
    private readonly mcpClient: McpClient,
    private readonly aiContextService: AiContextService,
    private readonly configService: ConfigService,
  ) {}

  async chat(userId: string, data: any) {
    const { conversation_id, message } = data;
    const startTime = Date.now();
    
    let conversationId = conversation_id;

    if (!conversationId) {
      const conv = await this.prisma.conversation.create({
        data: { user_id: userId, created_by: userId, title: 'New Conversation' }
      });
      conversationId = conv.id;
    }

    // 1. Fetch user context
    const context = await this.aiContextService.getContext(userId);
    const systemPrompt = buildSystemPrompt(context);

    // 2. Fetch history (server-side trimming)
    const maxHistory = this.configService.get<number>('AI_MAX_HISTORY_MESSAGES', 10);
    const recentMessages = await this.prisma.message.findMany({
      where: { conversation_id: conversationId },
      orderBy: { created_at: 'desc' },
      take: maxHistory,
    });
    const history = recentMessages.reverse().map(m => ({
      role: m.role as any,
      content: m.content,
    }));

    // 3. Save user message
    const userMsg = await this.prisma.message.create({
      data: {
        conversation_id: conversationId,
        user_id: userId,
        role: MessageRole.user,
        content: message,
      }
    });

    // 4. Initial call to Qwen
    const modelStartTime = Date.now();
    let aiResponse = await this.ollamaProvider.generate(systemPrompt, [...history, { role: 'user', content: message }], ALL_TOOLS);
    const modelLatency = Date.now() - modelStartTime;

    const actionsTaken = [];
    let loopCount = 0;
    const maxLoops = this.configService.get<number>('AI_MAX_TOOL_LOOPS', 5);

    // 5. Tool loop
    while (aiResponse.stop_reason === 'tool_use' && loopCount < maxLoops) {
      if (!aiResponse.tool_calls || aiResponse.tool_calls.length === 0) break;
      loopCount++;
      const toolCall = aiResponse.tool_calls[0];

      // Persist pending tool call
      const toolCallRecord = await this.prisma.aiToolCall.create({
        data: {
          conversation_id: conversationId,
          message_id: userMsg.id, // Linking to user message for now, in spec it's assistant message
          user_id: userId,
          tool_name: toolCall.function.name,
          tool_input: toolCall.function.arguments,
          status: ToolCallStatus.pending,
        }
      });

      const toolStartTime = Date.now();
      let result;
      try {
        result = await this.mcpClient.execute(toolCall.function.name, toolCall.function.arguments, userId);
        
        await this.prisma.aiToolCall.update({
          where: { id: toolCallRecord.id },
          data: {
            tool_result: result,
            status: ToolCallStatus.success,
            executed_at: new Date(),
          }
        });

        actionsTaken.push({ tool: toolCall.function.name, status: 'success', result });
      } catch (error) {
        result = { error: error.message };
        await this.prisma.aiToolCall.update({
          where: { id: toolCallRecord.id },
          data: {
            error_message: error.message,
            status: ToolCallStatus.failed,
            executed_at: new Date(),
          }
        });
        actionsTaken.push({ tool: toolCall.function.name, status: 'failed', error: error.message });
      }

      const toolLatency = Date.now() - toolStartTime;
      this.logger.log(`Tool ${toolCall.function.name} latency: ${toolLatency}ms`);

      // Feed back to model
      aiResponse = await this.ollamaProvider.generate(systemPrompt, [
        ...history,
        { role: 'user', content: message },
        { role: 'assistant', content: '', tool_calls: aiResponse.tool_calls },
        { role: 'tool', content: JSON.stringify(result), tool_call_id: toolCall.id }
      ] as any, ALL_TOOLS);
    }

    // 6. Save final assistant message
    const aiMsg = await this.prisma.message.create({
      data: {
        conversation_id: conversationId,
        user_id: userId,
        role: MessageRole.assistant,
        content: aiResponse.content,
      }
    });

    // Structured logging
    const totalLatency = Date.now() - startTime;
    this.logger.log(`Chat total latency: ${totalLatency}ms, model: ${modelLatency}ms, loops: ${loopCount}`);

    // Update conversation
    await this.prisma.conversation.update({
      where: { id: conversationId },
      data: { last_message_at: new Date() }
    });

    return {
      message: aiMsg,
      conversation_id: conversationId,
      actions_taken: actionsTaken,
    };
  }

  async getConversations(userId: string) {
    return this.prisma.conversation.findMany({
      where: { user_id: userId, deleted_at: null },
      orderBy: { updated_at: 'desc' }
    });
  }

  async getConversation(userId: string, id: string) {
    const conv = await this.prisma.conversation.findFirst({
      where: { id, user_id: userId, deleted_at: null },
      include: { messages: { orderBy: { created_at: 'asc' } } }
    });
    if (!conv) throw new NotFoundException('Conversation not found');
    return conv;
  }

  async deleteConversation(userId: string, id: string) {
    return this.prisma.conversation.update({
      where: { id, user_id: userId },
      data: { deleted_at: new Date() }
    });
  }
}
