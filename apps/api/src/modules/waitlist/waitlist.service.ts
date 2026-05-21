import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class WaitlistService {
  constructor(private readonly prisma: PrismaService) {}

  async getCount() {
    const count = await this.prisma.waitlist.count();
    return { count };
  }

  async register(body: { email: string; name?: string; motivationStyle?: string; referredBy?: string }) {
    const { email, name, motivationStyle, referredBy } = body;
    const cleanEmail = email.toLowerCase().trim();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new BadRequestException('A valid email is required.');
    }

    // Check if email already registered
    const existing = await this.prisma.waitlist.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      return {
        message: 'You are already on the waitlist!',
        position: existing.position,
        referralCode: existing.referralCode,
        referralCount: existing.referralCount,
        alreadyExists: true,
      };
    }

    // Generate unique referral code
    const randomHex = Math.random().toString(36).substring(2, 8).toUpperCase();
    const referralCode = `POL-${randomHex}`;

    // Handle referral tracking
    if (referredBy) {
      const cleanRef = referredBy.toUpperCase().trim();
      const referrer = await this.prisma.waitlist.findUnique({
        where: { referralCode: cleanRef },
      });

      if (referrer) {
        const newRefPos = Math.max(1, referrer.position - 3);
        
        // Transaction to shift positions and update referrer
        await this.prisma.$transaction(async (tx) => {
          // Increment position for waitlistees between newRefPos and old referrer position
          await tx.waitlist.updateMany({
            where: {
              position: {
                gte: newRefPos,
                lt: referrer.position,
              },
            },
            data: {
              position: {
                increment: 1,
              },
            },
          });

          // Update referrer
          await tx.waitlist.update({
            where: { id: referrer.id },
            data: {
              referralCount: { increment: 1 },
              position: newRefPos,
            },
          });
        });
      }
    }

    // Get current queue count for the new position
    const currentCount = await this.prisma.waitlist.count();
    const newPosition = currentCount + 1;

    // Create new waitlist entry
    const newEntry = await this.prisma.waitlist.create({
      data: {
        email: cleanEmail,
        name: name || null,
        motivationStyle: motivationStyle || 'gentle',
        referralCode,
        referredBy: referredBy || null,
        position: newPosition,
        referralCount: 0,
      },
    });

    return {
      message: 'Successfully joined the waitlist!',
      position: newEntry.position,
      referralCode: newEntry.referralCode,
      referralCount: 0,
      alreadyExists: false,
    };
  }
}
