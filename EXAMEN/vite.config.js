import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { buildTutorInput, callAiProvider, getProviderStatus } from "./server/aiProvider.js";

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

function apiPlugin() {
  return {
    name: "licenta-coach-api",
    configureServer(server) {
      server.middlewares.use("/api/ai-status", async (req, res) => {
        if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
        return sendJson(res, 200, getProviderStatus());
      });

      server.middlewares.use("/api/ai-chat", async (req, res) => {
        if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
        try {
          const body = await readJsonBody(req);
          const result = await callAiProvider({
            effort: "low",
            temperature: 0.2,
            numPredict: 700,
            input: buildTutorInput(body),
          });
          return sendJson(res, 200, result);
        } catch (error) {
          return sendJson(res, error.status || 500, { error: error.message || "AI request failed" });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));

  return {
    plugins: [react(), apiPlugin()],
  };
});
