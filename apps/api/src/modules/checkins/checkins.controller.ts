import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req } from '@nestjs/common';
import { CheckinsService } from './checkins.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('checkins')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('checkins')
export class CheckinsController {
  constructor(private readonly checkinsService: CheckinsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a daily check-in' })
  @ApiStandardResponse({ description: 'Check-in created' })
  create(@Req() req: any, @Body() createCheckinDto: any) {
    return this.checkinsService.create(req.user.id, createCheckinDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all check-ins' })
  @ApiStandardResponse({ description: 'List of check-ins' })
  findAll(@Req() req: any) {
    return this.checkinsService.findAll(req.user.id);
  }

  @Get('today')
  @ApiOperation({ summary: 'Get today check-in' })
  @ApiStandardResponse({ description: 'Today check-in retrieved' })
  getToday(@Req() req: any) {
    return this.checkinsService.getToday(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific check-in' })
  @ApiStandardResponse({ description: 'Check-in retrieved' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.checkinsService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a check-in' })
  @ApiStandardResponse({ description: 'Check-in updated' })
  update(@Req() req: any, @Param('id') id: string, @Body() updateCheckinDto: any) {
    return this.checkinsService.update(req.user.id, id, updateCheckinDto);
  }
}
