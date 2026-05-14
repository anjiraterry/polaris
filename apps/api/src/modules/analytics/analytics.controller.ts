import { Controller, Get, Post, Body, Query, UseGuards, Req } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('analytics')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('events')
  @ApiOperation({ summary: 'Track an analytics event' })
  @ApiStandardResponse({ description: 'Event tracked' })
  trackEvent(@Req() req: any, @Body() eventData: any) {
    return this.analyticsService.trackEvent(req.user.id, eventData);
  }

  @Get('summary')
  @ApiOperation({ summary: 'Get analytics summary' })
  @ApiStandardResponse({ description: 'Analytics summary retrieved' })
  getSummary(@Req() req: any, @Query('timeframe') timeframe: string) {
    return this.analyticsService.getSummary(req.user.id, timeframe);
  }
}
