import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function canonicalizeLocalhost(): Plugin {
  return {
    name: "syncode-canonical-localhost",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const host = request.headers.host ?? "";
        const match = /^127\.0\.0\.1(?::(\d+))?$/.exec(host);
        if (!match) {
          next();
          return;
        }

        const requestUrl = new URL(request.url ?? "/", "http://localhost");
        const port = match[1] ? `:${match[1]}` : "";
        response.writeHead(308, {
          Location: `http://localhost${port}${requestUrl.pathname}${requestUrl.search}`,
        });
        response.end();
      });
    },
  };
}

export default defineConfig({
  plugins: [canonicalizeLocalhost(), react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "monaco-editor/esm/vs/editor/editor.api.js": fileURLToPath(
        new URL(
          "../node_modules/monaco-editor/esm/vs/editor/editor.api.js",
          import.meta.url,
        ),
      ),
    },
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:3001",
      "/socket.io": {
        target: "http://127.0.0.1:3001",
        ws: true,
      },
      "/yws": {
        target: "http://127.0.0.1:3001",
        ws: true,
      },
    },
  },
});
