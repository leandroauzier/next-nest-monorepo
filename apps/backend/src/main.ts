import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🧠 Habilita validação automática em TODOS os DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos extras do body
      forbidNonWhitelisted: true, // rejeita campos não declarados no DTO
      transform: true, // converte tipos automaticamente
    }),
  );

  app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true,
  });

  await app.listen(3001);
  console.log('🚀 Backend rodando em http://localhost:3001');
}

bootstrap();
