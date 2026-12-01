import { environment } from "../env.js";
import { logger } from "../logger.js";
import { AuthError } from "./errors.js";
import { createOpaqueToken, hashPassword, hashToken, verifyPassword, } from "./crypto.js";
const SESSION_COOKIE = "syncode_session";
const SESSION_TOUCH_INTERVAL_MS = 5 * 60 * 1000;
const dummyPasswordHash = hashPassword(createOpaqueToken());
export class AuthService {
    repository;
    emailSender;
    now;
    constructor(repository, emailSender, now = () => new Date()) {
        this.repository = repository;
        this.emailSender = emailSender;
        this.now = now;
    }
    async register(input) {
        const passwordHash = await hashPassword(input.password);
        const user = await this.repository.createAccount({
            email: input.email.trim().toLowerCase(),
            username: input.username?.trim().toLowerCase() ?? null,
            displayName: input.displayName,
            passwordHash,
        });
        return { user, session: await this.issueSession(user.id) };
    }
    async login(input) {
        const account = await this.repository.findAccountByEmail(input.email.trim().toLowerCase());
        const passwordHash = account?.passwordHash ?? (await dummyPasswordHash);
        const passwordMatches = await verifyPassword(passwordHash, input.password);
        if (!account || account.user.status !== "ACTIVE" || !passwordMatches) {
            throw new AuthError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
        }
        return {
            user: account.user,
            session: await this.issueSession(account.user.id),
        };
    }
    async resolveSession(token) {
        const now = this.now();
        const session = await this.repository.findSession(hashToken(token), now);
        if (session) {
            await this.repository.touchSession(session.id, now, new Date(now.getTime() - SESSION_TOUCH_INTERVAL_MS));
        }
        return session;
    }
    async logout(session) {
        if (session) {
            await this.repository.revokeSession(session.id, session.userId, this.now());
        }
    }
    async logoutOtherSessions(session) {
        await this.repository.revokeAllSessions(session.userId, this.now(), session.id);
    }
    async requestPasswordReset(email) {
        const account = await this.repository.findAccountByEmail(email.trim().toLowerCase());
        if (!account || account.user.status !== "ACTIVE" || !account.user.email) {
            return;
        }
        const token = createOpaqueToken();
        const expiresAt = new Date(this.now().getTime() + environment.RESET_TOKEN_TTL_MINUTES * 60_000);
        await this.repository.createPasswordResetToken({
            userId: account.user.id,
            tokenHash: hashToken(token),
            expiresAt,
            createdAt: this.now(),
        });
        const resetUrl = new URL("/reset-password", environment.FRONTEND_ORIGIN);
        resetUrl.searchParams.set("token", token);
        try {
            await this.emailSender.send({
                to: account.user.email,
                resetUrl: resetUrl.toString(),
                expiresInMinutes: environment.RESET_TOKEN_TTL_MINUTES,
            });
        }
        catch (error) {
            logger.warn({ errorName: error instanceof Error ? error.name : "UnknownError" }, "Password reset email delivery failed");
        }
    }
    async resetPassword(token, password) {
        const changed = await this.repository.completePasswordReset({
            tokenHash: hashToken(token),
            passwordHash: await hashPassword(password),
            now: this.now(),
        });
        if (!changed) {
            throw new AuthError(400, "INVALID_RESET_TOKEN", "The reset link is invalid or expired.");
        }
    }
    async changePassword(session, currentPassword, newPassword) {
        const account = await this.repository.findAccountById(session.userId);
        if (!account?.passwordHash ||
            !(await verifyPassword(account.passwordHash, currentPassword))) {
            throw new AuthError(400, "INVALID_CURRENT_PASSWORD", "Current password is incorrect.");
        }
        await this.repository.changePassword({
            userId: session.userId,
            passwordHash: await hashPassword(newPassword),
            now: this.now(),
            exceptSessionId: session.id,
        });
    }
    updateProfile(userId, update) {
        return this.repository.updateProfile(userId, {
            ...update,
            ...(update.username
                ? { username: update.username.trim().toLowerCase() }
                : {}),
        });
    }
    getPreferences(userId) {
        return this.repository.getPreferences(userId);
    }
    updatePreferences(userId, update) {
        return this.repository.updatePreferences(userId, update);
    }
    async issueSession(userId) {
        const token = createOpaqueToken();
        const now = this.now();
        const expiresAt = new Date(now.getTime() + environment.SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);
        await this.repository.createSession({
            userId,
            tokenHash: hashToken(token),
            expiresAt,
            createdAt: now,
        });
        return { token, expiresAt };
    }
}
export { SESSION_COOKIE };
//# sourceMappingURL=service.js.map