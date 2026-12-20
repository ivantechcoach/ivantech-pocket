/**
 * POST /api/agent-token — ephemeral ElevenAgents conversation token (Phase 4).
 *
 * The React Native SDK connects over WebRTC (LiveKit), which authenticates
 * with a short-lived conversation token minted server-side. The master
 * ElevenLabs key and the agent ID live only in Vercel environment
 * variables; the app never sees them. Session length is capped in the app
 * (3 minutes, visible countdown) and should also be capped in the agent
 * settings in ElevenLabs (max conversation duration).
 */
import { applyCors, notConfigured, requirePost, type ProxyRequest, type ProxyResponse } from './_lib';

export default async function handler(req: ProxyRequest, res: ProxyResponse): Promise<void> {
  if (applyCors(req, res)) return;
  if (!requirePost(req, res)) return;

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const agentId = process.env.ELEVENLABS_AGENT_ID;
  if (!apiKey || !agentId) return notConfigured(res);

  const upstream = await fetch(
    `https://api.elevenlabs.io/v1/convai/conversation/token?agent_id=${encodeURIComponent(agentId)}`,
    { headers: { 'xi-api-key': apiKey } },
  ).catch(() => null);

  if (!upstream || !upstream.ok) {
    res.status(502).json({ error: 'agent-token-failed', upstreamStatus: upstream?.status ?? null });
    return;
  }
  const data = (await upstream.json().catch(() => null)) as { token?: unknown } | null;
  if (!data || typeof data.token !== 'string' || !data.token) {
    res.status(502).json({ error: 'agent-token-failed', upstreamStatus: upstream.status });
    return;
  }
  res.status(200).json({ conversationToken: data.token });
}
