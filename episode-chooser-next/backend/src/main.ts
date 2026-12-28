import 'reflect-metadata'
import 'dotenv/config'
import { Module } from '@nestjs/common'
import { APP_GUARD, NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'
import { AuthGuard } from './auth/auth.guard'
import { LibrariesController } from './libraries/libraries.controller'
import { LibrariesService } from './libraries/libraries.service'
import { LibrariesRepository } from './libraries/libraries.repository'
import { MediaController } from './media/media.controller'
import { MediaService } from './media/media.service'
@Module({
  controllers: [LibrariesController, MediaController],
  providers: [
    LibrariesService,
    LibrariesRepository,
    MediaService,
    { provide: APP_GUARD, useClass: AuthGuard },
  ],
})
class AppModule {}
async function main() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bodyParser: false })
  app.useBodyParser('json', { limit: '2mb' })
  app.enableCors({
    origin: (process.env.CLIENT_ORIGINS || 'http://localhost:4000,app://chooser').split(','),
  })
  app.setGlobalPrefix('api')
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Episode Chooser')
      .setVersion('1')
      .addBearerAuth()
      .build()
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config))
  }
  await app.listen(Number(process.env.PORT || 4100), process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1')
}
void main()
