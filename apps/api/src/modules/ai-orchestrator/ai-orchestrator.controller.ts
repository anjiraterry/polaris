import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { AiOrchestratorService } from './ai-orchestrator.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('ai-chat')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('ai/chat')
export class AiOrchestratorController {
  constructor(private readonly aiOrchestratorService: AiOrchestratorService) {}

  @Post()
  @ApiOperation({ summary: 'Send message to AI Orchestrator' })
  @ApiStandardResponse({ description: 'AI reply and tool calls' })
  chat(@Req() req: any, @Body() chatData: any) {
    return this.aiOrchestratorService.chat(req.user.id, chatData);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Get all AI conversations' })
  @ApiStandardResponse({ description: 'List of conversations' })
  getConversations(@Req() req: any) {
    return this.aiOrchestratorService.getConversations(req.user.id);
  }

  @Get('conversations/:id')
  @ApiOperation({ summary: 'Get a specific conversation' })
  @ApiStandardResponse({ description: 'Conversation details' })
  getConversation(@Req() req: any, @Param('id') id: string) {
    return this.aiOrchestratorService.getConversation(req.user.id, id);
  }

  @Delete('conversations/:id')
  @ApiOperation({ summary: 'Delete a conversation' })
  @ApiStandardResponse({ description: 'Conversation deleted' })
  deleteConversation(@Req() req: any, @Param('id') id: string) {
    return this.aiOrchestratorService.deleteConversation(req.user.id, id);
  }
}
