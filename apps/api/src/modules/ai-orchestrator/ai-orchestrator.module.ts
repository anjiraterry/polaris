import { Module } from '@nestjs/common';
import { AiOrchestratorService } from './ai-orchestrator.service';
import { AiOrchestratorController } from './ai-orchestrator.controller';
import { OllamaProvider } from './providers/ollama.provider';
import { McpClient } from './mcp.client';
import { AiContextModule } from '../ai-context/ai-context.module';

@Module({
  imports: [AiContextModule],
  controllers: [AiOrchestratorController],
  providers: [AiOrchestratorService, OllamaProvider, McpClient],
  exports: [AiOrchestratorService],
})
export class AiOrchestratorModule {}
