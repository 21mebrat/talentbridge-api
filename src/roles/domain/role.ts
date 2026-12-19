
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class Role {
  @ApiProperty({
    type: String,
    example: '675abc123456789012345678',
  })
  id!: string;

  @ApiProperty({
    type: String,
    example: 'Platform Administrator',
  })
  @Expose({ groups: ['admin'] })
  name!: string;

  @ApiProperty({
    type: String,
    example: 'platform_admin',
  })
  @Expose({ groups: ['admin'] })
  code!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'Has full access to platform administration.',
    nullable: true,
  })
  description?: string | null;

  @ApiProperty({
    type: [String],
    example: ['users.read', 'users.create', 'users.update'],
  })
  permissions!: string[];

  @ApiProperty({
    type: Boolean,
    example: true,
  })
  isSystem!: boolean;

  @ApiProperty({
    type: Boolean,
    example: true,
  })
  isActive!: boolean;

  @ApiProperty({
    type: Date,
    example: '2026-12-19T10:00:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    type: Date,
    example: '2026-12-19T10:00:00.000Z',
  })
  updatedAt!: Date;

  @ApiPropertyOptional({
    type: Date,
    nullable: true,
  })
  deletedAt?: Date | null;
}
