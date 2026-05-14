import { Controller, Get, Patch, Param, Delete, UseGuards, Req, Post, Body } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('notifications')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all notifications' })
  @ApiStandardResponse({ description: 'List of notifications' })
  findAll(@Req() req: any) {
    return this.notificationsService.findAll(req.user.id);
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Get unread notifications count' })
  @ApiStandardResponse({ description: 'Unread count retrieved' })
  getUnreadCount(@Req() req: any) {
    return this.notificationsService.getUnreadCount(req.user.id);
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Mark all notifications as read' })
  @ApiStandardResponse({ description: 'All marked as read' })
  markAllAsRead(@Req() req: any) {
    return this.notificationsService.markAllAsRead(req.user.id);
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark a notification as read' })
  @ApiStandardResponse({ description: 'Notification marked as read' })
  markAsRead(@Req() req: any, @Param('id') id: string) {
    return this.notificationsService.markAsRead(req.user.id, id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a notification' })
  @ApiStandardResponse({ description: 'Notification deleted' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.notificationsService.remove(req.user.id, id);
  }

  @Post('devices')
  @ApiOperation({ summary: 'Register a push notification device' })
  @ApiStandardResponse({ description: 'Device registered successfully' })
  addDevice(@Req() req: any, @Body() deviceData: any) {
    return this.notificationsService.addDevice(req.user.id, deviceData);
  }

  @Delete('devices/:token')
  @ApiOperation({ summary: 'Remove a push notification device' })
  @ApiStandardResponse({ description: 'Device removed successfully' })
  removeDevice(@Req() req: any, @Param('token') token: string) {
    return this.notificationsService.removeDevice(req.user.id, token);
  }
}
