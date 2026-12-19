import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { vi } from 'vitest';

import { User } from './domain/user.js';
import { UserEmailTakenError } from './domain/user-email-taken.error.js';
import { UserRepository } from './infrastructure/persistence/user.repository.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  const repository = {
    findByEmail: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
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

  describe('create', () => {
    it('creates a user when the email is free', async () => {
      repository.findByEmail.mockResolvedValue(null);
      repository.create.mockImplementation(async (user: User) => user);

      const user = { email: 'abebe@example.com' } as User;

      await expect(service.create(user)).resolves.toBe(user);
      expect(repository.create).toHaveBeenCalledWith(user);
    });

    it('rejects a duplicate email with a 422', async () => {
      repository.findByEmail.mockResolvedValue({ id: '1' } as User);

      await expect(
        service.create({ email: 'abebe@example.com' } as User),
      ).rejects.toBeInstanceOf(UnprocessableEntityException);
      expect(repository.create).not.toHaveBeenCalled();
    });

    it('maps a unique-index race to a 422', async () => {
      repository.findByEmail.mockResolvedValue(null);
      repository.create.mockRejectedValue(new UserEmailTakenError());

      await expect(
        service.create({ email: 'abebe@example.com' } as User),
      ).rejects.toBeInstanceOf(UnprocessableEntityException);
    });

    it('does not swallow unexpected repository errors', async () => {
      repository.findByEmail.mockResolvedValue(null);
      repository.create.mockRejectedValue(new Error('connection lost'));

      await expect(
        service.create({ email: 'abebe@example.com' } as User),
      ).rejects.toThrow('connection lost');
    });
  });

  describe('update', () => {
    it('allows an update that keeps the same email', async () => {
      repository.findByEmail.mockResolvedValue({ id: '1' } as User);
      repository.update.mockResolvedValue({ id: '1' } as User);

      await expect(
        service.update('1', { email: 'a@b.co' }),
      ).resolves.toBeDefined();
      expect(repository.update).toHaveBeenCalledWith('1', {
        email: 'a@b.co',
      });
    });

    it('rejects an email that belongs to another user', async () => {
      repository.findByEmail.mockResolvedValue({ id: '2' } as User);

      await expect(
        service.update('1', { email: 'a@b.co' }),
      ).rejects.toBeInstanceOf(UnprocessableEntityException);
      expect(repository.update).not.toHaveBeenCalled();
    });

    it('answers 404 when the user does not exist', async () => {
      repository.update.mockResolvedValue(null);

      await expect(
        service.update('1', { firstName: 'New' }),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('remove', () => {
    it('removes an existing user', async () => {
      repository.remove.mockResolvedValue(true);

      await expect(service.remove('1')).resolves.toBeUndefined();
    });

    it('answers 404 when the user does not exist', async () => {
      repository.remove.mockResolvedValue(false);

      await expect(service.remove('1')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });
});