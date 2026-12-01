import type { PasswordResetEmailSender } from "./email.js";
import type { AuthRepository, AuthUser, PreferencesUpdate, ProfileUpdate, SessionIdentity } from "./types.js";
declare const SESSION_COOKIE = "syncode_session";
export interface IssuedSession {
    token: string;
    expiresAt: Date;
}
export declare class AuthService {
    private readonly repository;
    private readonly emailSender;
    private readonly now;
    constructor(repository: AuthRepository, emailSender: PasswordResetEmailSender, now?: () => Date);
    register(input: {
        email: string;
        username?: string;
        displayName: string;
        password: string;
    }): Promise<{
        user: AuthUser;
        session: IssuedSession;
    }>;
    login(input: {
        email: string;
        password: string;
    }): Promise<{
        user: AuthUser;
        session: IssuedSession;
    }>;
    resolveSession(token: string): Promise<SessionIdentity | null>;
    logout(session: SessionIdentity | null): Promise<void>;
    logoutOtherSessions(session: SessionIdentity): Promise<void>;
    requestPasswordReset(email: string): Promise<void>;
    resetPassword(token: string, password: string): Promise<void>;
    changePassword(session: SessionIdentity, currentPassword: string, newPassword: string): Promise<void>;
    updateProfile(userId: string, update: ProfileUpdate): Promise<AuthUser>;
    getPreferences(userId: string): Promise<import("./types.js").UserPreferences>;
    updatePreferences(userId: string, update: PreferencesUpdate): Promise<import("./types.js").UserPreferences>;
    private issueSession;
}
export { SESSION_COOKIE };
