import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AiContextService {
  constructor(private readonly prisma: PrismaService) {}

  async getContext(userId: string, mode: string = 'standard') {
    // 1. Fetch user profile
    const profile = await this.prisma.userProfile.findUnique({
      where: { user_id: userId },
    });

    // 2. Fetch active goals and tasks (simplified for demonstration)
    const activeGoals = await this.prisma.goal.findMany({
      where: { user_id: userId, status: 'active', deleted_at: null },
      include: { tasks: { where: { status: 'pending', deleted_at: null } } }
    });

    // 3. Fetch today's habits
    const today = new Date().toISOString().split('T')[0];
    const habits = await this.prisma.habit.findMany({
      where: { user_id: userId, deleted_at: null },
    });

    // 4. Fetch memory fragments (top relevant ones - simple implementation here)
    const memories = await this.prisma.userMemory.findMany({
      where: { user_id: userId },
      orderBy: { last_observed_at: 'desc' },
      take: 10,
    });

    return {
      profile,
      active_goals: activeGoals,
      habits,
      memories,
      mode,
    };
  }
}
