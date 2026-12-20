import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import appConfig from './config/app.config.js';
import databaseConfig from './database/config/database.config.js';
import authConfig from './auth/config/auth.config.js';
import mailConfig from './mail/config/mail.config.js';
import googleAuthConfig from './auth-google/config/auth-google.config.js';
import { MongooseConfigService } from './database/mongoose-config.service.js';
import { UsersModule } from './users/users.module.js';
import authFacebookConfig from './auth-facebook/config/auth-facebook.config.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        appConfig,
        databaseConfig,
        authConfig,
        googleAuthConfig,
        mailConfig,
        authFacebookConfig,
      ],
    }),
    MongooseModule.forRootAsync({
      useClass: MongooseConfigService,
    }),
    UsersModule,
    FilesModule,
  ],
  providers: [],
})
export class AppModule { }



// import { Module } from '@nestjs/common';
// import { createObserveModule } from '@nestjs/observe';
// import { AppController } from './app.controller.js';
// import { AppService } from './app.service.js';
// import { ConfigModule } from '@nestjs/config';
// import { DatabaseModule } from './database/database.module.js';
// import { UsersModule } from './users/users.module.js';
import { FilesModule } from './files/files.module.js';
// import appConfig from './config/app.config.js';
// import databaseConfig from './database/config/database.config.js';
// import authConfig from './auth/config/auth.config.js';
// import mailConfig from './mail/config/mail.config.js';
// import googleAuthConfig from './auth-google/config/auth-google.config.js';

// export const { ObserveModule, ObserveInstrument } = createObserveModule();

// @Module({
//   imports: [
//     // Distributed tracing, auto-correlated logs, request/job metrics, error
//     // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
//     // then run `npx @nestjs/observe link` to write your key pair into .env.
//     ObserveModule.forRoot({
//       appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
//       appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
//       serviceId: 'talentbridge-api',
//     }),
//     ConfigModule.forRoot({
//       isGlobal: true,
//       load: [
//         appConfig,
//         databaseConfig,
//         authConfig,
//         googleAuthConfig,
//         mailConfig,
//       ]
//     }),
//     DatabaseModule,
//     UsersModule
//   ],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule { }
