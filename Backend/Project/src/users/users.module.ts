import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './entities/user.entity.js';
import { EmailModule } from '../email/email.module.js';

@Module({
  exports: [UsersService],
  imports: [TypeOrmModule.forFeature([Users]), forwardRef(() => EmailModule)],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
