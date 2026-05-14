import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { AiContextService } from './ai-context.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('ai-context')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('ai/context')
export class AiContextController {
  constructor(private readonly aiContextService: AiContextService) {}

  @Get()
  @ApiOperation({ summary: 'Get aggregated AI context' })
  @ApiStandardResponse({ description: 'AI context retrieved successfully' })
  getContext(@Req() req: any, @Query('mode') mode: string) {
    return this.aiContextService.getContext(req.user.id, mode);
  }
}
