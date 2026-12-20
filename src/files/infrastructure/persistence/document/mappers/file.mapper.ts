
import { Types } from 'mongoose';

import { File } from '../../../../domain/file.js';
import { User } from '../../../../../users/domain/user.js';

import { UserMapper } from '../../../../../users/infrastructure/persistence/document/mappers/user.mapper.js';

import type {
  FileSchemaClass,
  FileSchemaDocument,
} from '../entities/file.schema.js';

import type {
  UserSchemaDocument,
} from '../../../../../users/infrastructure/persistence/document/entities/user.schema.js';

export class FileMapper {
  /**
   * Converts a populated Mongoose document into a domain File.
   */
  static toDomain(raw: FileSchemaDocument): File {
    const file = new File();

    file.id = raw._id.toString();

    // File metadata
    file.name = raw.name;
    file.mimeType = raw.mimeType;
    file.size = raw.size;

    // Storage information
    file.storageDriver = raw.storageDriver;
    file.url = raw.url;

    // Ownership
    if (
      !raw.populated('uploadedBy') ||
      raw.uploadedBy instanceof Types.ObjectId
    ) {
      throw new Error(
        'File uploader must be populated before mapping to domain.',
      );
    }

    file.uploadedBy = UserMapper.toDomain(
      raw.uploadedBy as unknown as UserSchemaDocument,
    );

    // Audit timestamps
    file.createdAt = raw.createdAt;
    file.updatedAt = raw.updatedAt;

    return file;
  }

  /**
   * Converts a domain File into a MongoDB persistence object.
   */
  static toPersistence(file: File): Partial<FileSchemaClass> {
    if (!Types.ObjectId.isValid(file.uploadedBy.id)) {
      throw new Error('Invalid uploader MongoDB ObjectId.');
    }

    return {
      // File metadata
      name: file.name,
      mimeType: file.mimeType,
      size: file.size,

      // Storage information
      storageDriver: file.storageDriver,
      url: file.url,

      // Ownership
      uploadedBy: new Types.ObjectId(file.uploadedBy.id),
    };
  }
}
