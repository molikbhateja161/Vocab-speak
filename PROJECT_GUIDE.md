# Vocab Speak — implementation and operations guide

## Architecture

Vocab Speak is a React + Vite speaking-practice application with plain CSS.
`App.jsx` coordinates topic selection, practice, and results. Built-in topics
live in `src/data/topics.js`. Custom topics stay in browser-local storage.

During practice, the selected transcription provider is independent from local
Web Audio analysis:

- Browser Web Speech API produces live text when selected.
- Whisper.cpp WASM runs locally after the session; its quantized English model
  is downloaded on first use and cached by the browser.
- Gemini `gemini-3.5-transcribe-live` streams live captions using a one-use
  ephemeral token created with the app's server key or the user's page-memory
  override.
- Groq `whisper-large-v3-turbo` transcribes a bounded audio upload after finish.
- Web Audio samples microphone levels and estimates pitch locally for analysis.

Supabase provides optional email/password accounts and private history. Practice
and AI feedback work without sign-in; private history requires an account.

## Local setup

Use a current supported Node.js release matching `package.json` (Node 24.15+
or a compatible listed release). Run:

```sh
npm ci
npm run dev
```

For accounts and coaching, copy `.env.example` to `.env.local` and configure:

| Variable | Purpose |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public browser publishable key from the Vercel integration |
| `SUPABASE_ANON_KEY` | Public browser legacy anon key (fallback) |
| `SUPABASE_PUBLISHABLE_KEY` | Server auth verification (optional alias) |
| `SUPABASE_SECRET_KEY` | **Server-only** reservation/cache/refund RPC access |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** legacy alias for `SUPABASE_SECRET_KEY` |
| `GEMINI_API_KEY` | **Server-only** default Gemini key for feedback and live transcription |
| `GROQ_API_KEY` | **Server-only** default Groq key for transcription |
| `GEMINI_MODEL` | Optional one or two comma-separated model IDs |

The app also accepts the older `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` names for local setups. Never prefix a
service-role/provider secret with `VITE_`. Never put it in the source
repository. The build exposes only the public Supabase URL/key.

The Vite development server includes middleware for `/api/evaluate-session`,
`/api/live-transcription-token`, and `/api/transcribe-groq`, so `npm run dev`
supports local scoring and all hosted transcription providers. `npm run preview`
serves static output, not API functions. `vercel dev` is another option for
deployment-like testing. Environment values are resolved before each request,
not when the handler module is first imported.

## Database setup and upgrade

Run the complete `supabase/schema.sql` in Supabase SQL Editor. It is transactional,
supports repeated execution, preserves existing session rows, and adds:

- `metrics`, `metrics_version`, and `ai_evaluation` to practice history.
- Per-account daily usage and request reservations.
- Server-only reservation and settlement functions.

**Existing installations must apply this schema and configure
`SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`) before deploying the new
scoring endpoint.**
Account/history reads and writes also require the new history columns.

History RLS allows authenticated users to read, insert, and delete their own
sessions. Only `ai_evaluation` can be updated by the browser. New evaluations
are displayed with model/rubric identifiers; neither client-saved metrics nor
feedback records are tamper-proof certificates.

The scoring endpoint verifies the user's bearer token with the public client.
It uses a separate service-role client for quota operations. Those RPCs are not
executable by authenticated browser clients, preventing self-refund abuse.

## Session lifecycle

- Microphone permission is requested before the practice clock starts.
- If waveform capture is unavailable, timer practice and supported browser
  transcription remain available, with an explicit notice.
- Whisper.cpp and Groq retain a temporary browser recording until finish;
  Whisper transcribes it locally, while Groq receives it after finish.
- Gemini Live captions are incremental. Its API key is exchanged for a
  short-lived, single-use token; raw microphone audio streams directly to Google.
- Recognition errors/endings show an actionable retry message. Retry preserves
  finalized text and commits any remaining interim text before reconnecting.
- Finalized recognition result indexes are deduplicated.
- Interim-to-final differences recover conservative disfluency counts.
- Finish waits for recognition's final result/end event, with a 1.5-second
  timeout. The returned ref-backed snapshot does not depend on React rendering.
- Finish is guarded against duplicate submission. Audio sampling stops on the
  user's finish action, rather than continuing while recognition finalizes.
- Pending microphone acquisition and mic-check work are cancelled on exit.
  Streams arriving after cancellation are stopped immediately.

Topic filters are strict. A singleton pool may repeat the same topic; an empty
pool shows an empty state rather than silently selecting another difficulty.
Timer targets and AI expectations use the actual topic's difficulty.

## Metrics and their limitations

The pure modules in `src/lib/` compute:

- Speech: shared contraction-aware tokenization, WPM, definite disfluencies,
  possible contextual fillers, and whole-word keyword use.
- Vocabulary: token diversity, content-word repetition, and approximate keyword
  arrival timing. Fewer than 30 words is not enough for a diversity classification.
- Audio: level-based voice detection, pauses bounded by speech, relative dBFS
  volume, and pitch variety.
- Transcript alignment: approximate word positions/loudness inferred from
  segment arrival times and detected voice regions, not true word timestamps.

Pitch uses a YIN-style detector across approximately 50–500 Hz. Synthetic
boundary tests are not evidence of clinical or universal real-world accuracy.
Microphone, distance, preprocessing, noise, and recognition errors affect all
results. Contextual expressions such as “kind of” are not definite fillers.
Untranscribed waveform regions may be fillers, missed words, or noise.

Sampling currently uses requestAnimationFrame. Audio statistics are withheld
when a gap exceeds 0.5 seconds, rather than assuming the missing interval was
speech. Background tab use can therefore leave audio metrics unavailable.

A streak day requires at least 30 seconds and either 20 transcript words or
15 estimated voiced seconds. Stale streaks are hidden.

## AI feedback, quotas, and retries

Each completed session gets a UUID request ID. The server fingerprints its
trimmed topic, prompt, difficulty, and transcript.

- A completed duplicate returns cached feedback without another provider call.
- An in-flight duplicate returns HTTP 409.
- Reusing an ID with different content returns HTTP 409.
- Each account has five successful-or-in-flight evaluations per UTC day.
- A failed provider evaluation releases its allowance.
- An abandoned in-flight reservation can be reclaimed after a two-minute lease.
- With two configured models, the starting model rotates; the alternate can be
  tried after a provider failure. Both attempts share one allowance.
- Each provider attempt is bounded to nine seconds. Authentication/key failures
  do not trigger a second attempt.

The rubric measures relevance, organization, development, and vocabulary/grammar
from text. It cannot evaluate pronunciation, accent, confidence, or intelligence.
Off-topic scores are capped at 35 by server validation.
Successful responses include model and rubric versions. These are saved to
history separately after the transcript/metric insert succeeds. Errors remain
visible; the user can retry evaluation using the same request ID.

Signed-in coaching is limited to five requests per account per day. Guest
coaching is limited to five per client-IP hash per day; default-key Gemini Live
and Groq transcription have separate daily limits. The database stores only a
keyed IP hash, not the raw address. This is cost control, not a global spending
guarantee. Configure provider billing alerts/limits and monitor abuse.

## Privacy and storage

- Local waveform analysis does not upload its samples or create an audio file.
- Browser speech recognition may send microphone audio to the browser vendor's
  recognition service. Availability and data handling depend on the browser.
- Whisper.cpp processes the recording locally after downloading its model.
- Gemini Live streams microphone audio to Google. The server uses a one-use,
  short-lived token created with the app's Gemini key or a page-memory override.
- Groq audio is sent through `/api/transcribe-groq`; the function uses the
  app's server key or a page-memory override and does not persist the audio.
- Finishing requests Gemini text feedback for guests and signed-in users. Only
  signed-in users save topic, transcript, duration, and versioned metrics to Supabase.
- The transcript and topic/prompt go through the app's backend to Gemini. Avoid
  sensitive content and review the provider's applicable data-use terms.
- Raw waveform samples and inferred word alignments are not saved to history.
- The app's server-side Gemini and Groq keys are used by default. Optional
  personal keys override the matching server key for that page session and
  clear on reload.
- Custom topics and streaks remain browser-local and are not account-specific.
- Signed-out sessions are not uploaded retroactively.
- History displays the latest 100 sessions. Users can delete individual entries.
- Google Fonts is an external request; fallback fonts are configured.

## Accessibility

Dialogs expose names and modal semantics, move/trap keyboard focus, close on
Escape, restore prior focus, and lock background scrolling. Forms have accessible
names and filters expose pressed state. Global CSS supports reduced motion.
Real-browser keyboard, screen-reader, mobile viewport, and contrast checks remain
important; DOM tests do not prove full accessibility conformance.

## Verification and CI

```sh
npm test
npm run build
npm audit
```

Tests include pure metric fixtures, real React hooks/dialogs in jsdom, mocked
provider/auth boundaries, and a temporary native PostgreSQL integration database.
Database tests require `initdb`, `pg_ctl`, and `psql` on PATH and skip explicitly
if server binaries are unavailable. They do not touch configured Supabase data.
The test server listens only on a private temporary Unix socket and is removed
after testing.

GitHub Actions installs dependencies, runs tests/build, and audits production
dependencies. Real microphone hardware, deployed provider credentials, and the
production Supabase project's configuration still require launch verification.

## Vercel deployment

Use the Vite preset, `npm ci`, `npm run build`, and output directory `dist`.
Deploy the included `api/*.js` functions with the server-only variables listed
above. Apply the schema first, configure Supabase Auth site and
confirmation redirect URLs, and verify a signed-in session after deployment.
No production database change or deployment is performed by these source files.
