import { Controller, Post, Param, UseGuards, Req } from '@nestjs/common';
import { StreaksService } from './streaks.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';

@ApiTags('streaks')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('habits/:habitId/streak')
export class StreaksController {
  constructor(private readonly streaksService: StreaksService) {}

  @Post('recover')
  @ApiStandardResponse({ description: 'Grace period applied and streak recovered' })
  recover(@Req() req: any, @Param('habitId') habitId: string) {
    return this.streaksService.recoverStreak(req.user.id, habitId);
  }
}
