import { User } from '../../../../domain/user.js';
import {
    UserSchemaClass,
    UserSchemaDocument,
} from '../entities/user.schema.js';

export class UserMapper {
     // Converts a Mongoose document into a domain User.
    static toDomain(raw: UserSchemaDocument): User {
        const user = new User();

        // Identity
        user.id = raw._id.toString();
        user.firstName = raw.firstName;
        user.lastName = raw.lastName;
        user.email = raw.email;

        // Contact information
        if (raw.phone !== undefined) {
            user.phone = raw.phone;
        }

        if (raw.avatarFileId !== undefined) {
            user.avatarFileId = raw.avatarFileId;
        }

        // Authentication
        if (raw.passwordHash !== undefined) {
            user.passwordHash = raw.passwordHash;
        }

        if (raw.emailVerifiedAt !== undefined) {
            user.emailVerifiedAt = raw.emailVerifiedAt;
        }

        if (raw.lastLoginAt !== undefined) {
            user.lastLoginAt = raw.lastLoginAt;
        }

        // Authorization
        user.roleIds = raw.roleIds;
        user.statusId = raw.statusId;

        // Account lifecycle
        user.failedLoginAttempts = raw.failedLoginAttempts;

        if (raw.lockedUntil !== undefined) {
            user.lockedUntil = raw.lockedUntil;
        }

        // Preferences
        user.preferredLanguage = raw.preferredLanguage;

        // Audit timestamps
        user.createdAt = raw.createdAt;
        user.updatedAt = raw.updatedAt;

        // Soft deletion
        if (raw.deletedAt !== undefined) {
            user.deletedAt = raw.deletedAt;
        }

        return user;
    }

     //Converts a domain User into data suitable for MongoDB persistence.

    static toPersistence(user: User): Partial<UserSchemaClass> {
        return {
            // Identity
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,

            // Contact information
            phone: user.phone ?? null,
            avatarFileId: user.avatarFileId ?? null,

            // Authentication
            ...(user.passwordHash !== undefined && {
                passwordHash: user.passwordHash,
            }),

            emailVerifiedAt: user.emailVerifiedAt ?? null,
            lastLoginAt: user.lastLoginAt ?? null,

            // Authorization
            roleIds: user.roleIds,
            statusId: user.statusId,

            // Account lifecycle
            failedLoginAttempts: user.failedLoginAttempts,
            lockedUntil: user.lockedUntil ?? null,

            // Preferences
            preferredLanguage: user.preferredLanguage,

            // Soft deletion
            deletedAt: user.deletedAt ?? null,
        };
    }
}