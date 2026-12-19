import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { UserRepository } from '../user.repository.js';
import {
  UserSchema,
  UserSchemaClass,
} from './entities/user.schema.js';
import { UserDocumentRepository } from './repositories/user.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: UserSchemaClass.name,
        schema: UserSchema,
      },
    ]),
  ],
  providers: [
    {
      provide: UserRepository,
      useClass: UserDocumentRepository,
    },
  ],
  exports: [UserRepository],
})
export class UserDocumentPersistenceModule {}