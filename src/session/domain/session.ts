import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class Session {
  @ApiProperty({
    type: String,
    example: '675abc123456789012345678',
  })
  id!: string;

  @ApiProperty({
    type: String,
    example: '675abc123456789012345679',
  })
  @Expose({ groups: ['admin'] })
  userId!: string;

  @ApiProperty({
    type: String,
    example: 'hashed-refresh-token',
  })
  refreshToken!: string;

  @ApiPropertyOptional({
    type: String,
    example: 'Mozilla/5.0 (X11; Linux x86_64)',
    nullable: true,
  })
  userAgent?: string | null; // user device 

  @ApiPropertyOptional({
    type: String,
    example: '192.168.1.10',
    nullable: true,
  })
  ipAddress?: string | null;

  @ApiProperty({
    type: Date,
    example: '2026-12-19T10:00:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    type: Date,
    example: '2026-12-26T10:00:00.000Z',
  })
  expiresAt!: Date;
}