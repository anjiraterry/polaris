import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CheckinsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: any) {
    // Basic idempotency by date
    const date = new Date().toISOString().split('T')[0];
    const existing = await this.prisma.dailyCheckin.findFirst({
      where: {
        user_id: userId,
        checked_in_at: {
          gte: new Date(`${date}T00:00:00.000Z`),
          lt: new Date(`${date}T23:59:59.999Z`),
        }
      }
    });

    if (existing) {
      throw new ConflictException('Already checked in today');
    }

    return this.prisma.dailyCheckin.create({
      data: {
        ...data,
        user_id: userId,
        checked_in_at: new Date(),
        created_by: userId
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.dailyCheckin.findMany({
      where: { user_id: userId },
      orderBy: { checked_in_at: 'desc' },
    });
  }

  async getToday(userId: string) {
    const date = new Date().toISOString().split('T')[0];
    const checkin = await this.prisma.dailyCheckin.findFirst({
      where: {
        user_id: userId,
        checked_in_at: {
          gte: new Date(`${date}T00:00:00.000Z`),
          lt: new Date(`${date}T23:59:59.999Z`),
        }
      }
    });
    if (!checkin) throw new NotFoundException('No check-in found for today');
    return checkin;
  }

  async findOne(userId: string, id: string) {
    const checkin = await this.prisma.dailyCheckin.findFirst({
      where: { id, user_id: userId },
    });
    if (!checkin) throw new NotFoundException('Check-in not found');
    return checkin;
  }

  async update(userId: string, id: string, data: any) {
    return this.prisma.dailyCheckin.update({
      where: { id, user_id: userId },
      data,
    });
  }
}
