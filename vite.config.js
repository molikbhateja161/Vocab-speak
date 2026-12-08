import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import evaluateSessionHandler from "./api/evaluate-session.js";
import liveTranscriptionTokenHandler from "./api/live-transcription-token.js";
import groqTranscriptionHandler from "./api/transcribe-groq.js";

const isolationHeaders = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
};

function localApiRoutes(env) {
  return {
    name: "local-transcription-api",
    configureServer(server) {
      // Only the scoring handler receives server credentials. The `define`
      // block below exposes just the public URL and public Supabase key.
      const setServerEnv = (name, value) => {
        if (!process.env[name] && value) process.env[name] = value;
      };
      setServerEnv("SUPABASE_URL", env.SUPABASE_URL || env.VITE_SUPABASE_URL);
      setServerEnv("SUPABASE_PUBLISHABLE_KEY", env.SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY);
      setServerEnv("SUPABASE_ANON_KEY", env.SUPABASE_ANON_KEY);
      setServerEnv("SUPABASE_SERVICE_ROLE_KEY", env.SUPABASE_SERVICE_ROLE_KEY);
      setServerEnv("GEMINI_API_KEY", env.GEMINI_API_KEY);
      setServerEnv("GEMINI_MODEL", env.GEMINI_MODEL);

      // Vite serves the frontend but does not run Vercel Functions. Adapt the
      // API handlers locally so provider calls use the same localhost origin.
      const handlers = [
        ["/api/evaluate-session", evaluateSessionHandler, 100_000],
        ["/api/live-transcription-token", liveTranscriptionTokenHandler, 8_000],
        ["/api/transcribe-groq", groqTranscriptionHandler, 3_800_000],
      ];
      for (const [path, handler, maxBytes] of handlers) {
        server.middlewares.use(path, (req, res) => {
        res.status = (status) => { res.statusCode = status; return res; };
        res.json = (payload) => {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(payload));
          return res;
        };
        const declaredLength = Number(req.headers["content-length"]);
        if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
          return res.status(413).json({ error: "audio_too_large" });
        }
        let raw = "";
        req.on("data", (chunk) => {
          raw += chunk;
          if (raw.length > maxBytes) {
            res.status(413).json({ error: "audio_too_large" });
            req.destroy();
          }
        });
        req.on("end", async () => {
          if (res.writableEnded) return;
          try {
            req.body = JSON.parse(raw || "{}");
            await handler(req, res);
          } catch (error) {
            if (!res.writableEnded) {
              res.status(error instanceof SyntaxError ? 400 : 500)
                .json({ error: error instanceof SyntaxError ? "invalid_request" : "local_api_failed" });
            }
          }
        });
        });
      }

    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), localApiRoutes(env)],
    define: {
      // Vercel's Supabase integration uses unprefixed names. Expose only the
      // public URL and publishable/legacy anon key to this browser app.
      __SUPABASE_URL__: JSON.stringify(env.VITE_SUPABASE_URL || env.SUPABASE_URL || ""),
      __SUPABASE_PUBLISHABLE_KEY__: JSON.stringify(
        env.VITE_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || ""
      ),
    },
    server: {
      headers: isolationHeaders,
      port: 5173,
      open: true,
      allowedHosts: ['.ngrok-free.app'],
    },
    preview: { headers: isolationHeaders },
  };
});
