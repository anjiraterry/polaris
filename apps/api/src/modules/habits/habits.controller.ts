import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { HabitsService } from './habits.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('habits')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Post()
  @ApiStandardResponse({ description: 'Habit created successfully' })
  create(@Req() req: any, @Body() createHabitDto: any) {
    return this.habitsService.create(req.user.id, createHabitDto);
  }

  @Get()
  @ApiStandardResponse({ description: 'List of active habits' })
  findAll(@Req() req: any) {
    return this.habitsService.findAll(req.user.id);
  }

  @Get('today')
  @ApiStandardResponse({ description: 'Habits due today' })
  getTodayHabits(@Req() req: any) {
    return this.habitsService.getTodayHabits(req.user.id);
  }

  @Get(':id')
  @ApiStandardResponse({ description: 'Habit retrieved successfully' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.habitsService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiStandardResponse({ description: 'Habit updated successfully' })
  update(@Req() req: any, @Param('id') id: string, @Body() updateHabitDto: any) {
    return this.habitsService.update(req.user.id, id, updateHabitDto);
  }

  @Delete(':id')
  @ApiStandardResponse({ description: 'Habit soft deleted successfully' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.habitsService.remove(req.user.id, id);
  }

  @Post(':id/log')
  @ApiStandardResponse({ description: 'Habit logged successfully' })
  logHabit(@Req() req: any, @Param('id') id: string, @Body() logData: any) {
    return this.habitsService.logHabit(req.user.id, id, logData);
  }

  @Get(':id/logs')
  @ApiStandardResponse({ description: 'Habit logs history' })
  getLogs(@Req() req: any, @Param('id') id: string) {
    return this.habitsService.getLogs(req.user.id, id);
  }
}
