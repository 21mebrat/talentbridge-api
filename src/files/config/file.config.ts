import { registerAs } from "@nestjs/config";
import { IsDefined, IsEnum, IsNotEmpty, IsString, validateSync } from "class-validator";
import validateConfig from "../../utils/validate-config.js";
import { FileConfig, FileDriver } from "./file-config.type.js";

class EnvironmentVariablesValidator {
    @IsDefined()
    @IsEnum(FileDriver)
    @IsNotEmpty()
    FILEDRIVER!: FileDriver;

    @IsDefined()
    @IsString()
    @IsNotEmpty()
    CLOUDINARY_CLOUD_NAME!: string

    @IsDefined()
    @IsString()
    @IsNotEmpty()
    CLOUDINARY_API_KEY!: string

    @IsDefined()
    @IsString()
    @IsNotEmpty()
    CLOUDINARY_API_SECRET!: string


    @IsDefined()
    @IsString()
    @IsNotEmpty()
    CLOUDINARY_FOLDER!: string

}

export default registerAs<FileConfig>("file", () => {
    validateConfig(process.env, EnvironmentVariablesValidator);

    return {
        fileDriver: process.env.FILEDRIVER as FileDriver,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
        apiKey: process.env.CLOUDINARY_API_KEY!,
        secret: process.env.CLOUDINARY_API_SECRET!,
        folder: process.env.CLOUDINARY_FOLDER!,
        maxFileSize: 5242880!
    }
})