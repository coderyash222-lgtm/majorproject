import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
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
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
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
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://pris.ly/d/raw-queries).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://pris.ly/d/raw-queries).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.user`: Exposes CRUD operations for the **User** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more Users
  * const users = await prisma.user.findMany()
  * ```
  */
    get user(): Prisma.UserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.passwordCredential`: Exposes CRUD operations for the **PasswordCredential** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PasswordCredentials
      * const passwordCredentials = await prisma.passwordCredential.findMany()
      * ```
      */
    get passwordCredential(): Prisma.PasswordCredentialDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.userSession`: Exposes CRUD operations for the **UserSession** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more UserSessions
      * const userSessions = await prisma.userSession.findMany()
      * ```
      */
    get userSession(): Prisma.UserSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.passwordResetToken`: Exposes CRUD operations for the **PasswordResetToken** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PasswordResetTokens
      * const passwordResetTokens = await prisma.passwordResetToken.findMany()
      * ```
      */
    get passwordResetToken(): Prisma.PasswordResetTokenDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.userPreference`: Exposes CRUD operations for the **UserPreference** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more UserPreferences
      * const userPreferences = await prisma.userPreference.findMany()
      * ```
      */
    get userPreference(): Prisma.UserPreferenceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.room`: Exposes CRUD operations for the **Room** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Rooms
      * const rooms = await prisma.room.findMany()
      * ```
      */
    get room(): Prisma.RoomDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomMembership`: Exposes CRUD operations for the **RoomMembership** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomMemberships
      * const roomMemberships = await prisma.roomMembership.findMany()
      * ```
      */
    get roomMembership(): Prisma.RoomMembershipDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomInvitation`: Exposes CRUD operations for the **RoomInvitation** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomInvitations
      * const roomInvitations = await prisma.roomInvitation.findMany()
      * ```
      */
    get roomInvitation(): Prisma.RoomInvitationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomJoinCode`: Exposes CRUD operations for the **RoomJoinCode** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomJoinCodes
      * const roomJoinCodes = await prisma.roomJoinCode.findMany()
      * ```
      */
    get roomJoinCode(): Prisma.RoomJoinCodeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomDocument`: Exposes CRUD operations for the **RoomDocument** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomDocuments
      * const roomDocuments = await prisma.roomDocument.findMany()
      * ```
      */
    get roomDocument(): Prisma.RoomDocumentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomDocumentSnapshot`: Exposes CRUD operations for the **RoomDocumentSnapshot** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomDocumentSnapshots
      * const roomDocumentSnapshots = await prisma.roomDocumentSnapshot.findMany()
      * ```
      */
    get roomDocumentSnapshot(): Prisma.RoomDocumentSnapshotDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomDocumentUpdate`: Exposes CRUD operations for the **RoomDocumentUpdate** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomDocumentUpdates
      * const roomDocumentUpdates = await prisma.roomDocumentUpdate.findMany()
      * ```
      */
    get roomDocumentUpdate(): Prisma.RoomDocumentUpdateDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomActivity`: Exposes CRUD operations for the **RoomActivity** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomActivities
      * const roomActivities = await prisma.roomActivity.findMany()
      * ```
      */
    get roomActivity(): Prisma.RoomActivityDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.roomMessage`: Exposes CRUD operations for the **RoomMessage** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more RoomMessages
      * const roomMessages = await prisma.roomMessage.findMany()
      * ```
      */
    get roomMessage(): Prisma.RoomMessageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.programmingLanguage`: Exposes CRUD operations for the **ProgrammingLanguage** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ProgrammingLanguages
      * const programmingLanguages = await prisma.programmingLanguage.findMany()
      * ```
      */
    get programmingLanguage(): Prisma.ProgrammingLanguageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.challenge`: Exposes CRUD operations for the **Challenge** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Challenges
      * const challenges = await prisma.challenge.findMany()
      * ```
      */
    get challenge(): Prisma.ChallengeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.challengeVersion`: Exposes CRUD operations for the **ChallengeVersion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ChallengeVersions
      * const challengeVersions = await prisma.challengeVersion.findMany()
      * ```
      */
    get challengeVersion(): Prisma.ChallengeVersionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.testCase`: Exposes CRUD operations for the **TestCase** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more TestCases
      * const testCases = await prisma.testCase.findMany()
      * ```
      */
    get testCase(): Prisma.TestCaseDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.codeSubmission`: Exposes CRUD operations for the **CodeSubmission** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more CodeSubmissions
      * const codeSubmissions = await prisma.codeSubmission.findMany()
      * ```
      */
    get codeSubmission(): Prisma.CodeSubmissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.executionAttempt`: Exposes CRUD operations for the **ExecutionAttempt** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ExecutionAttempts
      * const executionAttempts = await prisma.executionAttempt.findMany()
      * ```
      */
    get executionAttempt(): Prisma.ExecutionAttemptDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.executionTestResult`: Exposes CRUD operations for the **ExecutionTestResult** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ExecutionTestResults
      * const executionTestResults = await prisma.executionTestResult.findMany()
      * ```
      */
    get executionTestResult(): Prisma.ExecutionTestResultDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.predictionRound`: Exposes CRUD operations for the **PredictionRound** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PredictionRounds
      * const predictionRounds = await prisma.predictionRound.findMany()
      * ```
      */
    get predictionRound(): Prisma.PredictionRoundDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.predictionParticipant`: Exposes CRUD operations for the **PredictionParticipant** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more PredictionParticipants
      * const predictionParticipants = await prisma.predictionParticipant.findMany()
      * ```
      */
    get predictionParticipant(): Prisma.PredictionParticipantDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.prediction`: Exposes CRUD operations for the **Prediction** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Predictions
      * const predictions = await prisma.prediction.findMany()
      * ```
      */
    get prediction(): Prisma.PredictionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.scoreAward`: Exposes CRUD operations for the **ScoreAward** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more ScoreAwards
      * const scoreAwards = await prisma.scoreAward.findMany()
      * ```
      */
    get scoreAward(): Prisma.ScoreAwardDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
