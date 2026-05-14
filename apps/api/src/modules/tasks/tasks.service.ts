import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.task.create({
      data: { ...data, user_id: userId, created_by: userId },
    });
  }

  async createUnderMilestone(userId: string, goalId: string, milestoneId: string, data: any) {
    return this.prisma.task.create({
      data: { ...data, user_id: userId, goal_id: goalId, milestone_id: milestoneId, created_by: userId },
    });
  }

  async findAll(userId: string, filters: any = {}) {
    return this.prisma.task.findMany({
      where: { user_id: userId, deleted_at: null, ...filters },
      orderBy: { order_index: 'asc' },
    });
  }

  async findOne(userId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, user_id: userId, deleted_at: null },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(userId: string, id: string, data: any) {
    return this.prisma.task.update({
      where: { id, user_id: userId },
      data: { ...data, updated_by: userId },
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.task.update({
      where: { id, user_id: userId },
      data: { deleted_at: new Date(), updated_by: userId },
    });
  }

  async updateStatus(userId: string, id: string, status: any) {
    const data: any = { status, updated_by: userId };
    if (status === 'completed' || status === 'skipped') {
      data.completed_at = new Date();
    }
    return this.prisma.task.update({
      where: { id, user_id: userId },
      data,
    });
  }
}
