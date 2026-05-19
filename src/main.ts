import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger Config
  const config = new DocumentBuilder()
    .setTitle('Task Manager API')
    .setDescription('API for managing tasks')
    .setVersion('1.0')
    .addTag('tasks')
    .build();

  // Create Swagger document
  const document = SwaggerModule.createDocument(app, config);

  // Swagger route
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);

  console.log(`Server running on http://localhost:3000`);
  console.log(`Swagger running on http://localhost:3000/api`);
}

bootstrap();