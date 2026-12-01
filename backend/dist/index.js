import { createHttpServer } from "./app.js";
import { environment } from "./env.js";
import { logger } from "./logger.js";
const host = environment.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1";
const server = createHttpServer();
server.listen(environment.PORT, host, () => {
    logger.info({ host, port: environment.PORT }, "API server listening");
});
server.on("error", (error) => {
    logger.error({ code: error.code }, "API server failed to start");
    process.exitCode = 1;
});
//# sourceMappingURL=index.js.map