import { Module } from '@nestjs/common';
import { PlansService } from './service/plans.service.js';
import { PlansController } from './plans.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlansEntity } from './entities/plan.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { SessionEntity } from '../users/entities/cookie.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([PlansEntity,Users,SessionEntity]), UsersModule],
  controllers: [PlansController],
  providers: [PlansService],
})
export class PlansModule {}
