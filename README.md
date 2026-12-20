# IvanTechPocket

**Your pocket technician, by voice — by [Ivan Tech Coach](https://ivantechcoach.com).**

IvanTechPocket is a mobile app (Expo / React Native / TypeScript) that brings
Level 1–2 IT support and AI automation to individuals and small businesses in
Tarragona, Spain — in Spanish, Catalan and English. It is both a working tool
for clients and a portfolio project: every phase is planned, tested and honest
about what exists and what does not (yet).

> **Resumen en español:** IvanTechPocket es la app móvil de Ivan Tech Coach:
> triaje de soporte por voz, guías en audio pregeneradas y una demo integrada
> para pymes (ReforCAT DEMO, empresa ficticia de reformas). Está en **Fase 4
> (agente de triaje por voz)**: conversación en directo con la voz clonada
> de Jaime siguiendo su runbook N1–N2, sesión máxima de 3 minutos con
> cuenta atrás visible y ticket automático al terminar. La nota de voz a
> ticket (Fase 3) ya funciona con backend real en la tablet de Jaime; el
> agente en vivo necesita development build (WebRTC nativo, no Expo Go) y
> crear el agente en ElevenLabs (`docs/agent-prompt.md`).

## Status: Phase 4 — live voice triage agent (built; agent creation + dev build pending)

What works today:

- **Five tabs** (Expo Router, file-based): Inicio, Triaje, Guías, Demo, Ajustes.
- **Trilingual UI (es/ca/en)** with a typed translation dictionary — a missing
  key in any language is a compile error — and an instant language switcher
  in Settings.
- **ReforCAT DEMO, public level:** a guided, cost-free tour showing how a
  (fictional) renovation company captures a quote request by voice: sample
  conversation plus the structured summary it generates. A clear DEMO notice
  states no real request is sent.
- **Admin level placeholder:** the live-agent demo will be unlocked by Jaime
  with a PIN (Phase 5, verified server-side) so it can be shown in person
  without uncontrolled spend. The PIN field is present but disabled.
- **Audio guides (Phase 2):** four guides — Wi-Fi, printer, phishing,
  backups — with full narration scripts in Spanish, Catalan and English
  (`src/data/guides.ts`, the single source for TTS generation), readable
  in-app as the no-voice fallback, plus an offline player (`expo-audio`).
  All 12 narrations were generated on 20 Dec 2026 with Jaime's cloned
  voice `jivan01` and are bundled as local MP3s
  (`assets/audio/<guide>-<language>.mp3`, registered in
  `src/data/guideAudio.ts`), so listening is offline and free. Playback
  on Jaime's Galaxy Tab S9 is still to be tested.
- **Voice note → ticket (Phase 3):** record up to 60 s (visible cap,
  auto-stop) with `expo-audio`, play/delete the note, or type instead.
  Transcript + classification become a structured local ticket
  (AsyncStorage) with category/urgency/summary, list/detail/delete, email
  to contact@ivantechcoach.com and generic share (WhatsApp contact picked
  by the user; no number stored). Typed API client
  (`EXPO_PUBLIC_API_BASE_URL`, no secrets) talks to the Vercel proxy in
  `api/` (Scribe + Gemini, keys server-side only, 501 when unconfigured).
  With no backend deployed it runs in clearly-labelled **DEMO mode**:
  editable sample transcript + local keyword classification, zero credits.
- **Live triage agent (Phase 4):** ElevenAgents conversation in Jaime's
  cloned voice following his N1–N2 runbook (`docs/agent-prompt.md`), via
  the official `@elevenlabs/react-native` SDK (WebRTC/LiveKit) with an
  ephemeral token from `POST /api/agent-token` — master key and agent ID
  stay in Vercel. Visible 3-minute countdown with automatic cut-off
  (also capped at 180 s in the agent settings), clear
  connecting/listening/speaking states, and an automatic structured
  ticket from the conversation transcript on finish. **Requires a
  development build / internal APK** (native WebRTC modules; Expo Go
  shows an honest notice and everything else keeps working there).
  Pending: Jaime creates the agent in ElevenLabs, sets
  `ELEVENLABS_AGENT_ID` in Vercel, and tests on the tablet.
- **Accessibility:** ≥56pt touch targets, AA contrast, large type, everything
  usable without voice.
- **CI:** GitHub Actions runs typecheck + unit tests on every push/PR.

What does **not** exist yet: a created/configured ElevenLabs agent (prompt
and steps ready in `docs/agent-prompt.md`), accounts, app-store builds. The
backend proxy is deployed (`api.ivantechcoach.com`; see `api/README.md`).
No API keys ship in this app. Guide
narration cost 12,156 ElevenLabs credits once (20 Dec 2026); listening
spends nothing.

### Guide audio generation record

Generated 20 Dec 2026, voice `jivan01`, from the scripts in
`src/data/guides.ts` (12,156 characters total): es/en on Eleven
Multilingual v2 (speed 1.10, stability 0.30, similarity 0.75, style 0.35,
speaker boost), ca on Eleven v4 (stability 0.30, similarity 0.75; v4 has
no speed/style/boost controls). Cost 12,156 credits, 43,796 remaining.
Durations 1:00–1:24. Files live in `assets/audio/` and are registered
with static requires in `src/data/guideAudio.ts` (Metro rule). Pending:
offline playback test (airplane mode) in Expo Go on Jaime's tablet.

## Architecture

```
┌─────────────────────────────┐
│  IvanTechPocket (Expo)      │
│  UI · audio · local tickets │
└──────┬───────────────┬──────┘
       │ ephemeral     │ HTTPS
       │ token         ▼
       ▼        ┌────────────────────────┐
┌──────────────┐│ Vercel Functions       │
│ ElevenAgents ││ proxy + caps + keys    │
│ (live voice) │└───┬──────────────┬─────┘
└──────────────┘    ▼              ▼
             ElevenLabs API   Gemini API
             (Scribe, TTS)    (classify/summarise)
```

- The app requests a **short-lived session token** from the backend and talks
  directly to the voice agent (low latency); master API keys never leave the
  server and never ship in the binary.
- Transcription and classification go through the proxy for cost control.
- Audio guides are **pre-generated once** (cloned voice) and served
  statically: listening costs nothing and works offline.
- **Cost guardrails by design:** 3-minute visible session caps, a monthly
  demo counter, text fallback when the budget is spent. Designed against the
  real limits of an ElevenLabs Starter plan (30k credits/month, 75 agent
  minutes/month) with a target of **€0 additional cost**.
- The SME demo is **integrated, not a separate app**: a JSON-configurable
  renovation template inside IvanTechPocket, in two levels (public guided
  tour at zero cost + admin-PIN live demo). If a real client adopts it, the
  same engine extracts to a white-label deployment.

## Tech stack

| Piece | Choice |
|---|---|
| Framework | Expo SDK 58 · React Native 0.88 · React 19.3 · TypeScript (strict) |
| Navigation | Expo Router (file-based, `src/app/`) |
| Styling | React Native StyleSheet + shared theme (`src/theme.ts`) — see deviation note |
| i18n | Typed dictionary + context (`src/i18n/`), es/ca/en — see deviation note |
| Tests | Jest (unit: i18n parity, quote formatting, guide data integrity) |
| Audio | expo-audio (SDK 58, in Expo Go), bundled MP3s, offline |
| Package manager | **pnpm only** (security policy — see below) |
| CI | GitHub Actions: `pnpm install --frozen-lockfile`, typecheck, tests |
| Backend (later phases) | Vercel Functions proxy; no server DB/auth in the MVP |

### Deviations from the original plan (deliberate, Phase 1)

- **NativeWind → StyleSheet + theme tokens.** NativeWind/Tailwind adds Metro
  and Babel moving parts; for a skeleton whose job is to prove navigation,
  i18n and CI, a typed theme with the same design tokens is more robust. The
  tokens mirror the website identity, so migrating later is mechanical.
- **i18next → typed dictionary.** With three languages and no pluralisation
  needs yet, a `Record<TranslationKey, string>` per language gives stronger
  guarantees (compile-time completeness) with zero dependencies.
- **Zustand/TanStack Query deferred** until there is server state to manage
  (Phase 3+); React context covers the language state today.

## Run it with Expo Go

Requirements: Node 24 (CI uses 24), pnpm (pinned in `package.json` via
`packageManager`; Corepack or the standalone installer provides it), and
the Expo Go app on your phone/tablet.

> **pnpm-only policy.** This project — like all of Jaime's development
> platforms — works exclusively with pnpm, never npm/npx/yarn, as a
> supply-chain security measure. A `preinstall` guard enforces it,
> `pnpm-lock.yaml` is the only lockfile, and `.npmrc` adds a
> minimum-release-age delay for new package versions.

```bash
pnpm install   # exact versions from pnpm-lock.yaml
pnpm start     # scan the QR code with Expo Go
```

Checks:

```bash
pnpm run typecheck
pnpm test
```

## Roadmap

| Phase | Scope | Done when |
|---|---|---|
| 0 | Plan, architecture, decisions | Document approved ✅ |
| 1 | Skeleton | Tabs navigate, es/ca/en switch, CI green ✅ |
| 2 | Audio guides | 4 guides play offline, zero credits per listen ✅ (confirmed on Jaime's tablet) |
| 3 | Voice note → ticket | Real voice note → Scribe → Gemini → ticket, verified on Jaime's tablet ✅ |
| 4 | **Voice triage agent (this)** | Full Wi-Fi conversation resolved/escalated within caps (dev build + agent creation pending) |
| 5 | ReforCAT live demo (admin PIN) | 60-second demo showable to a real business |
| 6 | Portfolio packaging | Internal APK, screenshots, demo video, pinned repo |

## Author

**Jaime Ivan Rodríguez Morales** — Ivan Tech Coach. IT Support Specialist
(N1–N2) with 20+ years in support, infrastructure, networking and
cybersecurity, building modern web and mobile apps with AI automation.
El Vendrell, Tarragona, Spain · contact@ivantechcoach.com ·
[ivantechcoach.com](https://ivantechcoach.com)

MIT License — see [LICENSE](LICENSE).
