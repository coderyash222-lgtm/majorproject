export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
    readonly DELETED: "DELETED";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const ThemePreference: {
    readonly LIGHT: "LIGHT";
    readonly DARK: "DARK";
    readonly SYSTEM: "SYSTEM";
};
export type ThemePreference = (typeof ThemePreference)[keyof typeof ThemePreference];
export declare const MembershipRole: {
    readonly OWNER: "OWNER";
    readonly EDITOR: "EDITOR";
    readonly MEMBER: "MEMBER";
    readonly VIEWER: "VIEWER";
};
export type MembershipRole = (typeof MembershipRole)[keyof typeof MembershipRole];
export declare const MembershipStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly LEFT: "LEFT";
    readonly REMOVED: "REMOVED";
};
export type MembershipStatus = (typeof MembershipStatus)[keyof typeof MembershipStatus];
export declare const RoomVisibility: {
    readonly PRIVATE: "PRIVATE";
    readonly LINK: "LINK";
};
export type RoomVisibility = (typeof RoomVisibility)[keyof typeof RoomVisibility];
export declare const InvitationStatus: {
    readonly PENDING: "PENDING";
    readonly ACCEPTED: "ACCEPTED";
    readonly REVOKED: "REVOKED";
    readonly EXPIRED: "EXPIRED";
};
export type InvitationStatus = (typeof InvitationStatus)[keyof typeof InvitationStatus];
export declare const DocumentSnapshotKind: {
    readonly CHECKPOINT: "CHECKPOINT";
    readonly RESTORE: "RESTORE";
};
export type DocumentSnapshotKind = (typeof DocumentSnapshotKind)[keyof typeof DocumentSnapshotKind];
export declare const RoomActivityType: {
    readonly ROOM_CREATED: "ROOM_CREATED";
    readonly ROOM_ARCHIVED: "ROOM_ARCHIVED";
    readonly MEMBER_JOINED: "MEMBER_JOINED";
    readonly MEMBER_LEFT: "MEMBER_LEFT";
    readonly MEMBER_REMOVED: "MEMBER_REMOVED";
    readonly MEMBER_ROLE_CHANGED: "MEMBER_ROLE_CHANGED";
    readonly INVITATION_CREATED: "INVITATION_CREATED";
    readonly JOIN_CODE_ROTATED: "JOIN_CODE_ROTATED";
    readonly DOCUMENT_SNAPSHOT_CREATED: "DOCUMENT_SNAPSHOT_CREATED";
    readonly CHALLENGE_CREATED: "CHALLENGE_CREATED";
    readonly SUBMISSION_CREATED: "SUBMISSION_CREATED";
    readonly PREDICTION_ROUND_SCORED: "PREDICTION_ROUND_SCORED";
};
export type RoomActivityType = (typeof RoomActivityType)[keyof typeof RoomActivityType];
export declare const ExecutionStatus: {
    readonly QUEUED: "QUEUED";
    readonly RUNNING: "RUNNING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly TIMED_OUT: "TIMED_OUT";
    readonly CANCELLED: "CANCELLED";
};
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus];
export declare const TestOutcome: {
    readonly PASS: "PASS";
    readonly FAIL: "FAIL";
    readonly ERROR: "ERROR";
    readonly SKIPPED: "SKIPPED";
};
export type TestOutcome = (typeof TestOutcome)[keyof typeof TestOutcome];
export declare const PredictionRoundStatus: {
    readonly OPEN: "OPEN";
    readonly LOCKED: "LOCKED";
    readonly SCORED: "SCORED";
    readonly VOID: "VOID";
};
export type PredictionRoundStatus = (typeof PredictionRoundStatus)[keyof typeof PredictionRoundStatus];
export declare const PredictionOutcome: {
    readonly PASS: "PASS";
    readonly FAIL: "FAIL";
};
export type PredictionOutcome = (typeof PredictionOutcome)[keyof typeof PredictionOutcome];
