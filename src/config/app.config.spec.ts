import { afterEach, describe, expect, it, vi } from 'vitest';
import appConfig from './app.config.js';

describe('app.config', () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    const baseEnv = () => {
        vi.stubEnv('APP_NAME', 'talentbridge');
    };

    it('accepts NODE_ENV=development', () => {
        baseEnv();
        vi.stubEnv('NODE_ENV', 'development');
        expect(() => appConfig()).not.toThrow();
    });

    it('rejects an unknown NODE_ENV', () => {
        baseEnv();
        vi.stubEnv('NODE_ENV', 'staging');
        expect(() => appConfig()).toThrow('NODE_ENV');
    });

    it('uses APP_PORT, then PORT, then 3000', async () => {
        baseEnv();
        vi.stubEnv('APP_PORT', '4000');
        vi.stubEnv('PORT', '5000');
        expect((await appConfig()).port).toBe(4000);

        vi.unstubAllEnvs();
        baseEnv();
        vi.stubEnv('PORT', '5000');
        expect((await appConfig()).port).toBe(5000);
    });

    it('rejects a non-numeric port', () => {
        baseEnv();
        vi.stubEnv('PORT', 'abc');
        expect(() => appConfig()).toThrow('PORT');
    });

    it('requires explicit CORS origins in production', () => {
        baseEnv();
        vi.stubEnv('NODE_ENV', 'production');
        expect(() => appConfig()).toThrow('APP_CORS_ORIGINS');
    });
});