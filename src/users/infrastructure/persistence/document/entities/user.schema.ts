
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserSchemaDocument = HydratedDocument<UserSchemaClass>;

@Schema({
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
    })
    firstName!: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
    })
    lastName!: string;

    @Prop({
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    })
    email!: string;

    @Prop({
        type: String,
        default: null,
    })
    phone?: string | null;

    @Prop({
        type: String,
        default: null,
    })
    avatarFileId?: string | null;

    // Authentication

    @Prop({
        type: String,
        select: false,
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

    @Prop({
        type: [String],
        default: [],
    })
    roleIds!: string[];

    // Account lifecycle

    @Prop({
        type: String,
        required: true,
    })
    statusId!: string;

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
    })
    preferredLanguage!: string;

    // Soft deletion

    @Prop({
        type: Date,
        default: null,
    })
    deletedAt?: Date | null;
    createdAt!: Date;
    updatedAt!: Date;
}

export const UserSchema = SchemaFactory.createForClass(UserSchemaClass);
