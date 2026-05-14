import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HabitsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: any) {
    // Create habit and initial streak
    return this.prisma.$transaction(async (tx) => {
      const habit = await tx.habit.create({
        data: { ...data, user_id: userId, created_by: userId },
      });
      await tx.streak.create({
        data: { habit_id: habit.id, user_id: userId },
      });
      return habit;
    });
  }

  async findAll(userId: string) {
    return this.prisma.habit.findMany({
      where: { user_id: userId, deleted_at: null },
    });
  }

  async getTodayHabits(userId: string) {
    // Basic implementation: just returns active habits. Real logic would use frequency_days
    return this.prisma.habit.findMany({
      where: { user_id: userId, deleted_at: null },
    });
  }

  async findOne(userId: string, id: string) {
    const habit = await this.prisma.habit.findFirst({
      where: { id, user_id: userId, deleted_at: null },
      include: { streak: true },
    });
    if (!habit) throw new NotFoundException('Habit not found');
    return habit;
  }

  async update(userId: string, id: string, data: any) {
    return this.prisma.habit.update({
      where: { id, user_id: userId },
      data: { ...data, updated_by: userId },
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.habit.update({
      where: { id, user_id: userId },
      data: { deleted_at: new Date(), updated_by: userId },
    });
  }

  async logHabit(userId: string, id: string, data: any) {
    const date = new Date(data.logged_at).toISOString().split('T')[0];
    const idempotencyKey = `${id}:${date}`;
    
    // Check for existing log
    const existing = await this.prisma.habitLog.findUnique({
      where: { idempotency_key: idempotencyKey }
    });

    if (existing && existing.status === data.status) {
      throw new ConflictException('Habit already logged with this status for this date', { description: 'DUPLICATE_HABIT_LOG' });
    }

    // Upsert the log
    const log = await this.prisma.habitLog.upsert({
      where: { idempotency_key: idempotencyKey },
      create: {
        habit_id: id,
        user_id: userId,
        status: data.status,
        note: data.note,
        idempotency_key: idempotencyKey,
        logged_at: new Date(data.logged_at),
        created_by: userId
      },
      update: {
        status: data.status,
        note: data.note
      }
    });

    // TODO: Update streak logic via streaks service/module
    return log;
  }

  async getLogs(userId: string, id: string) {
    return this.prisma.habitLog.findMany({
      where: { habit_id: id, user_id: userId },
      orderBy: { logged_at: 'desc' }
    });
  }
}
