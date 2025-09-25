// src/main.ts
// src/main.ts (CORRIGÉ)

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // --- Configuration de Swagger/OpenAPI ---
  const config = new DocumentBuilder()
    .setTitle('Plante & Eau API')
    .setDescription('API de gestion des plantes d\'intérieur et des rappels d\'arrosage.')
    .setVersion('1.0')
    .addTag('plants', 'Opérations de gestion des plantes')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.enableCors({
    origin: 'http://localhost:4200',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();