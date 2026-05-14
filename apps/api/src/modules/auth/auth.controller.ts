import { Controller, Post, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { UsersService } from '../users/users.service';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('sync')
  @UseGuards(SupabaseAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Sync Supabase auth user to the local users table' })
  @ApiStandardResponse({ type: User, description: 'User synced successfully' })
  async syncUser(@Req() req: any) {
    const { id, email } = req.user;
    return this.usersService.syncUser(id, email);
  }
}
