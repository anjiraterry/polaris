import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { MilestonesService } from './milestones.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('milestones')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('goals/:goalId/milestones')
export class MilestonesController {
  constructor(private readonly milestonesService: MilestonesService) {}

  @Post()
  @ApiStandardResponse({ description: 'Milestone created successfully' })
  create(@Req() req: any, @Param('goalId') goalId: string, @Body() createMilestoneDto: any) {
    return this.milestonesService.create(req.user.id, goalId, createMilestoneDto);
  }

  @Get()
  @ApiStandardResponse({ description: 'List of milestones for a goal' })
  findAll(@Req() req: any, @Param('goalId') goalId: string) {
    return this.milestonesService.findAll(req.user.id, goalId);
  }

  @Patch(':id')
  @ApiStandardResponse({ description: 'Milestone updated successfully' })
  update(@Req() req: any, @Param('goalId') goalId: string, @Param('id') id: string, @Body() updateMilestoneDto: any) {
    return this.milestonesService.update(req.user.id, goalId, id, updateMilestoneDto);
  }

  @Delete(':id')
  @ApiStandardResponse({ description: 'Milestone deleted successfully' })
  remove(@Req() req: any, @Param('goalId') goalId: string, @Param('id') id: string) {
    return this.milestonesService.remove(req.user.id, goalId, id);
  }

  @Patch(':id/complete')
  @ApiStandardResponse({ description: 'Milestone completed successfully' })
  complete(@Req() req: any, @Param('goalId') goalId: string, @Param('id') id: string) {
    return this.milestonesService.complete(req.user.id, goalId, id);
  }
}
