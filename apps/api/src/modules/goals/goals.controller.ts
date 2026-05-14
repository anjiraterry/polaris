import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { GoalsService } from './goals.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('goals')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('goals')
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Post()
  @ApiStandardResponse({ description: 'Goal created successfully' })
  create(@Req() req: any, @Body() createGoalDto: any) {
    return this.goalsService.create(req.user.id, createGoalDto);
  }

  @Get()
  @ApiStandardResponse({ description: 'List of active goals' })
  findAll(@Req() req: any) {
    return this.goalsService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiStandardResponse({ description: 'Goal retrieved successfully' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.goalsService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiStandardResponse({ description: 'Goal updated successfully' })
  update(@Req() req: any, @Param('id') id: string, @Body() updateGoalDto: any) {
    return this.goalsService.update(req.user.id, id, updateGoalDto);
  }

  @Delete(':id')
  @ApiStandardResponse({ description: 'Goal deleted successfully' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.goalsService.remove(req.user.id, id);
  }

  @Patch(':id/status')
  @ApiStandardResponse({ description: 'Goal status updated successfully' })
  updateStatus(@Req() req: any, @Param('id') id: string, @Body('status') status: any) {
    return this.goalsService.updateStatus(req.user.id, id, status);
  }

  @Patch(':id/progress')
  @ApiStandardResponse({ description: 'Goal progress updated successfully' })
  updateProgress(@Req() req: any, @Param('id') id: string, @Body('progress') progress: number) {
    return this.goalsService.updateProgress(req.user.id, id, progress);
  }
}
