import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FocusSessionsService {
  constructor(private readonly prisma: PrismaService) {}

  async startSession(userId: string, data: any) {
    // Check if there is already an active session
    const active = await this.prisma.focusSession.findFirst({
      where: { user_id: userId, status: 'active', deleted_at: null }
    });

    if (active) {
      throw new BadRequestException('An active focus session already exists');
    }

    return this.prisma.focusSession.create({
      data: {
        ...data,
        user_id: userId,
        started_at: new Date(),
        status: 'active',
        created_by: userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.focusSession.findMany({
      where: { user_id: userId, deleted_at: null },
      orderBy: { started_at: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const session = await this.prisma.focusSession.findFirst({
      where: { id, user_id: userId, deleted_at: null },
    });
    if (!session) throw new NotFoundException('Focus session not found');
    return session;
  }

  async completeSession(userId: string, id: string, data: any) {
    const session = await this.findOne(userId, id);
    if (session.status !== 'active') throw new BadRequestException('Session is not active');

    const endedAt = new Date();
    const actualDuration = Math.round((endedAt.getTime() - session.started_at.getTime()) / 60000);

    return this.prisma.focusSession.update({
      where: { id },
      data: {
        status: 'completed',
        ended_at: endedAt,
        actual_duration_minutes: actualDuration,
        notes: data.notes,
        updated_by: userId,
      },
    });
  }

  async interruptSession(userId: string, id: string) {
    const session = await this.findOne(userId, id);
    if (session.status !== 'active') throw new BadRequestException('Session is not active');

    return this.prisma.focusSession.update({
      where: { id },
      data: {
        interruption_count: { increment: 1 },
        updated_by: userId,
      },
    });
  }

  async abandonSession(userId: string, id: string) {
    const session = await this.findOne(userId, id);
    if (session.status !== 'active') throw new BadRequestException('Session is not active');

    return this.prisma.focusSession.update({
      where: { id },
      data: {
        status: 'abandoned',
        ended_at: new Date(),
        updated_by: userId,
      },
    });
  }
}
