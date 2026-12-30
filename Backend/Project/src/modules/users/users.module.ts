import { GetUser } from '../../common/utils/getuser.js';
import { CookieUtils } from '../../common/utils/cookie.js';
import { UsersEditService } from './service/users.edite.service.js';
import { Module } from '@nestjs/common';
import { UsersService } from './service/users.service.js';
import { ChangePasswordController } from './service/controllers/users.changepassword.controller.js';
import { UsersController } from './service/controllers/users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import {  Users } from './entities/user.entity.js';
import { SessionService } from './service/users.cookie.service.js';
import { EditePasswordSessionEntity } from './entities/editepassword.token.entity.js';
import { AuthSessionEntity } from './entities/authsession.entity.js';
import { NotesEntity } from '../notes/entities/note.entity.js';
import { PlansEntity } from '../plans/entities/plan.entity.js';

@Module({
  exports: [GetUser, CookieUtils, UsersEditService, UsersService, SessionService],
  imports: [TypeOrmModule.forFeature([Users, AuthSessionEntity, EditePasswordSessionEntity, PlansEntity, NotesEntity])],
  controllers: [UsersController, ChangePasswordController],
  providers: [GetUser, CookieUtils, UsersService, UsersEditService, SessionService],
})
export class UsersModule {}
