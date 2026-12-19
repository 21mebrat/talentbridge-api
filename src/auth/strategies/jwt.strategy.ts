
import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import type { AllConfigType } from '../../config/config.type.js';
import type { JwtPayloadType } from './types/jwt-payload.type.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        configService: ConfigService<AllConfigType>,
    ) {
        super({
            // Extract the JWT from the Authorization: Bearer header.
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

            // Use the configured authentication secret to verify the signature.
            secretOrKey: configService.getOrThrow('auth.secret', {
                infer: true,
            }),

            // Only accept tokens signed with the configured algorithm.
            algorithms: ['HS256'],

            // Reject expired tokens.
            ignoreExpiration: false,
        });
    }

    /**
     * Called by Passport after successfully verifying the JWT.
     *
     * The returned payload becomes request.user.
     *
     * We intentionally do not query the user repository here.
     * Access-token authentication remains stateless.
     */
    public validate(payload: JwtPayloadType): JwtPayloadType {
        if (!payload.id) {
            throw new UnauthorizedException('Invalid access token');
        }

        return payload;
    }
}
