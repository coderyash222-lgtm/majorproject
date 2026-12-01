import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model PasswordCredential
 *
 */
export type PasswordCredential = Prisma.PasswordCredentialModel;
/**
 * Model UserSession
 *
 */
export type UserSession = Prisma.UserSessionModel;
/**
 * Model PasswordResetToken
 *
 */
export type PasswordResetToken = Prisma.PasswordResetTokenModel;
/**
 * Model UserPreference
 *
 */
export type UserPreference = Prisma.UserPreferenceModel;
/**
 * Model Room
 *
 */
export type Room = Prisma.RoomModel;
/**
 * Model RoomMembership
 *
 */
export type RoomMembership = Prisma.RoomMembershipModel;
/**
 * Model RoomInvitation
 *
 */
export type RoomInvitation = Prisma.RoomInvitationModel;
/**
 * Model RoomJoinCode
 *
 */
export type RoomJoinCode = Prisma.RoomJoinCodeModel;
/**
 * Model RoomDocument
 *
 */
export type RoomDocument = Prisma.RoomDocumentModel;
/**
 * Model RoomDocumentSnapshot
 *
 */
export type RoomDocumentSnapshot = Prisma.RoomDocumentSnapshotModel;
/**
 * Model RoomDocumentUpdate
 *
 */
export type RoomDocumentUpdate = Prisma.RoomDocumentUpdateModel;
/**
 * Model RoomActivity
 *
 */
export type RoomActivity = Prisma.RoomActivityModel;
/**
 * Model RoomMessage
 *
 */
export type RoomMessage = Prisma.RoomMessageModel;
/**
 * Model ProgrammingLanguage
 *
 */
export type ProgrammingLanguage = Prisma.ProgrammingLanguageModel;
/**
 * Model Challenge
 *
 */
export type Challenge = Prisma.ChallengeModel;
/**
 * Model ChallengeVersion
 *
 */
export type ChallengeVersion = Prisma.ChallengeVersionModel;
/**
 * Model TestCase
 *
 */
export type TestCase = Prisma.TestCaseModel;
/**
 * Model CodeSubmission
 *
 */
export type CodeSubmission = Prisma.CodeSubmissionModel;
/**
 * Model ExecutionAttempt
 *
 */
export type ExecutionAttempt = Prisma.ExecutionAttemptModel;
/**
 * Model ExecutionTestResult
 *
 */
export type ExecutionTestResult = Prisma.ExecutionTestResultModel;
/**
 * Model PredictionRound
 *
 */
export type PredictionRound = Prisma.PredictionRoundModel;
/**
 * Model PredictionParticipant
 *
 */
export type PredictionParticipant = Prisma.PredictionParticipantModel;
/**
 * Model Prediction
 *
 */
export type Prediction = Prisma.PredictionModel;
/**
 * Model ScoreAward
 *
 */
export type ScoreAward = Prisma.ScoreAwardModel;
