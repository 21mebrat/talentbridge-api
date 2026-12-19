import { Module } from '@nestjs/common';
import { UserDocumentPersistenceModule } from './infrastructure/persistence/document/document-persistence.module.js';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';

@Module({
    imports:[UserDocumentPersistenceModule],
    providers: [UsersService],
    exports:[UsersService],
    controllers: [UsersController]
})
export class UsersModule {}
