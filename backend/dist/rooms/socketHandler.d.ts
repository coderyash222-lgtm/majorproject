import { type Server as HttpServer } from "http";
import { SupportedLanguage, RoomState, ActivityEvent } from "./types.js";
export declare function recordActivity(roomId: string, actor: string, action: string): void;
export declare function getRecentActivity(): ActivityEvent[];
export declare function getOrCreateRoomState(roomId: string, defaultLanguage?: SupportedLanguage, title?: string, ownerName?: string): RoomState;
export declare function listActiveRooms(): {
    roomId: string;
    title: string;
    ownerName: string;
    language: SupportedLanguage;
    participantCount: number;
    createdAt: number;
    lastActiveAt: number;
}[];
export declare function setupSocketHandlers(httpServer: HttpServer): void;
