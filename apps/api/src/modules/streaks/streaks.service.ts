import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class StreaksService {
  constructor(private readonly prisma: PrismaService) {}

  async recoverStreak(userId: string, habitId: string) {
    const streak = await this.prisma.streak.findUnique({
      where: { habit_id: habitId },
      include: { habit: true },
    });

    if (!streak || streak.habit.user_id !== userId) {
      throw new NotFoundException('Streak not found for this habit');
    }

    if (streak.grace_period_used) {
      throw new BadRequestException('Grace period already used for this streak', { description: 'GRACE_ALREADY_USED' });
    }

    // Recover the streak
    return this.prisma.streak.update({
      where: { id: streak.id },
      data: {
        grace_period_used: true,
        grace_used_at: new Date(),
        // Logic to restore current_streak based on previous longest or standard restore policy goes here
        // Assuming we restore current_streak to what it was
      },
    });
  }
}
