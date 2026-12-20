import {
  BadGatewayException,
  HttpStatus,
  Injectable,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import type formidable from 'formidable';

import type { AllConfigType } from '../../../../config/config.type.js';

export type UploadedFileInfo = {
  url: string;
  publicId: string;
  resourceType: string;
};

@Injectable()
export class FilesCloudinaryService {
  private readonly logger = new Logger(FilesCloudinaryService.name);

  constructor(private readonly configService: ConfigService<AllConfigType>) {}

  async upload(file: formidable.File): Promise<UploadedFileInfo> {
    try {
      const uploaded = await cloudinary.uploader.upload(file.filepath, {
        ...this.credentials(),
        folder: this.configService.getOrThrow('file.folder', { infer: true }),
        resource_type: 'auto',
        unique_filename: true,
        overwrite: false,
      });

      return {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        resourceType: uploaded.resource_type,
      };
    } catch (error) {
      // Never log credentials or file content.
      this.logger.error(
        'Cloudinary upload failed',
        error instanceof Error ? error.message : String(error),
      );

      throw new BadGatewayException({
        status: HttpStatus.BAD_GATEWAY,
        errors: {
          file: 'uploadFailed',
        },
      });
    }
  }

  // Best effort: used to clean up when the database save fails afterwards.
  async destroy(publicId: string, resourceType: string): Promise<void> {
    try {
      await cloudinary.uploader.destroy(publicId, {
        ...this.credentials(),
        resource_type: resourceType,
      });
    } catch (error) {
      this.logger.error(
        `Could not remove asset ${publicId}`,
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  private credentials() {
    return {
      cloud_name: this.configService.getOrThrow('file.cloudName', {
        infer: true,
      }),
      api_key: this.configService.getOrThrow('file.apiKey', { infer: true }),
      api_secret: this.configService.getOrThrow('file.secret', {
        infer: true,
      }),
    };
  }
}