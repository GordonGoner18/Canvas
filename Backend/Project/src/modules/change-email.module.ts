import { Module } from '@nestjs/common';
import { EditeEmailController } from './email/controllers/email.editeemail.controller.js';
import { EmailModule } from './email/email.module.js';
import { ChangeEmailController } from './users/controllers/editeemail.controller.js';
import { UsersModule } from './users/users.module.js';
import { CheckEmailController } from './email/controllers/email.checkeamil.controller.js';

@Module({
  imports: [UsersModule, EmailModule],
  controllers: [ChangeEmailController, EditeEmailController, CheckEmailController],
})
export class ChangeEmailModule {}
