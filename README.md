# Vocab Speak

A React + Vite application for spontaneous English speaking practice:
choose a topic, speak with optional keyword hints, and review transcript,
vocabulary, and estimated voice metrics.

## Features

- Strict category/difficulty filters and browser-local custom topics.
- Selectable transcription: browser speech, local Whisper.cpp, post-session Gemini Transcribe 1,
  or post-session Groq Whisper Large V3.
- Optional mic calibration and local Web Audio level/pitch analysis.
- Contraction-aware word counts, WPM, definite/possible filler distinctions,
  vocabulary diversity, and approximate transcript heatmaps.
- Optional Supabase accounts and private session/metric/AI-feedback history.
- Guest and authenticated Gemini transcript feedback, duplicate-request caching,
  daily account/IP quotas, failure refunds, and optional two-model fallback.
- Named keyboard-accessible dialogs and reduced-motion styling.

## Run

Use a supported current Node release from `package.json` (Node 24.15+ recommended):

```sh
npm ci
npm run dev
```

For accounts and AI feedback, configure `.env.local` using `.env.example` and
apply `supabase/schema.sql`. The Vercel Supabase integration names are
supported directly: `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
`SUPABASE_ANON_KEY`, and server-only `SUPABASE_SECRET_KEY`. The development
server includes local scoring and transcription API routes. Basic practice
still works without those services.

**Upgrade requirement:** existing installations must reapply the SQL schema and
configure the server-only `SUPABASE_SECRET_KEY` (or legacy
`SUPABASE_SERVICE_ROLE_KEY`), `GEMINI_API_KEY`, and `GROQ_API_KEY`. Never put
provider or service-role secrets in a `VITE_` variable.

## Verify

```sh
npm test
npm run build
npm audit
```

For real local-Whisper browser inference (not mocks):

```sh
npx playwright install chromium
npm run test:whisper
```

This downloads the public whisper.cpp JFK sample and the quantized Whisper Base
English model,
then verifies WAV and MediaRecorder WebM transcription in Chromium. Set
`CHROMIUM_PATH` to use an existing Chromium installation.

Tests cover analysis, React lifecycle/keyboard behavior, provider handling, and
quota/RLS behavior in a temporary native PostgreSQL database. Database integration
tests require PostgreSQL server binaries on PATH and explicitly skip otherwise.
They never connect to your configured Supabase project.

## Privacy and limitations

Waveform analysis runs locally; the app does not upload those samples or save an
permanent audio recording. Browser speech may send audio to the browser vendor.
Whisper.cpp uses the quantized Whisper Base English model and transcribes locally.
When Whisper is selected, the model downloads and initializes in the background
before the session, then stays cached in this browser. Gemini Live streams
microphone audio to Google as you speak. Groq receives the recorded
session after you finish. Review the selected provider's data-use terms before
speaking sensitive content.

When you finish while signed in, your transcript and metrics are saved to
Supabase; guests can still receive Gemini feedback. The app's server-side
Gemini and Groq keys are the defaults; optional personal keys override them
for that page session and clear on reload. The Gemini live connection uses a
one-use, short-lived token; Groq audio is proxied through the app and not stored.

Voice/filler/word-timing metrics are estimates, not certification or pronunciation
scores. Audio metrics are withheld after significant sampling gaps. Recognition
support varies by browser; timer practice remains available without it.
Optional personal Gemini and Groq keys live only in page memory and clear on reload.

## Deploy

On Vercel, use the Vite preset, install `npm ci`, build `npm run build`, output
`dist`. Configure `SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` plus the server-only
`SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`),
`GEMINI_API_KEY`, and `GROQ_API_KEY`. Apply the full schema in Supabase and
configure Supabase Auth redirect URLs first. These provider keys are the
defaults for all users; personal keys in Settings override them for one page
session.
Static `npm run preview` does not run serverless API routes.

Local Whisper uses a threaded WASM build and **requires cross-origin isolation**:
serve `Cross-Origin-Opener-Policy: same-origin` and
`Cross-Origin-Embedder-Policy: require-corp` over HTTPS (localhost is allowed).
These headers are configured in `vercel.json` and Vite dev/preview. For other
hosts, configure both headers there too. Open the app directly rather than
inside a preview iframe; `window.crossOriginIsolated` must be `true`.
The WASM runtime/model is reused between sessions to avoid repeated large heaps.

See [PROJECT_GUIDE.md](PROJECT_GUIDE.md) for configuration, migration, data flows,
quota behavior, test coverage, and remaining launch checks.
