import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req } from '@nestjs/common';
import { FocusSessionsService } from './focus-sessions.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('focus-sessions')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('focus-sessions')
export class FocusSessionsController {
  constructor(private readonly focusSessionsService: FocusSessionsService) {}

  @Post('start')
  @ApiOperation({ summary: 'Start a focus session' })
  @ApiStandardResponse({ description: 'Focus session started' })
  start(@Req() req: any, @Body() startSessionDto: any) {
    return this.focusSessionsService.startSession(req.user.id, startSessionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all focus sessions' })
  @ApiStandardResponse({ description: 'List of focus sessions' })
  findAll(@Req() req: any) {
    return this.focusSessionsService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific focus session' })
  @ApiStandardResponse({ description: 'Focus session retrieved' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.focusSessionsService.findOne(req.user.id, id);
  }

  @Patch(':id/complete')
  @ApiOperation({ summary: 'Complete a focus session' })
  @ApiStandardResponse({ description: 'Focus session completed' })
  complete(@Req() req: any, @Param('id') id: string, @Body() data: any) {
    return this.focusSessionsService.completeSession(req.user.id, id, data);
  }

  @Patch(':id/interrupt')
  @ApiOperation({ summary: 'Register an interruption' })
  @ApiStandardResponse({ description: 'Interruption recorded' })
  interrupt(@Req() req: any, @Param('id') id: string) {
    return this.focusSessionsService.interruptSession(req.user.id, id);
  }

  @Patch(':id/abandon')
  @ApiOperation({ summary: 'Abandon a focus session' })
  @ApiStandardResponse({ description: 'Focus session abandoned' })
  abandon(@Req() req: any, @Param('id') id: string) {
    return this.focusSessionsService.abandonSession(req.user.id, id);
  }
}
