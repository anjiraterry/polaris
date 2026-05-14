import { Controller, Get, Patch, Delete, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { ApiStandardResponse } from '../../common/decorators/api-response.decorator';
import { User } from './entities/user.entity';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user' })
  @ApiStandardResponse({ type: User, description: 'Current user returned successfully.' })
  getMe(@Req() req: any) {
    return this.usersService.getMe(req.user.id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user fields' })
  @ApiStandardResponse({ type: User, description: 'User updated successfully.' })
  updateMe(@Req() req: any, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateMe(req.user.id, updateUserDto);
  }

  @Delete('me')
  @ApiOperation({ summary: 'Soft-delete current user account' })
  @ApiStandardResponse({ type: User, description: 'User soft-deleted successfully.' })
  softDeleteMe(@Req() req: any) {
    return this.usersService.softDeleteUser(req.user.id);
  }

  @Get('me/profile')
  @ApiOperation({ summary: 'Get full user profile' })
  @ApiStandardResponse({ description: 'User profile returned successfully.' })
  getProfile(@Req() req: any) {
    return this.usersService.getProfile(req.user.id);
  }

  @Patch('me/profile')
  @ApiOperation({ summary: 'Update user profile fields' })
  @ApiStandardResponse({ description: 'User profile updated successfully.' })
  updateProfile(@Req() req: any, @Body() profileData: any) {
    return this.usersService.updateProfile(req.user.id, profileData);
  }
}
