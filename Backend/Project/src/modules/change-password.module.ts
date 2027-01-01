import { Module } from '@nestjs/common';
import { EditPasswordCodeController } from './email/controllers/email.editepassword.controller.js';
import { EmailModule } from './email/email.module.js';
import { ChangePasswordController } from './users/controllers/users.changepassword.controller.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [UsersModule, EmailModule],
  controllers: [ChangePasswordController, EditPasswordCodeController],
})
export class ChangePasswordModule {}
