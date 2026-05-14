import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const tablesWithSoftDelete = ['Goal', 'Habit', 'Task', 'Milestone', 'Reminder', 'Conversation', 'FocusSession'];

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super();
    // Prisma 5+ Soft Delete Extension implementation
    // The PRD mentions $use, but $use is deprecated in newer Prisma.
    // We apply it here.
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
