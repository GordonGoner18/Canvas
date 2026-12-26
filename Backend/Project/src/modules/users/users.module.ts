import { CookieUtils } from '../../common/utils/cookie.js';
import { UsersEditService } from './service/users.edite.service.js';
import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './service/users.service.js';
import { UsersController } from './users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import {  Users } from './entities/user.entity.js';
import { EmailModule } from '../email/email.module.js';
import { SessionService } from './service/users.cookie.service.js';
import { AuthSessionEntity } from './entities/authsession.entity.js';
import { NotesEntity } from '../notes/entities/note.entity.js';
import { PlansEntity } from '../plans/entities/plan.entity.js';

@Module({
  exports: [CookieUtils, UsersService, SessionService],
  imports: [TypeOrmModule.forFeature([Users,AuthSessionEntity,PlansEntity,NotesEntity]), forwardRef(() => EmailModule)],
  controllers: [UsersController],
  providers: [CookieUtils, UsersService, UsersEditService, SessionService],
})
export class UsersModule {}
