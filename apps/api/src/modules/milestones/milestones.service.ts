import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MilestonesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, goalId: string, data: any) {
    return this.prisma.milestone.create({
      data: { ...data, goal_id: goalId, created_by: userId },
    });
  }

  async findAll(userId: string, goalId: string) {
    return this.prisma.milestone.findMany({
      where: { goal_id: goalId, goal: { user_id: userId }, deleted_at: null },
      orderBy: { order_index: 'asc' },
    });
  }

  async update(userId: string, goalId: string, id: string, data: any) {
    return this.prisma.milestone.update({
      where: { id, goal_id: goalId, goal: { user_id: userId } },
      data: { ...data, updated_by: userId },
    });
  }

  async remove(userId: string, goalId: string, id: string) {
    return this.prisma.milestone.update({
      where: { id, goal_id: goalId, goal: { user_id: userId } },
      data: { deleted_at: new Date(), updated_by: userId },
    });
  }

  async complete(userId: string, goalId: string, id: string) {
    return this.prisma.milestone.update({
      where: { id, goal_id: goalId, goal: { user_id: userId } },
      data: { status: 'completed', completed_at: new Date(), progress: 100, updated_by: userId },
    });
  }
}
