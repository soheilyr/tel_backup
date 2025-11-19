import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TelegramModule } from './telegram/telegram.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [TelegramModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: 'localhost',
        username: config.get('DB_USERNAME'),
        password: config.get("DB_PASS"),
        port: config.get("DB_PORT"),
        database: config.get("DB_NAME"),
        autoLoadEntities: true,
        synchronize: true,
        logging: true
      })
    })
  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule { }
