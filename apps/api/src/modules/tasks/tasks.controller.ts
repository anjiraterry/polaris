import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('tasks')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('tasks')
  @ApiStandardResponse({ description: 'Task created successfully' })
  create(@Req() req: any, @Body() createTaskDto: any) {
    return this.tasksService.create(req.user.id, createTaskDto);
  }

  @Post('goals/:goalId/milestones/:milestoneId/tasks')
  @ApiStandardResponse({ description: 'Task created under milestone' })
  createUnderMilestone(
    @Req() req: any,
    @Param('goalId') goalId: string,
    @Param('milestoneId') milestoneId: string,
    @Body() createTaskDto: any
  ) {
    return this.tasksService.createUnderMilestone(req.user.id, goalId, milestoneId, createTaskDto);
  }

  @Get('tasks')
  @ApiStandardResponse({ description: 'List of tasks' })
  findAll(@Req() req: any, @Query() filters: any) {
    return this.tasksService.findAll(req.user.id, filters);
  }

  @Get('goals/:goalId/milestones/:milestoneId/tasks')
  @ApiStandardResponse({ description: 'List of tasks under milestone' })
  findAllUnderMilestone(
    @Req() req: any,
    @Param('goalId') goalId: string,
    @Param('milestoneId') milestoneId: string
  ) {
    return this.tasksService.findAll(req.user.id, { goal_id: goalId, milestone_id: milestoneId });
  }

  @Get('tasks/:id')
  @ApiStandardResponse({ description: 'Task retrieved successfully' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.tasksService.findOne(req.user.id, id);
  }

  @Patch('tasks/:id')
  @ApiStandardResponse({ description: 'Task updated successfully' })
  update(@Req() req: any, @Param('id') id: string, @Body() updateTaskDto: any) {
    return this.tasksService.update(req.user.id, id, updateTaskDto);
  }

  @Delete('tasks/:id')
  @ApiStandardResponse({ description: 'Task soft deleted successfully' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.tasksService.remove(req.user.id, id);
  }

  @Patch('tasks/:id/complete')
  @ApiStandardResponse({ description: 'Task marked as complete' })
  complete(@Req() req: any, @Param('id') id: string) {
    return this.tasksService.updateStatus(req.user.id, id, 'completed');
  }

  @Patch('tasks/:id/skip')
  @ApiStandardResponse({ description: 'Task marked as skipped' })
  skip(@Req() req: any, @Param('id') id: string) {
    return this.tasksService.updateStatus(req.user.id, id, 'skipped');
  }
}
