import { Controller, Post, Patch, Delete, Get, Param, Body, UseGuards, Req } from '@nestjs/common';
import { McpAuthGuard } from '../../common/guards/mcp-auth.guard';
import { GoalsService } from '../goals/goals.service';
import { HabitsService } from '../habits/habits.service';
import { TasksService } from '../tasks/tasks.service';
import { RemindersService } from '../reminders/reminders.service';
import { AnalyticsService } from '../analytics/analytics.service';
import { MilestonesService } from '../milestones/milestones.service';
import { ApiTags, ApiExcludeController } from '@nestjs/swagger';

@ApiTags('internal')
@ApiExcludeController()
@UseGuards(McpAuthGuard)
@Controller('internal')
export class InternalController {
  constructor(
    private readonly goalsService: GoalsService,
    private readonly habitsService: HabitsService,
    private readonly tasksService: TasksService,
    private readonly remindersService: RemindersService,
    private readonly analyticsService: AnalyticsService,
    private readonly milestonesService: MilestonesService,
  ) {}

  // --- GOALS ---
  @Post('goals')
  createGoal(@Req() req: any, @Body() data: any) { return this.goalsService.create(req.user.id, data); }

  @Patch('goals/:id')
  updateGoal(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.goalsService.update(req.user.id, id, data); }

  @Patch('goals/:id/status')
  updateGoalStatus(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.goalsService.updateStatus(req.user.id, id, data); }

  @Delete('goals/:id')
  deleteGoal(@Req() req: any, @Param('id') id: string) { return this.goalsService.remove(req.user.id, id); }

  @Post('goals/:id/milestones')
  addMilestone(@Req() req: any, @Param('id') id: string, @Body() data: any) { 
    return this.milestonesService.create(req.user.id, id, data);
  }

  // --- HABITS ---
  @Post('habits')
  createHabit(@Req() req: any, @Body() data: any) { return this.habitsService.create(req.user.id, data); }

  @Post('habits/:id/log')
  logHabit(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.habitsService.logHabit(req.user.id, id, data); }

  @Patch('habits/:id/toggle')
  toggleHabit(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.habitsService.update(req.user.id, id, data); }

  @Get('habits/:id/streak')
  getStreak(@Req() req: any, @Param('id') id: string) { return this.habitsService.findOne(req.user.id, id); /* Requires actual getStreak method */ }

  // --- TASKS ---
  @Post('tasks')
  createTask(@Req() req: any, @Body() data: any) { return this.tasksService.create(req.user.id, data); }

  @Patch('tasks/:id/complete')
  completeTask(@Req() req: any, @Param('id') id: string) { return this.tasksService.updateStatus(req.user.id, id, { status: 'completed' }); }

  @Delete('tasks/:id')
  deleteTask(@Req() req: any, @Param('id') id: string) { return this.tasksService.remove(req.user.id, id); }

  // --- REMINDERS ---
  @Post('reminders')
  createReminder(@Req() req: any, @Body() data: any) { return this.remindersService.create(req.user.id, data); }

  @Patch('reminders/:id')
  updateReminder(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.remindersService.update(req.user.id, id, data); }

  @Delete('reminders/:id')
  deleteReminder(@Req() req: any, @Param('id') id: string) { return this.remindersService.remove(req.user.id, id); }

  @Patch('reminders/:id/toggle')
  toggleReminder(@Req() req: any, @Param('id') id: string, @Body() data: any) { return this.remindersService.update(req.user.id, id, data); }

  // --- READS ---
  @Get('goals')
  getGoals(@Req() req: any) { return this.goalsService.findAll(req.user.id); }

  @Get('habits')
  getHabits(@Req() req: any) { return this.habitsService.findAll(req.user.id); }

  @Get('reminders')
  getReminders(@Req() req: any) { return this.remindersService.findAll(req.user.id); }

  @Get('analytics/summary')
  getTodaySummary(@Req() req: any) { return this.analyticsService.getSummary(req.user.id, 'today'); }
}
