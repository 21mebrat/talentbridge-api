
import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { hash } from 'bcryptjs';

import type { NullableType } from '../utils/types/nullable.type.js';
import type { PaginationResponseDto } from '../utils/dto/infinity-pagination-response.dto.js';

import { AuthProvidersEnum } from '../auth/auth-providers.enum.js';
import { StatusEnum } from '../statuses/status.enum.js';
import { User } from './domain/user.js';
import { UserRepository } from './infrastructure/persistence/user.repository.js';
import { UserCreateDto } from './dto/create-user.dto.js';
import { UserQueryDto } from './dto/query-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
  ) {}

  /**
   * Register a local account, hashing its password before persistence.
   */
  async register(userCreateDto: UserCreateDto): Promise<User> {
    const passwordHash = await hash(userCreateDto.password, 12);

    return this.create({
      firstName: userCreateDto.firstName.trim(),
      lastName: userCreateDto.lastName.trim(),
      email: userCreateDto.email.trim().toLowerCase(),
      phone: userCreateDto.phone ?? null,
      provider: AuthProvidersEnum.EMAIL,
      socialId: null,
      gender: userCreateDto.gender ?? null,
      avatarFileId: null,
      passwordHash,
      emailVerifiedAt: null,
      lastLoginAt: null,
      roles: [],
      status: StatusEnum.PENDING,
      failedLoginAttempts: 0,
      lockedUntil: null,
      preferredLanguage: userCreateDto.preferredLanguage ?? 'en',
    });
  }

  /**
   * Create a new user.
   */
  async create(
    user: Omit<
      User,
      'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
    >,
  ): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(
      user.email,
    );

    if (existingUser) {
      throw new ConflictException(
        'A user with this email already exists.',
      );
    }

    return this.userRepository.create(user);
  }

  /**
   * Update an existing user.
   */
  async update(
    id: User['id'],
    payload: Partial<
      Omit<
        User,
        'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
      >
    >,
  ): Promise<NullableType<User>> {
    if (payload.email) {
      const existingUser = await this.userRepository.findByEmail(
        payload.email,
      );

      if (existingUser && existingUser.id !== id) {
        throw new ConflictException(
          'A user with this email already exists.',
        );
      }
    }

    return this.userRepository.update(id, payload);
  }

  /**
   * Delete a user.
   */
  async delete(id: User['id']): Promise<boolean> {
    return this.userRepository.delete(id);
  }

  /**
   * Find a user by ID.
   */
  async findById(
    id: User['id'],
  ): Promise<NullableType<User>> {
    return this.userRepository.findById(id);
  }

  /**
   * Find a user by email.
   */
  async findByEmail(
    email: User['email'],
  ): Promise<NullableType<User>> {
    return this.userRepository.findByEmail(email);
  }

  /**
   * Find users with pagination and filtering.
   */
  async findAll(
    options: UserQueryDto,
  ): Promise<PaginationResponseDto<User>> {
    return this.userRepository.findAll(options);
  }
}
