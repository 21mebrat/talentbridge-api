import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { AuthProvidersEnum } from '../../../../../auth/auth-providers.enum.js';
import { StatusEnum } from '../../../../../statuses/status.enum.js';

export type UserSchemaDocument = HydratedDocument<UserSchemaClass>;

@Schema({
  collection: 'users',
  timestamps: true,
  toJSON: {
    virtuals: true,
    getters: true,
  },
})
export class UserSchemaClass {
  // Identity

  @Prop({
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  })
  firstName!: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  })
  lastName!: string;

  @Prop({
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 254,
  })
  email!: string;

  @Prop({
    type: String,
    enum: AuthProvidersEnum,
    required: true,
  })
  provider!: AuthProvidersEnum;

  @Prop({
    type: String,
    default: null,
  })
  socialId?: string | null;

  @Prop({
    type: String,
    default: null,
  })
  phone?: string | null;

  @Prop({
    type: String,
    default: null,
  })
  gender?: string | null;

  @Prop({
    type: String,
    default: null,
  })
  avatarFileId?: string | null;

  // Authentication

  @Prop({
    type: String,
    select: false,
    default: undefined,
  })
  passwordHash?: string;

  @Prop({
    type: Date,
    default: null,
  })
  emailVerifiedAt?: Date | null;

  @Prop({
    type: Date,
    default: null,
  })
  lastLoginAt?: Date | null;

  // Authorization

//   @Prop({
//     type: [{ type: Types.ObjectId, ref: RoleSchemaClass.name }],
//     default: [],
//   })
//   roles!: Types.ObjectId[];

  // Account lifecycle

  @Prop({
    type: String,
    enum: StatusEnum,
    required: true,
    default: StatusEnum.PENDING,
  })
  status!: StatusEnum;

  @Prop({
    type: Number,
    default: 0,
    min: 0,
  })
  failedLoginAttempts!: number;

  @Prop({
    type: Date,
    default: null,
  })
  lockedUntil?: Date | null;

  // Preferences

  @Prop({
    type: String,
    default: 'en',
    trim: true,
  })
  preferredLanguage!: string;

  // Soft deletion

  @Prop({
    type: Date,
    default: null,
  })
  deletedAt?: Date | null;

  // Mongoose-managed timestamps

  createdAt!: Date;

  updatedAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(UserSchemaClass);