import { Module } from '@nestjs/common';
import { InternalController } from './internal.controller';
import { GoalsModule } from '../goals/goals.module';
import { HabitsModule } from '../habits/habits.module';
import { TasksModule } from '../tasks/tasks.module';
import { RemindersModule } from '../reminders/reminders.module';
import { AnalyticsModule } from '../analytics/analytics.module';
import { MilestonesModule } from '../milestones/milestones.module';

@Module({
  imports: [
    GoalsModule,
    HabitsModule,
    TasksModule,
    RemindersModule,
    AnalyticsModule,
    MilestonesModule,
  ],
  controllers: [InternalController],
})
export class InternalModule {}
