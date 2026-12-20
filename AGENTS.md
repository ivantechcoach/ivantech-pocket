# AGENTS.md — IvanTechPocket

Rules for humans and AI agents working in this repo. IvanTechPocket is the
Expo/React Native app of **Ivan Tech Coach** (Jaime Ivan Rodríguez Morales —
**Ivan without an accent**, Rodríguez with one). Contact:
contact@ivantechcoach.com · https://ivantechcoach.com

## Non-negotiables

1. **No API keys in the client. Ever.** ElevenLabs/Gemini keys live only in
   the Vercel backend proxy. The app receives short-lived session tokens.
   No `.env` with secrets in this repo (see `.gitignore`).
2. **Zero extra cost by design.** Every feature is designed against the
   real limits of already-paid plans (ElevenLabs Starter: 30,000
   credits/month, 75 agent minutes/month). Voice sessions have visible
   caps (3 minutes). If a feature burns credits, pre-generate, cache or
   cap it. The public ReforCAT DEMO tour must stay cost-free; the live
   demo is admin-PIN only (Phase 5), PIN verified server-side.
3. **Honest demo.** ReforCAT is a fictional business. Never present demo
   data as a real customer, never collect real contact data in the demo,
   and label unfinished features with their phase instead of faking them.
4. **pnpm only — never npm, npx or yarn.** Standing security rule for all
   of Jaime's development platforms (20 Dec 2026): the npm ecosystem has
   suffered repeated supply-chain attacks, so installs, scripts and CI
   run exclusively through pnpm (pinned via `packageManager` in
   `package.json`; a `preinstall` guard rejects other managers).
   `pnpm-lock.yaml` is the only lockfile — never generate another.
   `.npmrc` carries the hardening: hoisted linker for Metro,
   `minimum-release-age` supply-chain delay, and only
   `@parcel/watcher` may run install scripts (`pnpm-workspace.yaml`).
5. **Tests and typecheck gate every change.** `pnpm run typecheck` and
   `pnpm test` must pass locally and in CI before merge. New logic gets a
   unit test. Small, descriptive commits — the history is portfolio too.
6. **i18n es/ca/en always.** Every user-facing string goes through
   `src/i18n/translations.ts` (typed keys; Spanish is the source of
   truth). No hardcoded UI text in screens.
7. **Accessibility first.** Touch targets ≥ 56pt, AA contrast, everything
   usable without voice (text fallback), large readable type.

## Expo specifics

- This is an Expo SDK 58 project. Expo ships breaking changes every SDK:
  before touching an Expo/EAS/React Native API, check the version in
  `package.json` and read the matching docs at
  https://docs.expo.dev/versions/v58.0.0/ (index: https://docs.expo.dev/llms.txt).
  Do not trust training-data memory for Expo APIs.
- Install packages with `pnpm exec expo install <package>` so versions
  match the SDK. (Note: React 19.3 is newer than some peer ranges;
  `strict-peer-dependencies=false` in `.npmrc` covers that and the
  lockfile pins exact versions.)
- Routes live in `src/app/` (Expo Router, file-based). `_layout.tsx`
  files define navigators. Non-route code stays outside `src/app/`.
- `ios/` and `android/` are generated (Continuous Native Generation).
  Never create or edit them by hand; configure via `app.json` and plugins.
- Expo Go only includes its bundled native modules. A library with native
  code means a development build (`pnpm exec expo run:ios|android` or EAS).

## Commands

```bash
pnpm install         # only supported install (pnpm-only policy)
pnpm start           # Expo dev server (scan QR with Expo Go)
pnpm run typecheck   # tsc --noEmit
pnpm test            # jest --ci
pnpm exec expo-doctor  # dependency/config diagnosis
```

## Architecture in one paragraph

App (Expo Router tabs: Inicio, Triaje, Guías, Demo, Ajustes) → ephemeral
token → ElevenAgents for live voice; transcription/classification through
the Vercel proxy; pre-generated audio guides served statically; tickets
stored locally and sent by WhatsApp/email. No server database or auth in
the MVP. Full plan and phase criteria live in the project plan document.

## Audio guides (Phase 2)

- Narration scripts live only in `src/data/guides.ts` (es/ca/en). That file
  is the TTS input; never generate audio from a copy elsewhere.
- Generated MP3s go to `assets/audio/<guide>-<language>.mp3` and must be
  registered in `src/data/guideAudio.ts` (static `require()`, Metro rule).
  All 12 were generated and registered on 20 Dec 2026 (voice `jivan01`;
  es/en Multilingual v2 speed 1.10/stability 0.30/similarity 0.75/style
  0.35/boost, ca Eleven v4 stability 0.30/similarity 0.75; 12,156 credits,
  43,796 left). A `null` entry means "not generated yet" and the UI must
  keep showing the honest pending state — never fake playback. Pending:
  offline playback test on Jaime's Galaxy Tab S9.
- Scripts never ask for passwords/PINs, never include destructive steps,
  and always end by escalating to Jaime (contact@ivantechcoach.com).
- Generating narration spends ElevenLabs credits: get Jaime's approval
  with the character count first. Listening must stay free and offline.

## Voice notes & tickets (Phase 3)

- Voice notes cap at 60 s in the UI (auto-stop). Transcription (Scribe)
  and classification (Gemini) go through the Vercel proxy in `api/`;
  keys are server environment variables only. Unconfigured endpoints
  answer 501 and the app falls back to labelled DEMO mode (sample
  editable transcript + local keyword heuristic) — never fake real AI.
- Tickets are local (AsyncStorage), sent by email/share; no phone number
  is stored or invented for WhatsApp.
- Deploying the proxy or setting real keys is Jaime's guided step
  (`api/README.md`); do not deploy or spend credits without his approval.

## Live triage agent (Phase 4)

- ElevenAgents via the official `@elevenlabs/react-native` SDK
  (WebRTC/LiveKit). Native modules: **development build / internal APK
  only — Expo Go cannot load it**; the app detects Expo Go and shows an
  honest notice instead of crashing (`src/components/LiveTriageAgent.tsx`
  lazy-requires the SDK outside Expo Go).
- The app gets an ephemeral conversation token from
  `POST /api/agent-token`; `ELEVENLABS_API_KEY` (needs Conversational AI
  permission) and `ELEVENLABS_AGENT_ID` live only in Vercel. Agent stays
  private (token required), never public.
- Session cap 3 minutes: visible countdown + automatic cut-off in the app
  (`src/lib/agent.ts`, unit-tested) AND 180 s max duration in the agent
  settings. Starter allowance is 75 agent minutes/month — do not raise
  the cap without Jaime's approval.
- System prompt, runbook, first message and creation steps live in
  `docs/agent-prompt.md` (single source; paste from there). On finish the
  transcript goes through the Phase 3 classification pipeline into a
  local ticket.
- Unconfigured agent (501) shows "agent not configured yet" — never fake
  a conversation. Creating the agent / spending agent minutes is Jaime's
  guided step.
