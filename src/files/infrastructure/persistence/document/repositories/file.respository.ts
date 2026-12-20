import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

import { FileRepository } from '../../file.repository.js';
import { FileSchemaClass } from '../entities/file.schema.js';
import { FileMapper } from '../mappers/file.mapper.js';
import type { NullableType } from '../../../../../utils/types/nullable.type.js';
import type { File } from '../../../../domain/file.js';

@Injectable()
export class FileDocumentRepository implements FileRepository {
  constructor(
    @InjectModel(FileSchemaClass.name)
    private readonly fileModel: Model<FileSchemaClass>,
  ) {}

  async create(
    data: Omit<File, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<File> {
    const createdFile = new this.fileModel(data);
    const fileObject = await createdFile.save();
    return FileMapper.toDomain(fileObject);
  }

  async findOne(id: File['id']): Promise<NullableType<File>> {
    if (!isValidObjectId(id)) {
      return null;
    }

    const fileObject = await this.fileModel.findById(id);
    return fileObject ? FileMapper.toDomain(fileObject) : null;
  }

  async findByIds(ids: File['id'][]): Promise<File[]> {
    const validIds = ids.filter((id) => isValidObjectId(id));
    if (validIds.length === 0) {
      return [];
    }

    const fileObjects = await this.fileModel.find({
      _id: { $in: validIds },
    });
    return fileObjects.map((fileObject) => FileMapper.toDomain(fileObject));
  }

  async delete(id: File['id']): Promise<boolean> {
    if (!isValidObjectId(id)) {
      return false;
    }

    const fileObject = await this.fileModel.findOneAndDelete({ _id: id });
    return fileObject !== null;
  }
}