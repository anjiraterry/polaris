import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class GoalsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.goal.create({
      data: { ...data, user_id: userId, created_by: userId },
    });
  }

  async findAll(userId: string) {
    return this.prisma.goal.findMany({
      where: { user_id: userId, deleted_at: null },
    });
  }

  async findOne(userId: string, id: string) {
    const goal = await this.prisma.goal.findFirst({
      where: { id, user_id: userId, deleted_at: null },
      include: { milestones: true, tasks: true },
    });
    if (!goal) throw new NotFoundException('Goal not found');
    return goal;
  }

  async update(userId: string, id: string, data: any) {
    return this.prisma.goal.update({
      where: { id, user_id: userId },
      data: { ...data, updated_by: userId },
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.goal.update({
      where: { id, user_id: userId },
      data: { deleted_at: new Date(), updated_by: userId },
    });
  }

  async updateStatus(userId: string, id: string, status: any) {
    const data: any = { status, updated_by: userId };
    if (status === 'completed') {
      data.completed_at = new Date();
      data.progress = 100;
    }
    return this.prisma.goal.update({
      where: { id, user_id: userId },
      data,
    });
  }

  async updateProgress(userId: string, id: string, progress: number) {
    return this.prisma.goal.update({
      where: { id, user_id: userId },
      data: { progress, updated_by: userId },
    });
  }
}
