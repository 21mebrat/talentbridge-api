import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { DatabaseConfig } from './config/database-config.type.js';

@Module({
  imports:[
    MongooseModule.forRootAsync({
      useFactory:(configService:ConfigService)=>({
        uri:configService.getOrThrow<DatabaseConfig>("database.url",{infer:true})
      }),
      inject:[ConfigService]
    })
  ]
})
export class DatabaseModule {}
