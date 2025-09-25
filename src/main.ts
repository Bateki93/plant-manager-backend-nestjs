// src/main.ts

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

  // 💡 Configuration CORS pour la production
  // Le frontend (Angular) sera hébergé sur une URL Render différente.
  // Nous lisons l'URL du frontend depuis une variable d'environnement (RENDER_FRONTEND_URL).
  const frontendUrl = process.env.RENDER_FRONTEND_URL || 'http://localhost:4200';
  // const frontendUrl = 'http://localhost:4200'; // ❌ À ne pas utiliser en production

  app.enableCors({
    // origin: 'http://localhost:4200', // ❌ Ancienne valeur codée en dur
    origin: frontendUrl, // ✅ Utilisation de la variable d'environnement ou du fallback local
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // 💡 Le port d'écoute DOIT provenir de la variable d'environnement PORT de Render
  const port = process.env.PORT || 3000;
  
  // await app.listen(3000); // ❌ Ancienne valeur codée en dur
  await app.listen(port); // ✅ Utilisation du port fourni par Render
  
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();