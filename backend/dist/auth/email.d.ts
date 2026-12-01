export interface PasswordResetEmail {
    to: string;
    resetUrl: string;
    expiresInMinutes: number;
}
export interface PasswordResetEmailSender {
    send(message: PasswordResetEmail): Promise<void>;
}
export declare function createPasswordResetEmailSender(): PasswordResetEmailSender;
