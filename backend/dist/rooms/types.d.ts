export type SupportedLanguage = "javascript" | "python" | "cpp" | "java";
export interface Participant {
    id: string;
    username: string;
    color: string;
    joinedAt: number;
}
export interface ChatMessage {
    id: string;
    sender: string;
    senderId: string;
    color: string;
    text: string;
    timestamp: number;
    isSystem?: boolean;
}
export interface RoomState {
    roomId: string;
    title: string;
    ownerName: string;
    language: SupportedLanguage;
    participants: Participant[];
    chatHistory: ChatMessage[];
    createdAt: number;
    lastActiveAt: number;
}
export interface ActivityEvent {
    id: string;
    roomId: string;
    actor: string;
    action: string;
    timestamp: number;
}
export interface RunCodeRequest {
    sourceCode: string;
    language: SupportedLanguage;
    stdin?: string;
    customRunnerUrl?: string;
    customApiKey?: string;
}
export interface RunCodeResponse {
    success: boolean;
    stdout?: string | null;
    stderr?: string | null;
    compile_output?: string | null;
    message?: string | null;
    time?: string | null;
    memory?: number | null;
    status: {
        id: number;
        description: string;
    };
    error?: string;
    details?: string;
    runnerInfo?: {
        name: string;
        url: string;
        isCustomVm: boolean;
    };
}
export declare const SUPPORTED_LANGUAGES: SupportedLanguage[];
export declare const LANGUAGE_IDS: Record<SupportedLanguage, number>;
export declare const STARTER_CODE: Record<SupportedLanguage, string>;
