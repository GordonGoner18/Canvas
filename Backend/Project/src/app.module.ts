import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { UsersModule } from './modules/users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './modules/users/entities/user.entity.js';
import { EmailModule } from './modules/email/email.module.js';
import { codeEntitySwithTwoStepAuth, EmailEntetyForReg } from './modules/email/entities/codes.entity.js';
import { AuthSessionEntity } from './modules/users/entities/authsession.entity.js';
import { PlansModule } from './modules/plans/plans.module.js';
import { NotesModule } from './modules/notes/notes.module.js';
import { PlansEntity } from './modules/plans/entities/plan.entity.js';
import { NotesEntity } from './modules/notes/entities/note.entity.js';
import { EditeSessionEntety } from './modules/email/entities/editesession.entity.js';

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
      entities: [Users,EmailEntetyForReg,AuthSessionEntity,NotesEntity,PlansEntity,EditeSessionEntety,codeEntitySwithTwoStepAuth],
      synchronize: true
    }),
    UsersModule,
    EmailModule,
    PlansModule,
    NotesModule,
  ],
})
export class AppModule {}
