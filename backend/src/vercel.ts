import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

let cachedServer: ((req: unknown, res: unknown) => void) | null = null;

async function getServer(): Promise<(req: unknown, res: unknown) => void> {
  if (cachedServer) {
    return cachedServer;
  }

  const app = await NestFactory.create(AppModule);

  const rawOrigins =
    process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:4173';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.init();
  const instance = app.getHttpAdapter().getInstance() as (
    req: unknown,
    res: unknown,
  ) => void;
  cachedServer = instance;
  return instance;
}

export default async function handler(req: unknown, res: unknown) {
  const server = await getServer();
  return server(req, res);
}
