
import {
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { User } from './domain/user.js';
import {
  PaginatedUsers,
  UserPaginationOptions,
  UserRepository,
} from './domain/user.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
  ) {}

  async create(user: User): Promise<User> {
    // Business rule: an email must not already belong to another user.
    const existingUser = await this.userRepository.findByEmail(
      user.email,
    );

    if (existingUser) {
      throw new ConflictException(
        'A user with this email already exists',
      );
    }

    return this.userRepository.create(user);
  }

  async update(user: Partial<User>): Promise<User> {
    if (!user.id) {
      throw new ConflictException(
        'User id is required to update a user',
      );
    }

    // Check email uniqueness only when the email is being changed.
    if (user.email !== undefined) {
      const existingUser = await this.userRepository.findByEmail(
        user.email,
      );

      if (existingUser && existingUser.id !== user.id) {
        throw new ConflictException(
          'A user with this email already exists',
        );
      }
    }

    return this.userRepository.update(user);
  }

  async delete(id: User['id']): Promise<object> {
    return this.userRepository.delete(id);
  }

  async findById(id: User['id']): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async findByEmail(email: User['email']): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async findOne(
    email?: User['email'],
    id?: User['id'],
  ): Promise<User | null> {
    return this.userRepository.findOne(email, id);
  }

  async findAll(
    options: UserPaginationOptions,
  ): Promise<PaginatedUsers> {
    return this.userRepository.findAll(options);
  }
}
