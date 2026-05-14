import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ollama } from 'ollama';
import { AiProvider, AiMessage, AiResponse } from './ai-provider.interface';

@Injectable()
export class OllamaProvider implements AiProvider {
  private readonly ollama: Ollama;
  private readonly model: string;
  private readonly logger = new Logger(OllamaProvider.name);

  constructor(private configService: ConfigService) {
    this.ollama = new Ollama({
      host: this.configService.get<string>('OLLAMA_BASE_URL', 'http://localhost:11434'),
    });
    this.model = this.configService.get<string>('OLLAMA_MODEL', 'qwen2.5:7b');
  }

  async generate(system: string, messages: AiMessage[], tools: any[]): Promise<AiResponse> {
    const timeout = this.configService.get<number>('OLLAMA_TIMEOUT_MS', 30000);
    const maxRetries = 3;
    let attempt = 0;

    while (attempt < maxRetries) {
      try {
        const response = await Promise.race([
          this.ollama.chat({
            model: this.model,
            messages: [{ role: 'system', content: system }, ...messages],
            tools: tools,
            stream: false,
          }),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Ollama request timed out')), timeout),
          ),
        ]) as any;

        return {
          content: response.message.content,
          stop_reason: response.done_reason === 'tool_calls' ? 'tool_use' : 'stop',
          tool_calls: response.message.tool_calls,
        };
      } catch (error) {
        attempt++;
        this.logger.error(`Ollama generation failed (attempt ${attempt}/${maxRetries}): ${error.message}`);
        if (attempt >= maxRetries) {
          throw error;
        }
        // Exponential backoff
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
    }

    throw new Error('Ollama generation failed after maximum retries');
  }
}
