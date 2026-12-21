import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import evaluateSessionHandler from "./api/evaluate-session.js";
import liveTranscriptionTokenHandler from "./api/live-transcription-token.js";
import transcribeGroqHandler from "./api/transcribe-groq.js";

const isolationHeaders = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
};

function registerJsonRoute(server, path, handler, maxBodyBytes) {
  server.middlewares.use(path, (req, res) => {
    res.status = (status) => {
      res.statusCode = status;
      return res;
    };
    res.json = (payload) => {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(payload));
      return res;
    };

    const declaredLength = Number(req.headers["content-length"]);
    if (Number.isFinite(declaredLength) && declaredLength > maxBodyBytes) {
      return res.status(413).json({
        error: path === "/api/transcribe-groq" ? "audio_too_large" : "invalid_request",
      });
    }

    const chunks = [];
    let size = 0;
    let rejected = false;
    req.on("data", (chunk) => {
      if (rejected) return;
      size += chunk.length;
      if (size > maxBodyBytes) {
        rejected = true;
        chunks.length = 0;
        res.status(413).json({
          error: path === "/api/transcribe-groq" ? "audio_too_large" : "invalid_request",
        });
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", async () => {
      if (rejected || res.writableEnded) return;
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        req.body = raw ? JSON.parse(raw) : {};
        await handler(req, res);
      } catch (error) {
        if (!res.writableEnded) {
          res.status(error instanceof SyntaxError ? 400 : 500).json({
            error: error instanceof SyntaxError ? "invalid_request" : "local_api_failed",
          });
        }
      }
    });
  });
}

function localApiRoutes(env) {
  return {
    name: "local-vocab-speak-api",
    configureServer(server) {
      // Vite exposes VITE_* values to the browser but does not copy them into
      // process.env. The server handlers need the matching server-side values.
      const setServerEnv = (name, value) => {
        if (!process.env[name] && value) process.env[name] = value;
      };
      setServerEnv("SUPABASE_URL", env.SUPABASE_URL || env.VITE_SUPABASE_URL);
      setServerEnv(
        "SUPABASE_PUBLISHABLE_KEY",
        env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY
      );
      setServerEnv("SUPABASE_ANON_KEY", env.SUPABASE_ANON_KEY);
      setServerEnv("SUPABASE_SERVICE_ROLE_KEY", env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY);
      setServerEnv("GEMINI_API_KEY", env.GEMINI_API_KEY);
      setServerEnv("GEMINI_MODEL", env.GEMINI_MODEL);
      setServerEnv("GEMINI_LIVE_MODEL", env.GEMINI_LIVE_MODEL);
      setServerEnv("GROQ_API_KEY", env.GROQ_API_KEY);
      setServerEnv("GUEST_API", env.GUEST_API ?? env.GUEST_API_ENABLED ?? env.VITE_GUEST_API);
      setServerEnv("GUEST_API_ENABLED", env.GUEST_API_ENABLED ?? env.GUEST_API ?? env.VITE_GUEST_API);

      // Vercel Functions do not run inside Vite, so expose the same handlers
      // through local middleware during development.
      registerJsonRoute(server, "/api/evaluate-session", evaluateSessionHandler, 100_000);
      registerJsonRoute(server, "/api/live-transcription-token", liveTranscriptionTokenHandler, 8_000);
      registerJsonRoute(server, "/api/transcribe-groq", transcribeGroqHandler, 3_800_000);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), localApiRoutes(env)],
    resolve: {
      dedupe: ["react", "react-dom"],
      // Keep the drive-letter casing consistent between Vite's SSR runner and
      // Node's CommonJS cache on Windows, otherwise UI tests load React twice.
      preserveSymlinks: true,
    },
    define: {
      // Vercel's Supabase integration uses unprefixed names. Expose only the
      // public URL and publishable/legacy anon key to this browser app.
      __SUPABASE_URL__: JSON.stringify(env.VITE_SUPABASE_URL || env.SUPABASE_URL || ""),
      __SUPABASE_PUBLISHABLE_KEY__: JSON.stringify(
        env.VITE_SUPABASE_PUBLISHABLE_KEY ||
          env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
          env.SUPABASE_PUBLISHABLE_KEY ||
          env.SUPABASE_ANON_KEY ||
          ""
      ),
      __GUEST_API_ENABLED__: JSON.stringify(
        !["false", "0", "no", "off"].includes(
          String(env.GUEST_API ?? env.GUEST_API_ENABLED ?? env.VITE_GUEST_API ?? "true").trim().toLowerCase()
        )
      ),
    },
    server: {
      headers: isolationHeaders,
      port: 5173,
      open: true,
      allowedHosts: [".ngrok-free.app"],
    },
    preview: {
      headers: isolationHeaders,
    },
  };
});
