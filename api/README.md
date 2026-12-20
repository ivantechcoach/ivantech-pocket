# IvanTechPocket backend proxy (Vercel Functions)

Phase 3–4 endpoints, deployed on Vercel at `api.ivantechcoach.com`.
The app points at it via `EXPO_PUBLIC_API_BASE_URL` (public config only).

| Endpoint | Does | Key (server env only) |
|---|---|---|
| `POST /api/transcribe` | Multipart voice note (≤8 MB, client cap 60 s) → ElevenLabs Scribe | `ELEVENLABS_API_KEY` |
| `POST /api/classify` | `{transcript, language}` → Gemini → validated `{category, urgency, summary}` | `GEMINI_API_KEY` |
| `POST /api/agent-token` | Ephemeral ElevenAgents conversation token (WebRTC) for the live triage agent | `ELEVENLABS_API_KEY` + `ELEVENLABS_AGENT_ID` |

Without a key, an endpoint answers **501 `backend-not-configured`** and the
app honestly falls back to DEMO mode. Keys are never echoed in responses.

## Deploy (Jaime, when ready — no spend until real calls happen)

1. Create/import a Vercel project from this repo (framework preset: Other;
   the `api/` folder is picked up as Functions automatically).
2. In Vercel → Settings → Environment Variables, add:
   - `ELEVENLABS_API_KEY` — from ElevenLabs (Starter plan already paid).
   - `GEMINI_API_KEY` — free-tier key from Google AI Studio (Gemini Pro
     subscription does **not** include API usage; free tier is enough).
   - `ELEVENLABS_AGENT_ID` — Phase 4 live agent (see `docs/agent-prompt.md`
     for creation, prompt, voice and the 180 s cap). The server key needs
     the Conversational AI permission enabled.
   - Optional: `GEMINI_MODEL` (default `gemini-3.5-flash-lite`),
     `SCRIBE_MODEL_ID` (default `scribe_v1`),
     `ALLOWED_ORIGINS` (comma-separated, for web builds).
3. Attach the domain `api.ivantechcoach.com` in Vercel → Settings →
   Domains. The DNS CNAME to Vercel was already created in Piensa
   Solutions on 20 Dec 2026; verify propagation before relying on it.
4. Deploy, then set in the app environment (e.g. `.env.local`, never commit
   secrets — this one is public config only):

   ```
   EXPO_PUBLIC_API_BASE_URL=https://api.ivantechcoach.com
   ```

5. Restart Expo (`pnpm start`) so the variable is picked up. The DEMO
   notice disappears and real notes transcribe/classify.

## Cost guardrails

- Voice notes capped at 60 s in the app; 8 MB body cap here.
- Transcript capped at 2,000 characters for classification.
- Model choice is forced server-side; clients cannot pick pricier models.
- Scribe usage draws from the ElevenLabs Starter allowance; Gemini Flash
  free tier covers short classification calls. Review usage before demos.
- Live agent sessions cap at 3 minutes in the app (visible countdown,
  automatic cut-off) and at 180 s in the agent settings; Starter includes
  75 agent minutes/month. The agent stays private (token required).
