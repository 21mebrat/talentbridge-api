import { compare } from 'bcryptjs';
import { vi } from 'vitest';

import { AuthProvidersEnum } from '../auth/auth-providers.enum.js';
import { StatusEnum } from '../statuses/status.enum.js';
import { User } from './domain/user.js';
import { UserRepository } from './infrastructure/persistence/user.repository.js';
import { UserCreateDto } from './dto/create-user.dto.js';
import { UsersService } from './users.service.js';

describe('UsersService registration', () => {
  it('hashes the password and applies safe account defaults', async () => {
    const repository = {
      findByEmail: vi.fn().mockResolvedValue(null),
      create: vi.fn(async (user: User) => user),
    };
    const service = new UsersService(
      repository as unknown as UserRepository,
    );
    const dto = {
      firstName: ' Abebe ',
      lastName: ' Kebede ',
      email: 'ABEBE@example.com',
      password: 'StrongPassword123!',
    } as UserCreateDto;

    const createdUser = await service.register(dto);
    const persistedUser = repository.create.mock.calls[0]?.[0];

    expect(createdUser).toBe(persistedUser);
    expect(persistedUser).toMatchObject({
      firstName: 'Abebe',
      lastName: 'Kebede',
      email: 'abebe@example.com',
      provider: AuthProvidersEnum.EMAIL,
      roles: [],
      status: StatusEnum.PENDING,
      failedLoginAttempts: 0,
      preferredLanguage: 'en',
    });
    expect(persistedUser.passwordHash).not.toBe(dto.password);
    await expect(
      compare(dto.password, persistedUser.passwordHash ?? ''),
    ).resolves.toBe(true);
  });
});