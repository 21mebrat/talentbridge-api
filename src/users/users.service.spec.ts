import { ConflictException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';

import { User } from './domain/user.js';
import { UserRepository } from './domain/user.repository.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  const repository = {
    findByEmail: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: UserRepository, useValue: repository },
      ],
    }).compile();

    service = moduleRef.get(UsersService);
  });

  it('creates a user when the email is free', async () => {
    repository.findByEmail.mockResolvedValue(null);
    repository.create.mockImplementation(async (user: User) => user);

    const user = { email: 'abebe@example.com' } as User;
    await expect(service.create(user)).resolves.toBe(user);
    expect(repository.create).toHaveBeenCalledWith(user);
  });

  it('rejects a duplicate email with a 409', async () => {
    repository.findByEmail.mockResolvedValue({ id: '1' } as User);

    await expect(service.create({ email: 'abebe@example.com' } as User))
      .rejects.toBeInstanceOf(ConflictException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('allows an update that keeps the same email', async () => {
    repository.findByEmail.mockResolvedValue({ id: '1' } as User);
    repository.update.mockResolvedValue({ id: '1' } as User);

    await expect(service.update({ id: '1', email: 'a@b.co' })).resolves.toBeDefined();
  });
});