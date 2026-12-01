import { z } from "zod";
export declare const registerSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    username: z.ZodOptional<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>;
    displayName: z.ZodString;
    password: z.ZodString;
}, z.core.$strict>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
    password: z.ZodString;
}, z.core.$strict>;
export declare const forgotPasswordSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
}, z.core.$strict>;
export declare const resetPasswordSchema: z.ZodObject<{
    token: z.ZodString;
    password: z.ZodString;
}, z.core.$strict>;
export declare const changePasswordSchema: z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
}, z.core.$strict>;
export declare const profileUpdateSchema: z.ZodPipe<z.ZodObject<{
    displayName: z.ZodOptional<z.ZodString>;
    username: z.ZodOptional<z.ZodNullable<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>>>;
    bio: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    avatarUrl: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodURL, z.ZodLiteral<"">]>>>;
}, z.core.$strict>, z.ZodTransform<{
    avatarUrl: string | null | undefined;
    displayName?: string | undefined;
    username?: string | null | undefined;
    bio?: string | null | undefined;
}, {
    displayName?: string | undefined;
    username?: string | null | undefined;
    bio?: string | null | undefined;
    avatarUrl?: string | null | undefined;
}>>;
export declare const preferencesUpdateSchema: z.ZodObject<{
    theme: z.ZodOptional<z.ZodEnum<{
        LIGHT: "LIGHT";
        DARK: "DARK";
        SYSTEM: "SYSTEM";
    }>>;
    editorFontSize: z.ZodOptional<z.ZodNumber>;
    editorTabSize: z.ZodOptional<z.ZodNumber>;
    editorLineNumbers: z.ZodOptional<z.ZodBoolean>;
    notifyRoomInvitations: z.ZodOptional<z.ZodBoolean>;
    notifyChallengeUpdates: z.ZodOptional<z.ZodBoolean>;
    notifyProductUpdates: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
export type PreferencesUpdateInput = z.infer<typeof preferencesUpdateSchema>;
