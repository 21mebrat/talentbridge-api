import { Module } from '@nestjs/common';
import { UserDocumentPersistenceModule } from './infrastructure/persistence/document/document-persistence.module.js';
import { UsersService } from './users.service.js';

@Module({
    imports:[UserDocumentPersistenceModule],
    providers: [UsersService],
    exports:[UsersService]
})
export class UsersModule {}
