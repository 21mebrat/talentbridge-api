
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
  isValidObjectId,
  Model,
  Types,
} from 'mongoose';

import type { NullableType } from '../../../../../utils/types/nullable.type.js';
import type { PaginationResponseDto } from '../../../../../utils/dto/infinity-pagination-response.dto.js';

import { User } from '../../../../domain/user.js';
import { UserRepository } from '../../../persistence/user.repository.js';
import { UserQueryDto } from '../../../../dto/query-user.dto.js';

import {
  UserSchemaClass,
  UserSchemaDocument,
} from '../entities/user.schema.js';
import { UserMapper } from '../mappers/user.mapper.js';

@Injectable()
export class UserDocumentRepository implements UserRepository {
  constructor(
    @InjectModel(UserSchemaClass.name)
    private readonly userModel: Model<UserSchemaClass>,
  ) { }

  async create(
    data: Omit<
      User,
      'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
    >,
  ): Promise<User> {
    const createdUser = new this.userModel(data);

    const savedUser = await createdUser.save();

    return UserMapper.toDomain(savedUser);
  }

  async update(
    id: User['id'],
    payload: Partial<
      Omit<
        User,
        'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
      >
    >,
  ): Promise<NullableType<User>> {
    if (!isValidObjectId(id)) {
      return null;
    }

    const updatedUser = await this.userModel
      .findOneAndUpdate(
        {
          _id: id,
          deletedAt: null,
        },
        {
          $set: UserMapper.toPersistence({
            ...new User(),
            ...payload,
          } as User),
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .populate('roles')
      .exec();

    if (!updatedUser) {
      return null;
    }

    return UserMapper.toDomain(updatedUser);
  }

  async delete(id: User['id']): Promise<boolean> {
    if (!isValidObjectId(id)) {
      return false;
    }

    const deletedUser = await this.userModel
      .findOneAndUpdate(
        {
          _id: id,
          deletedAt: null,
        },
        {
          $set: {
            deletedAt: new Date(),
          },
        },
        {
          new: true,
        },
      )
      .exec();

    return deletedUser !== null;
  }

  async findById(
    id: User['id'],
  ): Promise<NullableType<User>> {
    if (!isValidObjectId(id)) {
      return null;
    }

    const user = await this.userModel
      .findOne({
        _id: id,
        deletedAt: null,
      })
      .populate('roles')
      .exec();

    return user ? UserMapper.toDomain(user) : null;
  }

  async findByEmail(
    email: User['email'],
  ): Promise<NullableType<User>> {
    const user = await this.userModel
      .findOne({
        email: email.toLowerCase().trim(),
        deletedAt: null,
      })
      .populate('roles')
      .exec();

    return user ? UserMapper.toDomain(user) : null;
  }

  async findAll(
    options: UserQueryDto,
  ): Promise<PaginationResponseDto<User>> {
    const page = Math.max(1, options.page ?? 1);
    const limit = Math.min(100, Math.max(1, options.limit ?? 10));

    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {
      deletedAt: null,
    };

    if (options.email) {
      filter.email = options.email.toLowerCase().trim();
    }

    if (options.status) {
      filter.status = options.status;
    }

    if (options.preferredLanguage) {
      filter.preferredLanguage = options.preferredLanguage;
    }

    if (options.roleId && isValidObjectId(options.roleId)) {
      filter.roles = new Types.ObjectId(options.roleId);
    }

    if (options.isEmailVerified !== undefined) {
      filter.emailVerifiedAt = options.isEmailVerified
        ? { $ne: null }
        : null;
    }

    if (options.search) {
      const search = options.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const sortBy = options.sortBy ?? 'createdAt';
    const sortOrder = options.sortOrder === 'asc' ? 1 : -1;

    const [users, totalItems] = await Promise.all([
      this.userModel
        .find(filter)
        .populate('roles')
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .exec(),

      this.userModel.countDocuments(filter).exec(),
    ]);

    const data = users.map((user) => UserMapper.toDomain(user));

    const totalPages = Math.ceil(totalItems / limit);

    return {
      data,
      totalItems,
      currentPage: page,
      totalPages,
    };
  }
}
