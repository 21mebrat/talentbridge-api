
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { FileDriver } from '../config/file-config.type.js';
import { User } from '../../users/domain/user.js';

export class File {
  // Identity
  @ApiProperty({
    type: String,
    example: '65f1a2b3c4d5e6f789012345',
  })
  @Expose({ groups: ['me', 'admin'] })
  id!: string;

  // File metadata
  @ApiProperty({
    type: String,
    example: 'resume.pdf',
  })
  @Expose({ groups: ['me', 'admin'] })
  name!: string;

  @ApiProperty({
    type: String,
    example: 'application/pdf',
  })
  @Expose({ groups: ['me', 'admin'] })
  mimeType!: string;

  @ApiProperty({
    type: Number,
    example: 245760,
    description: 'File size in bytes.',
  })
  @Expose({ groups: ['me', 'admin'] })
  size!: number;

  // Storage information
  @ApiProperty({
    enum: FileDriver,
    example: 'cloudinary',
  })
  @Expose({ groups: ['me', 'admin'] })
  storageDriver!: FileDriver;

  @ApiProperty({
    type: String,
    example: 'https://res.cloudinary.com/example/raw/upload/v1234567890/talentbridge/resumes/abebe-resume.pdf',
  })
  @Expose({ groups: ['me', 'admin'] })
  url!: string;

  // Ownership
  @ApiProperty({
    type: Object,
    description: 'User who uploaded the file.',
  })
  uploadedBy!: User;

  // Audit timestamps
  @ApiProperty({
    type: Date,
    example: '2026-12-20T10:00:00.000Z',
  })
  @Expose({ groups: ['me', 'admin'] })
  createdAt!: Date;

  @ApiProperty({
    type: Date,
    example: '2026-12-20T10:00:00.000Z',
  })
  @Expose({ groups: ['me', 'admin'] })
  updatedAt!: Date;
}
