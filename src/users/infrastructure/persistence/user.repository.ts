import type { NullableType } from '../../../utils/types/nullable.type.js';
import type { PaginationResponseDto } from '../../../utils/dto/infinity-pagination-response.dto.js';

import type { User } from '../../domain/user.js';
import type { UserQueryDto } from '../../dto/query-user.dto.js';

export abstract class UserRepository {
  abstract create(
    user: Omit<
      User,
      'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
    >,
  ): Promise<User>;

  abstract update(
    id: User['id'],
    user: Partial<
      Omit<
        User,
        'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
      >
    >,
  ): Promise<NullableType<User>>;

  abstract delete(id: User['id']): Promise<boolean>;

  abstract findById(
    id: User['id'],
  ): Promise<NullableType<User>>;

  abstract findByEmail(
    email: User['email'],
  ): Promise<NullableType<User>>;

  abstract findAll(
    options: UserQueryDto,
  ): Promise<PaginationResponseDto<User>>;
}