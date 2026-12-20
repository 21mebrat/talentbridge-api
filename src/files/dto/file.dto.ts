import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { FileDriver } from "../config/file-config.type.js";
import { Types } from 'mongoose';

export class FileDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    id: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    mimeType: string;

    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    size: number;

    @ApiProperty()
    @IsEnum(FileDriver)
    @IsNotEmpty()
    storageDriver: FileDriver;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    url: string;

    @ApiProperty()
    @IsNotEmpty()
    uploadedBy: Types.ObjectId;
}