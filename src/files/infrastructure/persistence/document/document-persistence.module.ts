import { Module } from "@nestjs/common";
import { MongooseModule } from '@nestjs/mongoose';
import { FileSchema, FileSchemaClass } from "./entities/file.schema.js";
import { FileRepository } from "../file.repository.js";
import { FileDocumentRepository } from "./repositories/file.respository.js";

@Module({
    imports: [
        MongooseModule.forFeature([{
            name: FileSchemaClass.name,
            schema: FileSchema
        }])
    ],
    providers: [
        {
            provide: FileRepository,
            useClass: FileDocumentRepository
        }
    ],
    exports: [FileRepository]
})

export class FilePersitenceDocument { };