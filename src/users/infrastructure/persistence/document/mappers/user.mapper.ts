import { User } from '../../../../domain/user.js';

import type {
  UserSchemaClass,
  UserSchemaDocument,
} from '../entities/user.schema.js';

export class UserMapper {
  /**
   * Convert a Mongoose document into a User domain object.
   */
  static toDomain(
    raw: UserSchemaDocument,
  ): User {
    const user = new User();

    user.id = raw._id.toString();

    user.firstName = raw.firstName;
    user.lastName = raw.lastName;
    user.email = raw.email;

    user.provider = raw.provider;
    user.socialId = raw.socialId ?? null;

    user.phone = raw.phone ?? null;
    user.gender = raw.gender ?? null;
    user.avatarFileId = raw.avatarFileId ?? null;

    user.passwordHash = raw.passwordHash;

    user.emailVerifiedAt = raw.emailVerifiedAt ?? null;
    user.lastLoginAt = raw.lastLoginAt ?? null;
    user.roles = [];

    user.status = raw.status;

    user.failedLoginAttempts = raw.failedLoginAttempts;
    user.lockedUntil = raw.lockedUntil ?? null;

    user.preferredLanguage = raw.preferredLanguage;

    user.createdAt = raw.createdAt;
    user.updatedAt = raw.updatedAt;
    user.deletedAt = raw.deletedAt ?? null;

    return user;
  }

  /**
   * Convert a User domain object into MongoDB persistence data.
   */
  static toPersistence(
    user: User,
  ): Partial<UserSchemaClass> {
    return {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,

      provider: user.provider,
      socialId: user.socialId ?? null,

      phone: user.phone ?? null,
      gender: user.gender ?? null,
      avatarFileId: user.avatarFileId ?? null,

      passwordHash: user.passwordHash,

      emailVerifiedAt: user.emailVerifiedAt ?? null,
      lastLoginAt: user.lastLoginAt ?? null,

      status: user.status,

      failedLoginAttempts: user.failedLoginAttempts,
      lockedUntil: user.lockedUntil ?? null,

      preferredLanguage: user.preferredLanguage,

      deletedAt: user.deletedAt ?? null,
    };
  }
}