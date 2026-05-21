import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { GoalsModule } from './modules/goals/goals.module';
import { MilestonesModule } from './modules/milestones/milestones.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { HabitsModule } from './modules/habits/habits.module';
import { StreaksModule } from './modules/streaks/streaks.module';
import { RemindersModule } from './modules/reminders/reminders.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { CheckinsModule } from './modules/checkins/checkins.module';
import { FocusSessionsModule } from './modules/focus-sessions/focus-sessions.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { MemoryModule } from './modules/memory/memory.module';
import { AiContextModule } from './modules/ai-context/ai-context.module';
import { AiOrchestratorModule } from './modules/ai-orchestrator/ai-orchestrator.module';
import { InternalModule } from './modules/internal/internal.module';
import { WaitlistModule } from './modules/waitlist/waitlist.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        connection: {
          host: configService.get('REDIS_HOST', 'localhost'),
          port: configService.get('REDIS_PORT', 6379),
        },
      }),
      inject: [ConfigService],
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    GoalsModule,
    MilestonesModule,
    TasksModule,
    HabitsModule,
    StreaksModule,
    RemindersModule,
    NotificationsModule,
    CheckinsModule,
    FocusSessionsModule,
    AnalyticsModule,
    MemoryModule,
    AiContextModule,
    AiOrchestratorModule,
    InternalModule,
    WaitlistModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
