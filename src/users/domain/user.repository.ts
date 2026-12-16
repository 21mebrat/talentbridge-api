import {
  PaginatedResult,
  PaginationOptions,
} from '../../utils/types/pagination-options.js';
import { User } from './user.js';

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
  abstract create(user: User): Promise<User>;

  abstract update(user:Partial<User>):Promise<User>;

  abstract delete(id:User["id"]):Promise<object>
  
  abstract findById(id: User['id']): Promise<User | null>;

  abstract findByEmail(email: User['email']): Promise<User | null>;

  abstract findOne(email?:User["email"], id?:User["id"]):Promise<User | null>;

  abstract findAll(
    paginationOptions: UserPaginationOptions,
  ): Promise<PaginatedUsers>;
}