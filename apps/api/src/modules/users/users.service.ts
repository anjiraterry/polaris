import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async syncUser(id: string, email: string) {
    // Upsert user to ensure they exist in our DB
    const user = await this.prisma.user.upsert({
      where: { id },
      update: { email }, // Update email if it changed in Supabase
      create: {
        id,
        email,
        auth_provider: 'supabase',
        is_verified: true, // Assuming Supabase verifies email
      },
    });

    // Ensure a profile exists for this user
    await this.prisma.userProfile.upsert({
      where: { user_id: id },
      update: {},
      create: {
        user_id: id,
      },
    });

    return user;
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deleted_at: null },
      include: { profile: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateMe(userId: string, updateUserDto: UpdateUserDto) {
    // Only allow updating certain fields (e.g. auth_provider, email normally handled by Supabase)
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        ...updateUserDto,
        updated_by: userId,
      },
    });
  }

  async softDeleteUser(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        deleted_at: new Date(),
        updated_by: userId,
      },
    });
  }

  async getProfile(userId: string) {
    const profile = await this.prisma.userProfile.findUnique({
      where: { user_id: userId },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async updateProfile(userId: string, profileData: any) {
    return this.prisma.userProfile.update({
      where: { user_id: userId },
      data: {
        ...profileData,
        updated_by: userId,
      },
    });
  }
}
