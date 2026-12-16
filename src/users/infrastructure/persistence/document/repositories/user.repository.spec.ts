import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Model } from 'mongoose';
import { vi } from 'vitest';

import { User } from '../../../../domain/user.js';
import {
  UserSchemaClass,
  UserSchemaDocument,
} from '../entities/user.schema.js';
import { UserDocumentRepository } from './user.repository.js';

const userId = '65f1a2b3c4d5e6f789012345';

const createDocument = (
  overrides: Record<string, unknown> = {},
): UserSchemaDocument =>
  ({
    _id: { toString: () => userId },
    firstName: 'Abebe',
    lastName: 'Kebede',
    email: 'abebe@example.com',
    phone: null,
    avatarFileId: null,
    passwordHash: undefined,
    emailVerifiedAt: null,
    lastLoginAt: null,
    roleIds: ['candidate'],
    statusId: 'active',
    failedLoginAttempts: 0,
    lockedUntil: null,
    preferredLanguage: 'en',
    deletedAt: null,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    ...overrides,
  }) as unknown as UserSchemaDocument;

const createChainQuery = <T>(value: T) => {
  const query = {
    sort: vi.fn(),
    skip: vi.fn(),
    limit: vi.fn(),
    exec: vi.fn().mockResolvedValue(value),
  };
  query.sort.mockReturnValue(query);
  query.skip.mockReturnValue(query);
  query.limit.mockReturnValue(query);
  return query;
};

describe('UserDocumentRepository', () => {
  const model = {
    find: vi.fn(),
    countDocuments: vi.fn(),
    findOne: vi.fn(),
    findOneAndUpdate: vi.fn(),
  };

  const repository = new UserDocumentRepository(
    model as unknown as Model<UserSchemaClass>,
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns a paginated, filtered and sorted user list', async () => {
    const findQuery = createChainQuery([createDocument()]);
    model.find.mockReturnValue(findQuery);
    model.countDocuments.mockReturnValue({
      exec: vi.fn().mockResolvedValue(12),
    });

    const result = await repository.findAll({
      page: 2,
      limit: 5,
      sortBy: 'email',
      sortOrder: 1,
      filter: {
        statusId: 'active',
        roleId: 'candidate',
        isEmailVerified: true,
        search: 'abe',
      },
    });

    expect(model.find).toHaveBeenCalledWith({
      $and: expect.arrayContaining([
        { deletedAt: null },
        { statusId: 'active' },
        { roleIds: 'candidate' },
        { emailVerifiedAt: { $ne: null } },
        { $or: expect.any(Array) },
      ]),
    });
    expect(findQuery.sort).toHaveBeenCalledWith({ email: 1 });
    expect(findQuery.skip).toHaveBeenCalledWith(5);
    expect(findQuery.limit).toHaveBeenCalledWith(5);
    expect(result).toMatchObject({
      totalUsers: 12,
      currentPage: 2,
      totalPages: 3,
    });
    expect(result.users).toHaveLength(1);
    expect(result.users[0]).toBeInstanceOf(User);
  });

  it('updates only the provided fields of a user', async () => {
    model.findOneAndUpdate.mockReturnValue({
      exec: vi.fn().mockResolvedValue(createDocument({ firstName: 'New' })),
    });

    const updated = await repository.update({ id: userId, firstName: 'New' });

    expect(model.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: userId, deletedAt: null },
      { $set: { firstName: 'New' } },
      { new: true, runValidators: true },
    );
    expect(updated.firstName).toBe('New');
  });

  it('rejects an update without an id or with no fields', async () => {
    await expect(repository.update({ firstName: 'New' })).rejects.toThrow(
      BadRequestException,
    );
    await expect(repository.update({ id: userId })).rejects.toThrow(
      BadRequestException,
    );
  });

  it('throws when updating a user that does not exist', async () => {
    model.findOneAndUpdate.mockReturnValue({
      exec: vi.fn().mockResolvedValue(null),
    });

    await expect(
      repository.update({ id: userId, firstName: 'New' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('soft deletes a user', async () => {
    model.findOneAndUpdate.mockReturnValue({
      exec: vi.fn().mockResolvedValue(createDocument()),
    });

    const result = (await repository.delete(userId)) as {
      id: string;
      deletedAt: Date;
    };

    expect(model.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: userId, deletedAt: null },
      { $set: { deletedAt: expect.any(Date) } },
      { new: true },
    );
    expect(result.id).toBe(userId);
    expect(result.deletedAt).toBeInstanceOf(Date);
  });

  it('finds one user by email and id while excluding deleted users', async () => {
    model.findOne.mockReturnValue({
      exec: vi.fn().mockResolvedValue(createDocument()),
    });

    const user = await repository.findOne('abebe@example.com', userId);

    expect(model.findOne).toHaveBeenCalledWith({
      $and: [
        { deletedAt: null },
        { email: 'abebe@example.com' },
        { _id: userId },
      ],
    });
    expect(user?.id).toBe(userId);
  });

  it('returns null for an invalid id or when no criteria are supplied', async () => {
    await expect(repository.findById('not-an-id')).resolves.toBeNull();
    await expect(repository.findOne()).resolves.toBeNull();
    expect(model.findOne).not.toHaveBeenCalled();
  });
});
