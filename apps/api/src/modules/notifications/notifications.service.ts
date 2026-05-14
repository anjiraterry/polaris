import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  // --- Notifications ---
  async findAll(userId: string) {
    return this.prisma.notification.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });
  }

  async getUnreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { user_id: userId, read_at: null },
    });
    return { count };
  }

  async markAsRead(userId: string, id: string) {
    return this.prisma.notification.updateMany({
      where: { id, user_id: userId },
      data: { read_at: new Date(), status: 'read' },
    });
  }

  async markAllAsRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { user_id: userId, read_at: null },
      data: { read_at: new Date(), status: 'read' },
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.notification.delete({
      where: { id, user_id: userId },
    });
  }

  // --- Notification Rules ---
  async getRules(userId: string) {
    let rules = await this.prisma.notificationRule.findUnique({
      where: { user_id: userId },
    });
    
    if (!rules) {
      rules = await this.prisma.notificationRule.create({
        data: { user_id: userId }
      });
    }
    
    return rules;
  }

  async updateRules(userId: string, data: any) {
    return this.prisma.notificationRule.upsert({
      where: { user_id: userId },
      update: data,
      create: { user_id: userId, ...data }
    });
  }

  async pauseNotifications(userId: string) {
    return this.updateRules(userId, { is_globally_paused: true });
  }

  async resumeNotifications(userId: string) {
    return this.updateRules(userId, { is_globally_paused: false, paused_until: null });
  }

  // --- Devices ---
  async addDevice(userId: string, data: any) {
    return this.prisma.notificationDevice.create({
      data: {
        ...data,
        user_id: userId,
      },
    });
  }

  async removeDevice(userId: string, deviceToken: string) {
    return this.prisma.notificationDevice.deleteMany({
      where: { user_id: userId, device_token: deviceToken },
    });
  }

  async canSend(userId: string) {
    // Basic implementation of the rule engine logic defined in PRD
    const rules = await this.getRules(userId);

    if (rules.is_globally_paused) {
      if (rules.paused_until && rules.paused_until < new Date()) {
        await this.resumeNotifications(userId);
      } else {
        return { allowed: false, reason: 'globally_paused' };
      }
    }

    // Advanced timezone checking and limits omitted for brevity
    return { allowed: true };
  }
}
