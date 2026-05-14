import { Controller, Get, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { MemoryService } from './memory.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('memory')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('memory')
export class MemoryController {
  constructor(private readonly memoryService: MemoryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all user memories' })
  @ApiStandardResponse({ description: 'List of memories' })
  findAll(@Req() req: any) {
    return this.memoryService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific memory' })
  @ApiStandardResponse({ description: 'Memory retrieved' })
  findOne(@Req() req: any, @Param('id') id: string) {
    return this.memoryService.findOne(req.user.id, id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a memory' })
  @ApiStandardResponse({ description: 'Memory deleted' })
  remove(@Req() req: any, @Param('id') id: string) {
    return this.memoryService.remove(req.user.id, id);
  }
}
