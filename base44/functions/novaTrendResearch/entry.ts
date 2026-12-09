import { createClientFromRequest } from 'npm:@base44/sdk@0.8.48';
import { requireAdmin } from '../../shared/marketingAdmin.ts';

// novaTrendResearch — admin-only, read-only.
// Researches what is getting views right now in a niche (TikTok, Reels, YouTube,
// Shorts, web and news, plus any accounts to watch) and returns ranked post ideas.
// Findings are web research, not exact platform numbers.
const SCHEMA = {
  type: 'object',
  properties: {
    ideas: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          platform: { type: 'string' },
          why_trending: { type: 'string' },
          evidence: { type: 'string' },
          source_url: { type: 'string' },
          hook: { type: 'string' },
          post_idea: { type: 'string' },
        },
        required: ['title', 'platform', 'why_trending', 'evidence', 'hook', 'post_idea'],
      },
    },
  },
  required: ['ideas'],
};

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const guard = await requireAdmin(base44);
    if (!guard.ok) return guard.response;

    const body = await req.json().catch(() => ({}));
    const niche = String(body?.niche || '').trim().slice(0, 200);
    if (niche.length < 2) return Response.json({ error: 'niche is required' }, { status: 400 });
    const accounts = (Array.isArray(body?.accounts) ? body.accounts : [])
      .map((a) => String(a || '').trim().slice(0, 120))
      .filter(Boolean)
      .slice(0, 5);

    const today = new Date().toISOString().slice(0, 10);
    const prompt = [
      `Today is ${today}. Research what is trending right now, in the last 30 days, in this niche: "${niche}".`,
      'The research is for iRoxanne Studio, a solo studio where Roxanne builds custom apps for small businesses, solo founders and creators.',
      'Search the web for what is getting views and engagement in this niche on TikTok, Instagram Reels, YouTube and YouTube Shorts, plus what people are searching for and talking about in the news.',
      accounts.length ? `Also look at what these accounts post that performs well: ${accounts.join(', ')}.` : '',
      'Give 6 to 8 trend ideas, strongest first, across a mix of platforms.',
      'For each: what the trend is, why it works now, the evidence you found (name the source; only quote numbers you actually found, never estimate), the source URL if you have a real one (otherwise empty), a scroll-stopping hook, and a concrete post idea for iRoxanne Studio.',
      'Plain, warm language. Do not use long em dashes.',
    ].filter(Boolean).join('\n');

    const raw = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt,
      add_context_from_internet: true,
      response_json_schema: SCHEMA,
    });
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const ideas = (Array.isArray(parsed?.ideas) ? parsed.ideas : []).slice(0, 8).map((idea) => ({
      title: String(idea?.title || '').slice(0, 160),
      platform: String(idea?.platform || '').slice(0, 40),
      why_trending: String(idea?.why_trending || '').slice(0, 600),
      evidence: String(idea?.evidence || '').slice(0, 600),
      source_url: /^https?:\/\//i.test(String(idea?.source_url || '')) ? String(idea.source_url).slice(0, 500) : '',
      hook: String(idea?.hook || '').slice(0, 220),
      post_idea: String(idea?.post_idea || '').slice(0, 800),
    }));

    return Response.json({ ok: true, niche, ideas, note: 'Web research, not exact platform numbers.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
