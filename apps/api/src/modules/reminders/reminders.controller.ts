import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { RemindersService } from './reminders.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('reminders')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('reminders')
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Post()
  @ApiStandardResponse({ description: 'Reminder created successfully' })
  create(@Req() req: any, @Body() createReminderDto: any) {
    return this.remindersService.create(req.user.id, createReminderDto);
  }

  @Get()
  @ApiStandardResponse({ description: 'List of reminders' })
  findAll(@Req() req: any) {
    return this.remindersService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiStandardResponse({ description: 'Reminder retrieved successfully' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.remindersService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiStandardResponse({ description: 'Reminder updated successfully' })
  update(@Req() req: any, @Param('id') id: string, @Body() updateReminderDto: any) {
    return this.remindersService.update(req.user.id, id, updateReminderDto);
  }

  @Delete(':id')
  @ApiStandardResponse({ description: 'Reminder deleted successfully' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.remindersService.remove(req.user.id, id);
  }
}
