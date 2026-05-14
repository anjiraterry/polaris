import { Controller, Get, Post, Body, Patch, UseGuards, Req } from '@nestjs/common';
import { NotificationsService } from '../notifications.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../../common/decorators/api-response.decorator';

@ApiTags('notification-rules')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('notifications/rules')
export class RulesController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get user notification rules' })
  @ApiStandardResponse({ description: 'Notification rules retrieved' })
  getRules(@Req() req: any) {
    return this.notificationsService.getRules(req.user.id);
  }

  @Patch()
  @ApiOperation({ summary: 'Update notification rules' })
  @ApiStandardResponse({ description: 'Notification rules updated' })
  updateRules(@Req() req: any, @Body() updateRulesDto: any) {
    return this.notificationsService.updateRules(req.user.id, updateRulesDto);
  }

  @Post('pause')
  @ApiOperation({ summary: 'Globally pause notifications' })
  @ApiStandardResponse({ description: 'Notifications paused' })
  pauseNotifications(@Req() req: any) {
    return this.notificationsService.pauseNotifications(req.user.id);
  }

  @Post('resume')
  @ApiOperation({ summary: 'Resume notifications' })
  @ApiStandardResponse({ description: 'Notifications resumed' })
  resumeNotifications(@Req() req: any) {
    return this.notificationsService.resumeNotifications(req.user.id);
  }
}
