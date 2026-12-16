
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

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
    type: [String],
    example: ['candidate'],
  })
  @Expose({ groups: ['me', 'admin'] })
  roleIds!: string[];

  // Account lifecycle

  @ApiProperty({
    type: String,
    example: 'active',
  })
  @Expose({ groups: ['me', 'admin'] })
  statusId!: string;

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
