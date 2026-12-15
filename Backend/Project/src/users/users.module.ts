import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './service/users.service.js';
import { UsersController } from './users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import {  Users } from './entities/user.entity.js';
import { EmailModule } from '../email/email.module.js';
import { SessionService } from './service/users.cookie.service.js';
import { SessionEntity } from './entities/cookie.entity.js';
import { NotesEntity } from '../notes/entities/note.entity.js';
import { PlansEntity } from '../plans/entities/plan.entity.js';

@Module({
  exports: [UsersService, SessionService],
  imports: [TypeOrmModule.forFeature([Users,SessionEntity,PlansEntity,NotesEntity]), forwardRef(() => EmailModule)],
  controllers: [UsersController],
  providers: [UsersService,SessionService],
})
export class UsersModule {}
