import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RoleDto {
  @ApiProperty({
    type: String,
    example: '675abc123456789012345678',
  })
  id!: string;

  @ApiProperty({
    type: String,
    example: 'Platform Administrator',
  })
  name!: string;

  @ApiProperty({
    type: String,
    example: 'platform_admin',
  })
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
    example: null,
  })
  deletedAt?: Date | null;
}