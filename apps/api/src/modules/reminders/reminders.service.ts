import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
// In a real app, you would inject the BullMQ queue here: 
// import { InjectQueue } from '@nestjs/bullmq';
// import { Queue } from 'bullmq';

@Injectable()
export class RemindersService {
  constructor(
    private readonly prisma: PrismaService,
    // @InjectQueue('reminders') private readonly remindersQueue: Queue,
  ) {}

  async create(userId: string, data: any) {
    const idempotencyKey = `${userId}:${data.entity_id || 'general'}:${data.cron_expression || data.scheduled_at}`;
    
    const reminder = await this.prisma.reminder.create({
      data: {
        ...data,
        user_id: userId,
        idempotency_key: idempotencyKey,
        created_by: userId,
      },
    });

    // Schedule job via BullMQ
    // await this.remindersQueue.add('process-reminder', { reminderId: reminder.id }, {
    //   jobId: `reminder:${reminder.id}:${data.scheduled_at}`,
    // });

    return reminder;
  }

  async findAll(userId: string) {
    return this.prisma.reminder.findMany({
      where: { user_id: userId, deleted_at: null },
    });
  }

  async findOne(userId: string, id: string) {
    const reminder = await this.prisma.reminder.findFirst({
      where: { id, user_id: userId, deleted_at: null },
    });
    if (!reminder) throw new NotFoundException('Reminder not found');
    return reminder;
  }

  async update(userId: string, id: string, data: any) {
    return this.prisma.reminder.update({
      where: { id, user_id: userId },
      data: { ...data, updated_by: userId },
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.reminder.update({
      where: { id, user_id: userId },
      data: { deleted_at: new Date(), updated_by: userId },
    });
  }
}
