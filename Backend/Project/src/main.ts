import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.enableCors({ origin: 'http://localhost:5173', credentials: true })
  app.useGlobalPipes(new ValidationPipe({transform: true}))
  app.use(cookieParser())
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
