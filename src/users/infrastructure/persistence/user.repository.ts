import {
  PaginatedResult,
  PaginationOptions,
} from '../../../utils/types/pagination-options.js';
import { User } from '../../domain/user.js';

export type UserFilter = Partial<
  Pick<User, 'email' | 'statusId' | 'preferredLanguage'>
> & {
  roleId?: User['roleIds'][number];
  isEmailVerified?: boolean;
  search?: string;
};

export type UserSortField =
  | 'createdAt'
  | 'updatedAt'
  | 'email'
  | 'firstName'
  | 'lastName';

export type UserPaginationOptions = PaginationOptions<
  UserFilter,
  UserSortField
>;

export type PaginatedUsers = PaginatedResult<User, 'users'>;

export abstract class UserRepository {
  /** Throws UserEmailTakenError when the unique email index is violated. */
  abstract create(user: User): Promise<User>;

  /** Returns null when no active user matches the id. */
  abstract update(
    id: User['id'],
    payload: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<User | null>;

  /** Soft delete. Returns false when no active user matches the id. */
  abstract remove(id: User['id']): Promise<boolean>;

  abstract findById(id: User['id']): Promise<User | null>;

  abstract findByEmail(email: User['email']): Promise<User | null>;

  abstract findOne(
    email?: User['email'],
    id?: User['id'],
  ): Promise<User | null>;

  abstract findAll(
    paginationOptions: UserPaginationOptions,
  ): Promise<PaginatedUsers>;
}