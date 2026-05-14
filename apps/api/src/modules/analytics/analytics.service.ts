import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async trackEvent(userId: string, data: any) {
    return this.prisma.analyticsEvent.create({
      data: {
        ...data,
        user_id: userId,
        created_by: userId,
      },
    });
  }

  async getSummary(userId: string, timeframe: string = 'week') {
    // A simplified summary aggregation
    const events = await this.prisma.analyticsEvent.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
      take: 100, // Just a placeholder limit
    });
    
    return {
      timeframe,
      total_events: events.length,
      events,
    };
  }
}
