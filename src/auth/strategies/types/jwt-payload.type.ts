import type { User } from '../../../users/domain/user.js';
import type { Session } from '../../../session/domain/session.js';

export type JwtPayloadType = {
  id: User['id'];
  roleIds: User['roleIds'];
  sessionId: Session['id'];

  // Standard registered JWT claims

  /** Issuer: identifies the application or authentication server that issued the token. */
  iss: string;

  /** Subject: identifies the principal (user) represented by this token. */
  sub: User['id'];

  /** Audience: identifies the intended recipient(s) of this token, such as the TalentBridge API. */
  aud: string | string[];

};