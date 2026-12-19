import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

import { buildPaginatedResult } from '../../../../../utils/types/pagination-options.js';
import { User } from '../../../../domain/user.js';
import { UserEmailTakenError } from '../../../../domain/user-email-taken.error.js';
import {
  PaginatedUsers,
  UserPaginationOptions,
  UserRepository,
} from '../../user.repository.js';
import { UserSchemaClass } from '../entities/user.schema.js';
import { UserMapper } from '../mappers/user.mapper.js';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;
const MONGO_DUPLICATE_KEY_CODE = 11000;

@Injectable()
export class UserDocumentRepository extends UserRepository {
  constructor(
    @InjectModel(UserSchemaClass.name)
    private readonly userModel: Model<UserSchemaClass>,
  ) {
    super();
  }

  async create(user: User): Promise<User> {
    try {
      const document = new this.userModel(UserMapper.toPersistence(user));
      const savedDocument = await document.save();

      return UserMapper.toDomain(savedDocument);
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new UserEmailTakenError();
      }
      throw error;
    }
  }

  async update(
    id: User['id'],
    payload: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<User | null> {
    if (!isValidObjectId(id)) {
      return null;
    }

    // Fields that were not provided keep their stored values.
    const updateData = Object.fromEntries(
      Object.entries(payload).filter(([, value]) => value !== undefined),
    );

    if (Object.keys(updateData).length === 0) {
      return this.findById(id);
    }

    try {
      const document = await this.userModel
        .findOneAndUpdate(
          { _id: id, deletedAt: null },
          { $set: updateData },
          { new: true, runValidators: true },
        )
        .exec();

      return document ? UserMapper.toDomain(document) : null;
    } catch (error) {
      if (this.isDuplicateKeyError(error)) {
        throw new UserEmailTakenError();
      }
      throw error;
    }
  }

  async remove(id: User['id']): Promise<boolean> {
    if (!isValidObjectId(id)) {
      return false;
    }

    const document = await this.userModel
      .findOneAndUpdate(
        { _id: id, deletedAt: null },
        { $set: { deletedAt: new Date() } },
        { new: true },
      )
      .exec();

    return document !== null;
  }

  async findById(id: User['id']): Promise<User | null> {
    if (!isValidObjectId(id)) {
      return null;
    }

    const document = await this.userModel
      .findOne({ _id: id, deletedAt: null })
      .exec();

    return document ? UserMapper.toDomain(document) : null;
  }

  async findByEmail(email: User['email']): Promise<User | null> {
    const document = await this.userModel
      .findOne({ email, deletedAt: null })
      .exec();

    return document ? UserMapper.toDomain(document) : null;
  }

  async findOne(
    email?: User['email'],
    id?: User['id'],
  ): Promise<User | null> {
    const conditions: Record<string, unknown>[] = [{ deletedAt: null }];

    if (email !== undefined) {
      conditions.push({ email });
    }

    if (id === undefined && email === undefined) {
      return null;
    }

    if (id !== undefined) {
      if (!isValidObjectId(id)) {
        return null;
      }
      conditions.push({ _id: id });
    }

    const document = await this.userModel
      .findOne({ $and: conditions })
      .exec();

    return document ? UserMapper.toDomain(document) : null;
  }

  async findAll(options: UserPaginationOptions): Promise<PaginatedUsers> {
    const page = this.normalizePage(options.page);
    const limit = this.normalizeLimit(options.limit);

    const query = this.buildListFilter(options);

    const sortBy = options.sortBy ?? 'createdAt';
    const sortOrder = options.sortOrder ?? -1;

    const [documents, totalUsers] = await Promise.all([
      this.userModel
        .find(query)
        .sort({ [sortBy]: sortOrder })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.userModel.countDocuments(query).exec(),
    ]);

    const users = documents.map((document) => UserMapper.toDomain(document));

    return buildPaginatedResult('users', users, totalUsers, { page, limit });
  }

  private isDuplicateKeyError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code: unknown }).code === MONGO_DUPLICATE_KEY_CODE
    );
  }

  private normalizePage(value: number): number {
    if (!Number.isFinite(value)) {
      return DEFAULT_PAGE;
    }

    return Math.max(DEFAULT_PAGE, Math.trunc(value));
  }

  private normalizeLimit(value: number): number {
    if (!Number.isFinite(value)) {
      return DEFAULT_LIMIT;
    }

    return Math.min(MAX_LIMIT, Math.max(1, Math.trunc(value)));
  }

  private buildListFilter(
    options: UserPaginationOptions,
  ): Record<string, unknown> {
    const filter = options.filter ?? {};
    const conditions: Record<string, unknown>[] = [{ deletedAt: null }];

    if (filter.email !== undefined) {
      conditions.push({ email: filter.email });
    }

    if (filter.statusId !== undefined) {
      conditions.push({ statusId: filter.statusId });
    }

    if (filter.preferredLanguage !== undefined) {
      conditions.push({ preferredLanguage: filter.preferredLanguage });
    }

    if (filter.roleId !== undefined) {
      conditions.push({ roleIds: filter.roleId });
    }

    if (filter.isEmailVerified !== undefined) {
      conditions.push({
        emailVerifiedAt: filter.isEmailVerified ? { $ne: null } : null,
      });
    }

    if (filter.search !== undefined && filter.search.trim() !== '') {
      const pattern = new RegExp(this.escapeRegExp(filter.search.trim()), 'i');
      conditions.push({
        $or: [
          { firstName: pattern },
          { lastName: pattern },
          { email: pattern },
        ],
      });
    }

    return conditions.length === 1 ? conditions[0]! : { $and: conditions };
  }

  private escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}