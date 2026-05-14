import { Module } from '@nestjs/common';
import { AiContextController } from './ai-context.controller';
import { AiContextService } from './ai-context.service';

@Module({
  controllers: [AiContextController],
  providers: [AiContextService]
})
export class AiContextModule {}
