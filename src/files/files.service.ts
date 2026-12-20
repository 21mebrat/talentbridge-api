import {
  HttpStatus,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import { basename } from 'node:path';
import type formidable from 'formidable';

import { FileRepository } from './infrastructure/persistence/file.repository.js';
import { FilesCloudinaryService } from './infrastructure/uploader/cloudinary/files.service.js';
import { FileDriver } from './config/file-config.type.js';
import type { File } from './domain/file.js';
import type { User } from '../users/domain/user.js';
import type { NullableType } from '../utils/types/nullable.type.js';

@Injectable()
export class FilesService {
  constructor(
    private readonly fileRepository: FileRepository,
    private readonly filesCloudinaryService: FilesCloudinaryService,
  ) {}

  async upload(
    uploadedBy: Pick<User, 'id'>,
    file: formidable.File | undefined,
  ): Promise<File> {
    if (!file) {
      throw new UnprocessableEntityException({
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        errors: {
          file: 'selectFile',
        },
      });
    }

    // 1. Upload to the storage driver and get its information back.
    const uploaded = await this.filesCloudinaryService.upload(file);

    // 2. Save that information, plus the file's own metadata, in the database.
    try {
      return await this.fileRepository.create({
        name: basename(file.originalFilename ?? 'file').slice(0, 255),
        mimeType: file.mimetype ?? 'application/octet-stream',
        size: file.size,
        storageDriver: FileDriver.CLOUD,
        url: uploaded.url,
        // publicId: uploaded.publicId,
        // resourceType: uploaded.resourceType,
        uploadedBy,
      });
    } catch (error) {
      // 3. The save failed: remove the uploaded asset so nothing is orphaned.
      await this.filesCloudinaryService.destroy(
        uploaded.publicId,
        uploaded.resourceType,
      );

      throw error;
    }
  }

  findById(id: File['id']): Promise<NullableType<File>> {
    return this.fileRepository.findOne(id);
  }

  findByIds(ids: File['id'][]): Promise<File[]> {
    return this.fileRepository.findByIds(ids);
  }

  delete(id:File["id"]):Promise<boolean>{
    return this.fileRepository.delete(id)
  }
}