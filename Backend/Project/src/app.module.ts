import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './service/app.service.js';
import { UsersModule } from './users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './users/entities/user.entity.js';
import { EmailModule } from './email/email.module.js';
import { EditeCodeEntity, EmailEntetyForReg } from './email/entities/email.entity.js';
import { SessionEntity } from './users/entities/cookie.entity.js';
import { PlansModule } from './plans/plans.module.js';
import { NotesModule } from './notes/notes.module.js';
import { PlansEntity } from './plans/entities/plan.entity.js';
import { NotesEntity } from './notes/entities/note.entity.js';
import { EditeSessionEntety } from './email/entities/editesession.entity.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'poroject',
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USER,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      entities: [Users,EmailEntetyForReg,SessionEntity,NotesEntity,PlansEntity,EditeSessionEntety,EditeCodeEntity],
      synchronize: true
    }),
    UsersModule,
    EmailModule,
    PlansModule,
    NotesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
