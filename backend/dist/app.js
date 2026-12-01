import express from "express";
import { createServer } from "http";
import { pinoHttp } from "pino-http";
import { logger } from "./logger.js";
import { AuthError } from "./auth/errors.js";
import { createAuthRouter } from "./auth/router.js";
import roomRouter from "./rooms/router.js";
import { setupSocketHandlers } from "./rooms/socketHandler.js";
import { WebSocketServer } from "ws";
import { handleYjsConnection } from "./rooms/yjsServer.js";
export const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(pinoHttp({
    logger,
    serializers: {
        req: (request) => ({
            id: request.id,
            method: request.method,
            url: request.url,
        }),
    },
}));
app.get("/api/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
});
app.use("/api/auth", createAuthRouter());
app.use("/api", roomRouter);
app.use("/api", (_request, response) => {
    response.status(404).json({ error: "Not found" });
});
const errorHandler = (error, _request, response, _next) => {
    void _next;
    if (error instanceof AuthError) {
        response.status(error.status).json({
            error: { code: error.code, message: error.message },
        });
        return;
    }
    if (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2002") {
        response.status(409).json({
            error: {
                code: "ALREADY_EXISTS",
                message: "An account with those details already exists.",
            },
        });
        return;
    }
    if (typeof error === "object" &&
        error !== null &&
        "type" in error &&
        error.type === "entity.too.large") {
        response.status(413).json({
            error: {
                code: "REQUEST_TOO_LARGE",
                message: "Request body is too large.",
            },
        });
        return;
    }
    if (typeof error === "object" &&
        error !== null &&
        "type" in error &&
        error.type === "entity.parse.failed") {
        response.status(400).json({
            error: {
                code: "INVALID_JSON",
                message: "Request body must be valid JSON.",
            },
        });
        return;
    }
    if (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "P2025") {
        response.status(404).json({
            error: {
                code: "NOT_FOUND",
                message: "The requested account data was not found.",
            },
        });
        return;
    }
    logger.error({
        errorName: error instanceof Error ? error.name : "UnknownError",
    }, "API request failed");
    response.status(500).json({
        error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." },
    });
};
app.use(errorHandler);
export function createHttpServer() {
    const server = createServer(app);
    // Socket.IO for real-time chat & room presence
    setupSocketHandlers(server);
    // Dedicated WebSocket server for Yjs collaborative editing
    const yjsWss = new WebSocketServer({ noServer: true });
    yjsWss.on("connection", (ws, req) => {
        try {
            const url = new URL(req.url || "", "http://localhost");
            const pathParts = url.pathname.split("/").filter(Boolean);
            const roomId = (pathParts[1] || "general").toLowerCase();
            handleYjsConnection(ws, roomId);
        }
        catch (err) {
            console.error("Error in Yjs connection upgrade:", err);
            ws.close();
        }
    });
    server.on("upgrade", (request, socket, head) => {
        const url = new URL(request.url || "", "http://localhost");
        if (url.pathname.startsWith("/yws")) {
            yjsWss.handleUpgrade(request, socket, head, (ws) => {
                yjsWss.emit("connection", ws, request);
            });
        }
    });
    return server;
}
//# sourceMappingURL=app.js.map