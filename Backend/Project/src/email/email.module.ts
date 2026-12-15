import { forwardRef, Module } from '@nestjs/common';
import { RegEmailService } from './service/regemail.service.js';
import { EmailEditeService } from './service/email.edite.service.js';
import { EmailController } from './email.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EditeCodeEntity, EmailEntetyForReg } from './entities/email.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { EditeSessionEntety } from './entities/editesession.entity.js';
import { SessionEntity } from '../users/entities/cookie.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([EmailEntetyForReg,Users,EditeSessionEntety,EditeCodeEntity,SessionEntity]),forwardRef(() => UsersModule)],
  controllers: [EmailController],
  providers: [RegEmailService, EmailEditeService],
  exports: [RegEmailService, EmailEditeService],
})
export class EmailModule {}
