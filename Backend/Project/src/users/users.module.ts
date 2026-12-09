import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesEntity, PlansEntity, Users } from './entities/user.entity.js';
import { EmailModule } from '../email/email.module.js';
import { SessionService } from './users.cookie.service.js';
import { SessionEntity } from './entities/cookie.entity.js';

@Module({
  exports: [UsersService],
  imports: [TypeOrmModule.forFeature([Users,SessionEntity, PlansEntity, NotesEntity]), forwardRef(() => EmailModule)],
  controllers: [UsersController],
  providers: [UsersService,SessionService],
})
export class UsersModule {}
