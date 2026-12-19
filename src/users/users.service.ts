import {
  HttpStatus,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';

import { User } from './domain/user.js';
import { UserEmailTakenError } from './domain/user-email-taken.error.js';
import {
  PaginatedUsers,
  UserPaginationOptions,
  UserRepository,
} from './infrastructure/persistence/user.repository.js';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(user: User): Promise<User> {
    // Friendly path: report the conflict before touching the unique index.
    const existingUser = await this.userRepository.findByEmail(user.email);

    if (existingUser) {
      throw this.emailAlreadyExists();
    }

    try {
      return await this.userRepository.create(user);
    } catch (error) {
      // Race path: two requests passed the check above at the same time.
      if (error instanceof UserEmailTakenError) {
        throw this.emailAlreadyExists();
      }
      throw error;
    }
  }

  async update(
    id: User['id'],
    payload: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<User> {
    // Check email uniqueness only when the email is being changed.
    if (payload.email !== undefined) {
      const existingUser = await this.userRepository.findByEmail(
        payload.email,
      );

      if (existingUser && existingUser.id !== id) {
        throw this.emailAlreadyExists();
      }
    }

    let updatedUser: User | null;

    try {
      updatedUser = await this.userRepository.update(id, payload);
    } catch (error) {
      if (error instanceof UserEmailTakenError) {
        throw this.emailAlreadyExists();
      }
      throw error;
    }

    if (!updatedUser) {
      throw this.userNotFound();
    }

    return updatedUser;
  }

  async remove(id: User['id']): Promise<void> {
    const removed = await this.userRepository.remove(id);

    if (!removed) {
      throw this.userNotFound();
    }
  }

  findById(id: User['id']): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  findByEmail(email: User['email']): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  findOne(email?: User['email'], id?: User['id']): Promise<User | null> {
    return this.userRepository.findOne(email, id);
  }

  findAll(options: UserPaginationOptions): Promise<PaginatedUsers> {
    return this.userRepository.findAll(options);
  }

  private emailAlreadyExists(): UnprocessableEntityException {
    return new UnprocessableEntityException({
      status: HttpStatus.UNPROCESSABLE_ENTITY,
      errors: { email: 'emailAlreadyExists' },
    });
  }

  private userNotFound(): NotFoundException {
    return new NotFoundException({
      status: HttpStatus.NOT_FOUND,
      errors: { id: 'userNotFound' },
    });
  }
}