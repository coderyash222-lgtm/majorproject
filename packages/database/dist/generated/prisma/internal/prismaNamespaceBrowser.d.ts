import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly PasswordCredential: "PasswordCredential";
    readonly UserSession: "UserSession";
    readonly PasswordResetToken: "PasswordResetToken";
    readonly UserPreference: "UserPreference";
    readonly Room: "Room";
    readonly RoomMembership: "RoomMembership";
    readonly RoomInvitation: "RoomInvitation";
    readonly RoomJoinCode: "RoomJoinCode";
    readonly RoomDocument: "RoomDocument";
    readonly RoomDocumentSnapshot: "RoomDocumentSnapshot";
    readonly RoomDocumentUpdate: "RoomDocumentUpdate";
    readonly RoomActivity: "RoomActivity";
    readonly RoomMessage: "RoomMessage";
    readonly ProgrammingLanguage: "ProgrammingLanguage";
    readonly Challenge: "Challenge";
    readonly ChallengeVersion: "ChallengeVersion";
    readonly TestCase: "TestCase";
    readonly CodeSubmission: "CodeSubmission";
    readonly ExecutionAttempt: "ExecutionAttempt";
    readonly ExecutionTestResult: "ExecutionTestResult";
    readonly PredictionRound: "PredictionRound";
    readonly PredictionParticipant: "PredictionParticipant";
    readonly Prediction: "Prediction";
    readonly ScoreAward: "ScoreAward";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly username: "username";
    readonly displayName: "displayName";
    readonly avatarUrl: "avatarUrl";
    readonly bio: "bio";
    readonly status: "status";
    readonly deletedAt: "deletedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const PasswordCredentialScalarFieldEnum: {
    readonly userId: "userId";
    readonly passwordHash: "passwordHash";
    readonly passwordUpdatedAt: "passwordUpdatedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PasswordCredentialScalarFieldEnum = (typeof PasswordCredentialScalarFieldEnum)[keyof typeof PasswordCredentialScalarFieldEnum];
export declare const UserSessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly revokedAt: "revokedAt";
    readonly lastSeenAt: "lastSeenAt";
    readonly createdAt: "createdAt";
};
export type UserSessionScalarFieldEnum = (typeof UserSessionScalarFieldEnum)[keyof typeof UserSessionScalarFieldEnum];
export declare const PasswordResetTokenScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly consumedAt: "consumedAt";
    readonly createdAt: "createdAt";
};
export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum];
export declare const UserPreferenceScalarFieldEnum: {
    readonly userId: "userId";
    readonly theme: "theme";
    readonly editorFontSize: "editorFontSize";
    readonly editorTabSize: "editorTabSize";
    readonly editorLineNumbers: "editorLineNumbers";
    readonly notifyRoomInvitations: "notifyRoomInvitations";
    readonly notifyChallengeUpdates: "notifyChallengeUpdates";
    readonly notifyProductUpdates: "notifyProductUpdates";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserPreferenceScalarFieldEnum = (typeof UserPreferenceScalarFieldEnum)[keyof typeof UserPreferenceScalarFieldEnum];
export declare const RoomScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly visibility: "visibility";
    readonly createdById: "createdById";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly archivedAt: "archivedAt";
};
export type RoomScalarFieldEnum = (typeof RoomScalarFieldEnum)[keyof typeof RoomScalarFieldEnum];
export declare const RoomMembershipScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly userId: "userId";
    readonly role: "role";
    readonly status: "status";
    readonly invitationId: "invitationId";
    readonly joinCodeId: "joinCodeId";
    readonly joinedAt: "joinedAt";
    readonly endedAt: "endedAt";
};
export type RoomMembershipScalarFieldEnum = (typeof RoomMembershipScalarFieldEnum)[keyof typeof RoomMembershipScalarFieldEnum];
export declare const RoomInvitationScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly invitedById: "invitedById";
    readonly invitedUserId: "invitedUserId";
    readonly invitedEmail: "invitedEmail";
    readonly tokenHash: "tokenHash";
    readonly status: "status";
    readonly expiresAt: "expiresAt";
    readonly acceptedAt: "acceptedAt";
    readonly revokedAt: "revokedAt";
    readonly createdAt: "createdAt";
};
export type RoomInvitationScalarFieldEnum = (typeof RoomInvitationScalarFieldEnum)[keyof typeof RoomInvitationScalarFieldEnum];
export declare const RoomJoinCodeScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly createdById: "createdById";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly revokedAt: "revokedAt";
    readonly createdAt: "createdAt";
};
export type RoomJoinCodeScalarFieldEnum = (typeof RoomJoinCodeScalarFieldEnum)[keyof typeof RoomJoinCodeScalarFieldEnum];
export declare const RoomDocumentScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly documentKey: "documentKey";
    readonly title: "title";
    readonly languageId: "languageId";
    readonly lastUpdateSequence: "lastUpdateSequence";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type RoomDocumentScalarFieldEnum = (typeof RoomDocumentScalarFieldEnum)[keyof typeof RoomDocumentScalarFieldEnum];
export declare const RoomDocumentSnapshotScalarFieldEnum: {
    readonly id: "id";
    readonly documentId: "documentId";
    readonly snapshotSequence: "snapshotSequence";
    readonly updateSequence: "updateSequence";
    readonly kind: "kind";
    readonly snapshotData: "snapshotData";
    readonly stateVector: "stateVector";
    readonly checksum: "checksum";
    readonly createdByUserId: "createdByUserId";
    readonly createdAt: "createdAt";
};
export type RoomDocumentSnapshotScalarFieldEnum = (typeof RoomDocumentSnapshotScalarFieldEnum)[keyof typeof RoomDocumentSnapshotScalarFieldEnum];
export declare const RoomDocumentUpdateScalarFieldEnum: {
    readonly id: "id";
    readonly documentId: "documentId";
    readonly sequence: "sequence";
    readonly updateData: "updateData";
    readonly checksum: "checksum";
    readonly createdByUserId: "createdByUserId";
    readonly createdAt: "createdAt";
};
export type RoomDocumentUpdateScalarFieldEnum = (typeof RoomDocumentUpdateScalarFieldEnum)[keyof typeof RoomDocumentUpdateScalarFieldEnum];
export declare const RoomActivityScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly actorUserId: "actorUserId";
    readonly targetUserId: "targetUserId";
    readonly type: "type";
    readonly details: "details";
    readonly createdAt: "createdAt";
};
export type RoomActivityScalarFieldEnum = (typeof RoomActivityScalarFieldEnum)[keyof typeof RoomActivityScalarFieldEnum];
export declare const RoomMessageScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly authorUserId: "authorUserId";
    readonly body: "body";
    readonly editedAt: "editedAt";
    readonly deletedAt: "deletedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type RoomMessageScalarFieldEnum = (typeof RoomMessageScalarFieldEnum)[keyof typeof RoomMessageScalarFieldEnum];
export declare const ProgrammingLanguageScalarFieldEnum: {
    readonly id: "id";
    readonly key: "key";
    readonly displayName: "displayName";
    readonly runtimeIdentifier: "runtimeIdentifier";
    readonly isEnabled: "isEnabled";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProgrammingLanguageScalarFieldEnum = (typeof ProgrammingLanguageScalarFieldEnum)[keyof typeof ProgrammingLanguageScalarFieldEnum];
export declare const ChallengeScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly createdById: "createdById";
    readonly currentPublishedVersionId: "currentPublishedVersionId";
    readonly title: "title";
    readonly archivedAt: "archivedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ChallengeScalarFieldEnum = (typeof ChallengeScalarFieldEnum)[keyof typeof ChallengeScalarFieldEnum];
export declare const ChallengeVersionScalarFieldEnum: {
    readonly id: "id";
    readonly challengeId: "challengeId";
    readonly roomId: "roomId";
    readonly version: "version";
    readonly statement: "statement";
    readonly starterCode: "starterCode";
    readonly createdById: "createdById";
    readonly publishedAt: "publishedAt";
    readonly createdAt: "createdAt";
};
export type ChallengeVersionScalarFieldEnum = (typeof ChallengeVersionScalarFieldEnum)[keyof typeof ChallengeVersionScalarFieldEnum];
export declare const TestCaseScalarFieldEnum: {
    readonly id: "id";
    readonly challengeVersionId: "challengeVersionId";
    readonly position: "position";
    readonly input: "input";
    readonly expectedOutput: "expectedOutput";
    readonly isHidden: "isHidden";
    readonly createdAt: "createdAt";
};
export type TestCaseScalarFieldEnum = (typeof TestCaseScalarFieldEnum)[keyof typeof TestCaseScalarFieldEnum];
export declare const CodeSubmissionScalarFieldEnum: {
    readonly id: "id";
    readonly roomId: "roomId";
    readonly authorUserId: "authorUserId";
    readonly challengeVersionId: "challengeVersionId";
    readonly documentId: "documentId";
    readonly languageId: "languageId";
    readonly sourceCode: "sourceCode";
    readonly sourceHash: "sourceHash";
    readonly createdAt: "createdAt";
};
export type CodeSubmissionScalarFieldEnum = (typeof CodeSubmissionScalarFieldEnum)[keyof typeof CodeSubmissionScalarFieldEnum];
export declare const ExecutionAttemptScalarFieldEnum: {
    readonly id: "id";
    readonly submissionId: "submissionId";
    readonly challengeVersionId: "challengeVersionId";
    readonly attemptNumber: "attemptNumber";
    readonly providerJobId: "providerJobId";
    readonly status: "status";
    readonly stdout: "stdout";
    readonly stderr: "stderr";
    readonly compileOutput: "compileOutput";
    readonly exitCode: "exitCode";
    readonly runTimeMs: "runTimeMs";
    readonly memoryKb: "memoryKb";
    readonly createdAt: "createdAt";
    readonly startedAt: "startedAt";
    readonly finishedAt: "finishedAt";
};
export type ExecutionAttemptScalarFieldEnum = (typeof ExecutionAttemptScalarFieldEnum)[keyof typeof ExecutionAttemptScalarFieldEnum];
export declare const ExecutionTestResultScalarFieldEnum: {
    readonly id: "id";
    readonly executionAttemptId: "executionAttemptId";
    readonly testCaseId: "testCaseId";
    readonly challengeVersionId: "challengeVersionId";
    readonly outcome: "outcome";
    readonly actualOutput: "actualOutput";
    readonly errorMessage: "errorMessage";
    readonly createdAt: "createdAt";
};
export type ExecutionTestResultScalarFieldEnum = (typeof ExecutionTestResultScalarFieldEnum)[keyof typeof ExecutionTestResultScalarFieldEnum];
export declare const PredictionRoundScalarFieldEnum: {
    readonly id: "id";
    readonly submissionId: "submissionId";
    readonly roomId: "roomId";
    readonly challengeVersionId: "challengeVersionId";
    readonly status: "status";
    readonly openedAt: "openedAt";
    readonly lockedAt: "lockedAt";
    readonly scoredAt: "scoredAt";
    readonly voidedAt: "voidedAt";
};
export type PredictionRoundScalarFieldEnum = (typeof PredictionRoundScalarFieldEnum)[keyof typeof PredictionRoundScalarFieldEnum];
export declare const PredictionParticipantScalarFieldEnum: {
    readonly id: "id";
    readonly predictionRoundId: "predictionRoundId";
    readonly userId: "userId";
    readonly roomId: "roomId";
    readonly roomMembershipId: "roomMembershipId";
    readonly submittedAt: "submittedAt";
    readonly createdAt: "createdAt";
};
export type PredictionParticipantScalarFieldEnum = (typeof PredictionParticipantScalarFieldEnum)[keyof typeof PredictionParticipantScalarFieldEnum];
export declare const PredictionScalarFieldEnum: {
    readonly id: "id";
    readonly predictionRoundId: "predictionRoundId";
    readonly participantId: "participantId";
    readonly userId: "userId";
    readonly testCaseId: "testCaseId";
    readonly challengeVersionId: "challengeVersionId";
    readonly predictedOutcome: "predictedOutcome";
    readonly createdAt: "createdAt";
};
export type PredictionScalarFieldEnum = (typeof PredictionScalarFieldEnum)[keyof typeof PredictionScalarFieldEnum];
export declare const ScoreAwardScalarFieldEnum: {
    readonly id: "id";
    readonly predictionRoundId: "predictionRoundId";
    readonly participantId: "participantId";
    readonly userId: "userId";
    readonly submissionId: "submissionId";
    readonly executionAttemptId: "executionAttemptId";
    readonly points: "points";
    readonly correctPredictionCount: "correctPredictionCount";
    readonly evaluatedPredictionCount: "evaluatedPredictionCount";
    readonly scoringRuleVersion: "scoringRuleVersion";
    readonly createdAt: "createdAt";
};
export type ScoreAwardScalarFieldEnum = (typeof ScoreAwardScalarFieldEnum)[keyof typeof ScoreAwardScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
