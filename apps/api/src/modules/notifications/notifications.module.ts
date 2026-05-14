import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { RulesController } from './rules/rules.controller';

@Module({
  controllers: [NotificationsController, RulesController],
  providers: [NotificationsService]
})
export class NotificationsModule {}
