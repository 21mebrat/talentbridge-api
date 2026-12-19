
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { AuthProvidersEnum } from '../../auth/auth-providers.enum.js';
import { Role } from '../../roles/domain/role.js';
import { StatusEnum } from '../../statuses/status.enum.js';

export class User {
  // Identity

  @ApiProperty({
    type: String,
    example: '65f1a2b3c4d5e6f789012345',
  })
  @Expose({ groups: ['me', 'admin'] })
  id!: string;

  @ApiProperty({
    type: String,
    example: 'Abebe',
  })
  @Expose({ groups: ['me', 'admin'] })
  firstName!: string;

  @ApiProperty({
    type: String,
    example: 'Kebede',
  })
  @Expose({ groups: ['me', 'admin'] })
  lastName!: string;

  @ApiProperty({
    type: String,
    example: 'abebe@example.com',
  })
  @Expose({ groups: ['me', 'admin'] })
  email!: string;

  @ApiPropertyOptional({
    type: String,
    example: '+251911123456',
    nullable: true,
  })
  @Expose({ groups: ['me', 'admin'] })
  phone?: string | null;

  @ApiProperty({
    enum: AuthProvidersEnum,
    example: AuthProvidersEnum.GOOGLE,
  })
  @Expose({ groups: ['me', 'admin'] })
  provider!: AuthProvidersEnum;

  @ApiPropertyOptional({
    type: String,
    example: '1234567890',
    nullable: true,
  })
  @Expose({ groups: ['me', 'admin'] })
  socialId?: string | null;

  @ApiPropertyOptional({
    type: String,
    example: 'male',
    nullable: true,
  })
  @Expose({ groups: ['me', 'admin'] })
  gender?: string | null;

  @ApiPropertyOptional({
    type: String,
    example: '65f1a2b3c4d5e6f789012346',
    nullable: true,
  })
  @Expose({ groups: ['me', 'admin'] })
  avatarFileId?: string | null;

  // Authentication

  @ApiPropertyOptional({
    type: String,
    description: 'Hashed password. Never returned in API responses.',
    writeOnly: true,
  })
  @Exclude({ toPlainOnly: true })
  passwordHash?: string;

  @ApiPropertyOptional({
    type: Date,
    nullable: true,
  })
  @Expose({ groups: ['me', 'admin'] })
  emailVerifiedAt?: Date | null;

  @ApiPropertyOptional({
    type: Date,
    nullable: true,
  })
  @Expose({ groups: ['admin'] })
  lastLoginAt?: Date | null;

  // Authorization

  @ApiProperty({
    type: () => [Role],
    example: [
      {
        id: '65f1a2b3c4d5e6f789012345',
        name: 'Candidate',
        code: 'candidate',
      },
    ],
  })
  @Expose({ groups: ['me', 'admin'] })
  roles!: Role[];
  // Account lifecycle

  @ApiProperty({
    enum: StatusEnum,
    example: StatusEnum.ACTIVE,
  })
  @Expose({ groups: ['me', 'admin'] })
  status!: StatusEnum;

  @ApiProperty({
    type: Number,
    example: 0,
  })
  @Expose({ groups: ['admin'] })
  failedLoginAttempts!: number;

  @ApiPropertyOptional({
    type: Date,
    nullable: true,
  })
  @Expose({ groups: ['admin'] })
  lockedUntil?: Date | null;

  // Preferences

  @ApiProperty({
    type: String,
    example: 'en',
  })
  @Expose({ groups: ['me', 'admin'] })
  preferredLanguage!: string;

  // Audit timestamps

  @ApiProperty({
    type: Date,
  })
  @Expose({ groups: ['me', 'admin'] })
  createdAt!: Date;

  @ApiProperty({
    type: Date,
  })
  @Expose({ groups: ['me', 'admin'] })
  updatedAt!: Date;

  @ApiPropertyOptional({
    type: Date,
    nullable: true,
  })
  @Expose({ groups: ['admin'] })
  deletedAt?: Date | null;
}
