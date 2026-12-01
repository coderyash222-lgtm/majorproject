import { WebSocket } from "ws";
import * as Y from "yjs";
import * as awarenessProtocol from "y-protocols/awareness";
import { SupportedLanguage } from "./types.js";
interface RoomDoc {
    doc: Y.Doc;
    awareness: awarenessProtocol.Awareness;
    conns: Set<WebSocket>;
}
export declare function getOrCreateRoomDoc(roomId: string, defaultLanguage?: SupportedLanguage): RoomDoc;
export declare function getRoomDoc(roomId: string): RoomDoc | undefined;
export declare function handleYjsConnection(ws: WebSocket, roomId: string): void;
export {};
