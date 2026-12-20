
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { FileDriver } from '../../../../config/file-config.type.js';

export type FileSchemaDocument = HydratedDocument<FileSchemaClass>;

@Schema({
    collection: 'files',
    timestamps: true,
    toJSON: {
        virtuals: true,
        getters: true,
    },
})
export class FileSchemaClass {
    // File metadata
    @Prop({
        type: String,
        required: true,
        trim: true,
        maxlength: 255,
    })
    name!: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 150,
    })
    mimeType!: string;

    @Prop({
        type: Number,
        required: true,
        min: 1,
    })
    size!: number;

    // Storage information
    @Prop({
        type: String,
        required: true,
        enum: FileDriver,
    })
    storageDriver!: FileDriver;

    @Prop({
        type: String,
        required: true,
        trim: true,
        maxlength: 2048,
    })
    url!: string;

    // Ownership
    @Prop({
        type: Types.ObjectId,
        ref: 'UserSchemaClass',
        required: true,
        index: true,
    })
    uploadedBy!: Types.ObjectId;

    // Mongoose-managed timestamps
    createdAt!: Date;
    updatedAt!: Date;
}

export const FileSchema = SchemaFactory.createForClass(FileSchemaClass);
