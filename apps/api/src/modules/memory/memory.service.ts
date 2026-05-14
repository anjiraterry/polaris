import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MemoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string) {
    return this.prisma.userMemory.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const memory = await this.prisma.userMemory.findFirst({
      where: { id, user_id: userId },
    });
    if (!memory) throw new NotFoundException('Memory not found');
    return memory;
  }

  async remove(userId: string, id: string) {
    return this.prisma.userMemory.delete({
      where: { id, user_id: userId },
    });
  }

  // Cron job placeholder for pattern detection
  async detectPatterns() {
    // Logic to run nightly, scan logs/sessions, and extract new memories
    // e.g., calling an internal AI service to summarize
  }
}
