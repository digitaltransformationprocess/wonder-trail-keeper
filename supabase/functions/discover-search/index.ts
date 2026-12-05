import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const CHAT = "grok-4.20-0309-non-reasoning";
const EMBED = "text-embedding-3-small";
const EMBED_BASE = "https://api.openai.com/v1";
const RRF_K = 60;
const LLM_N = 14;
const OUT_N = 24;

const STOP = new Set(
  "the and for with from that this are was were have has une des les pour avec dans que qui sur pas plus create making make using use get want need looking best good please how can could would like just into about créer faire utiliser veux besoin meilleur bonne cherche trouver outil outils aide un du de la le je tu il"
    .split(" "),
);

type C = { free: boolean; openSource: boolean; api: boolean; local: boolean };
type Tool = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  pricing_model: string | null;
  price_display: string | null;
  open_source: boolean;
  api_available: boolean | null;
  local_available: boolean;
  keywords: string[] | null;
  strengths: string[] | null;
  limits: string[] | null;
  last_verified_at: string | null;
};
type Hit = { id: string; slug: string; name: string; summary: string; rank?: number; distance?: number };

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

function constraints(q: string): C {
  const t = q.toLowerCase();
  return {
    free: /\b(free|gratuit|gratuite|gratuitement|sans payer)\b/.test(t),
    openSource: /open.?source|libre/.test(t),
    api: /\bapi\b/.test(t),
    local: /\b(local|offline|hors.?ligne|self.?host)/.test(t),
  };
}

function tokens(q: string) {
  return q
    .toLowerCase()
    .split(/[^a-zà-ÿ0-9]+/i)
    .map((w) => w.trim())
    .filter((w) => w.length > 2 && !STOP.has(w));
}

function extras(t: string) {
  const out: string[] = [];
  const p2v =
    /(photo|image|picture|pic).{0,40}(video|clip|reel|film|ads?)|(video|clip|reel).{0,40}(photo|image|picture)/i
      .test(t) || /image[\s-]?to[\s-]?video|photo[\s-]?to[\s-]?video/i.test(t);
  if (p2v) {
    out.push(
      "image-to-video",
      "image to video",
      "photo to video",
      "video",
      "ads",
      "ugc",
      "product video",
      "short clip",
    );
  }
  if (/vid[eé]o|montage|film|reel|clip|shorts|tiktok|ugc/.test(t)) {
    out.push("video", "generate", "ads", "ugc", "clip");
  }
  if (/product|produit|ecommerce|ads?|publicit/.test(t)) {
    out.push("product", "ads", "marketing", "ugc");
  }
  if (/image|photo|illustration|design|logo/.test(t) && !p2v) {
    out.push("image", "generate", "design");
  }
  if (/[ée]criv|email|writing|copy|content|blog/.test(t)) {
    out.push("writing", "assistant", "copy");
  }
  if (/code|d[eé]velopp|program|coding|ide/.test(t)) {
    out.push("code", "coding", "developer");
  }
  if (/agent|automat|workflow/.test(t)) out.push("agent", "automation", "workflow");
  if (/avatar|talking.?head|dubbing|voice/.test(t)) {
    out.push("avatar", "tts", "video");
  }
  return out;
}

function rewrite(q: string) {
  const t = q.toLowerCase();
  const toks = tokens(q);
  const terms = [...new Set([...toks, ...extras(t)])];
  const ftsQuery = terms
    .slice(0, 16)
    .map((x) => (x.includes(" ") ? `"${x}"` : x))
    .join(" OR ");
  let semanticQuery = q;
  if (/(photo|image).{0,40}(video|clip|reel)|(video|clip).{0,40}(photo|image)/i.test(t)) {
    semanticQuery =
      "AI tools for image-to-video and short product videos or ads from photos, UGC clips";
  } else if (/vid[eé]o|reel|clip|shorts/.test(t)) {
    semanticQuery = `AI video generation and editing tools: ${toks.join(" ")}`;
  }
  return { semanticQuery, ftsQuery: ftsQuery || toks.join(" OR ") || q, tokens: terms };
}

function lexical(q: string) {
  return q
    .replace(
      /\b(free|gratuit|gratuite|gratuitement|sans payer|open[\s-]?source|libre|api|local|offline|hors[\s-]?ligne|self[\s-]?host)\b/gi,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
}

const cache = new Map<string, string | null>();

async function secret(
  sb: ReturnType<typeof createClient>,
  keys: string[],
): Promise<string | null> {
  for (const k of keys) {
    const e = Deno.env.get(k);
    if (e) return e;
    if (cache.has(k) && cache.get(k)) return cache.get(k)!;
  }
  const miss = keys.filter((k) => !cache.has(k));
  if (miss.length) {
    const { data } = await sb.from("runtime_secrets").select("key,value").in("key", miss);
    for (const r of data ?? []) cache.set(r.key as string, (r.value as string) || null);
    for (const k of miss) if (!cache.has(k)) cache.set(k, null);
  }
  for (const k of keys) {
    const v = cache.get(k) ?? Deno.env.get(k) ?? null;
    if (v) return v;
  }
  return null;
}

async function fts(sb: ReturnType<typeof createClient>, attempts: string[], c: C) {
  let best: Hit[] = [];
  for (const q of attempts) {
    if (!q) continue;
    const { data, error } = await sb.rpc("search_published_tools", {
      q,
      want_free: c.free,
      want_oss: c.openSource,
      want_api: c.api,
      want_local: c.local,
      result_limit: 40,
    });
    if (error) continue;
    const rows = (data ?? []) as Hit[];
    if (rows.length > best.length) best = rows;
    if (rows.length >= 8) return rows;
  }
  return best;
}

async function embed(sb: ReturnType<typeof createClient>, text: string) {
  const key = await secret(sb, ["EMBEDDING_API_KEY", "OPENAI_API_KEY"]);
  if (!key) return null;
  const model = Deno.env.get("EMBEDDING_MODEL") ?? (await secret(sb, ["EMBEDDING_MODEL"])) ?? EMBED;
  const base = (
    Deno.env.get("EMBEDDING_BASE_URL") ??
    (await secret(sb, ["EMBEDDING_BASE_URL"])) ??
    EMBED_BASE
  ).replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/embeddings`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, input: text.slice(0, 2000) }),
    });
    if (!res.ok) return null;
    const body = await res.json();
    const embedding = body?.data?.[0]?.embedding;
    if (!Array.isArray(embedding) || embedding.length !== 1536) return null;
    return { embedding: embedding as number[], model };
  } catch {
    return null;
  }
}

async function sem(sb: ReturnType<typeof createClient>, embedding: number[], c: C) {
  const { data, error } = await sb.rpc("search_published_tools_semantic", {
    query_embedding: embedding as unknown as string,
    want_free: c.free,
    want_oss: c.openSource,
    want_api: c.api,
    want_local: c.local,
    result_limit: 40,
  });
  if (error) return [] as Hit[];
  return (data ?? []) as Hit[];
}

function merge(a: Hit[], b: Hit[]) {
  const m = new Map<string, { rrf: number; ftsRank: number; semDistance: number | null }>();
  a.forEach((r, i) => {
    const cur = m.get(r.slug) ?? { rrf: 0, ftsRank: 0, semDistance: null };
    cur.rrf += 1 / (RRF_K + i + 1);
    cur.ftsRank = r.rank ?? 0;
    m.set(r.slug, cur);
  });
  b.forEach((r, i) => {
    const cur = m.get(r.slug) ?? { rrf: 0, ftsRank: 0, semDistance: null };
    cur.rrf += 1 / (RRF_K + i + 1);
    cur.semDistance = r.distance ?? null;
    m.set(r.slug, cur);
  });
  return [...m.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((x, y) => y.rrf - x.rrf);
}

async function loadTools(sb: ReturnType<typeof createClient>, slugs: string[]) {
  if (!slugs.length) return [] as Tool[];
  const { data, error } = await sb
    .from("tools")
    .select(
      "id,slug,name,summary,description,pricing_model,price_display,open_source,api_available,local_available,keywords,strengths,limits,last_verified_at",
    )
    .eq("status", "published")
    .in("slug", slugs);
  if (error) throw new Error(error.message);
  const by = new Map((data ?? []).map((t) => [t.slug as string, t as Tool]));
  return slugs.map((s) => by.get(s)).filter(Boolean) as Tool[];
}

function score(
  tool: Tool,
  c: C,
  h: { rrf: number; ftsRank: number; semDistance: number | null },
  toks: string[],
) {
  const need = Math.min(
    1,
    h.rrf * 24 +
      (h.ftsRank ?? 0) * 1.5 +
      (h.semDistance != null ? Math.max(0, 1 - h.semDistance) * 0.6 : 0),
  );
  const hay = [tool.name, tool.summary, tool.description, ...(tool.keywords ?? []), ...(tool.strengths ?? [])]
    .join(" ")
    .toLowerCase();
  const features = Math.min(1, toks.filter((w) => hay.includes(w.toLowerCase())).length / Math.max(3, toks.length || 1));
  let price = 0.5;
  if (c.free) price = ["Free", "Freemium", "Open source"].includes(tool.pricing_model ?? "") ? 1 : 0.1;
  else if (tool.pricing_model && tool.pricing_model !== "Not disclosed") price = 0.7;
  let compat = 0.5, hits = 0, needN = 0;
  if (c.openSource) {
    needN++;
    if (tool.open_source) hits++;
  }
  if (c.api) {
    needN++;
    if (tool.api_available === true) hits++;
  }
  if (c.local) {
    needN++;
    if (tool.local_available) hits++;
  }
  if (needN) compat = hits / needN;
  const s = 0.5 * need + 0.25 * features + 0.1 * price + 0.1 * compat + 0.05;
  const reasons = [tool.summary, ...(tool.strengths ?? []).slice(0, 1)].filter(Boolean).slice(0, 3);
  const tradeoffs = (tool.limits ?? []).slice(0, 2);
  const confidence: "high" | "medium" | "low" =
    s >= 0.55 && tool.last_verified_at ? "high" : s >= 0.35 ? "medium" : "low";
  return { score: Math.round(s * 100), confidence, reasons, tradeoffs };
}

function parseJson(content: string) {
  try {
    return JSON.parse(content.trim());
  } catch {
    const a = content.indexOf("{");
    const b = content.lastIndexOf("}");
    return JSON.parse(content.slice(a, b + 1));
  }
}

function fallback(q: string, tools: Tool[]) {
  if (!tools.length) {
    return `I couldn’t find a solid match in the verified catalog for “${q}”. Try rephrasing, or loosen constraints like free / open source / API / local.`;
  }
  const names = tools.slice(0, 3).map((t) => t.name);
  return names.length === 1
    ? `${names[0]} looks like the closest catalog match for “${q}”.`
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} look like the closest catalog matches for “${q}”.`;
}

async function grok(
  q: string,
  tools: Tool[],
  c: C,
  key: string | null,
  model: string,
) {
  if (!key || !tools.length) return null;
  const catalog = tools.map((t) => ({
    slug: t.slug,
    name: t.name,
    summary: t.summary,
    description: (t.description ?? "").slice(0, 180),
    pricing_model: t.pricing_model,
    keywords: (t.keywords ?? []).slice(0, 8),
    strengths: (t.strengths ?? []).slice(0, 3),
    limits: (t.limits ?? []).slice(0, 2),
  }));
  const allowed = catalog.map((t) => t.slug);
  const system = [
    "You rank AI tools from a verified catalog for the user's job-to-be-done.",
    "Reply in the same language as the user query.",
    "HARD RULES:",
    "1) Use ONLY the catalog JSON. Never invent tools, prices, or features.",
    "2) Rank by TASK FIT first, not brand fame.",
    "3) Prefer specialized tools over generic famous ones when they fit better (e.g. image→video tools beat Midjourney).",
    "4) Put best 3–8 matches in results order. Omit weak matches.",
    "5) Answer must name tools in SAME order as results[0..2].",
    'OUTPUT ONLY JSON: {"answer":"2-3 short sentences","results":[{"slug":"...","reasons":["..."],"tradeoffs":["..."]}]}',
    `Allowed slugs: ${allowed.join(", ")}`,
  ].join("\n");
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0,
        max_tokens: 700,
        messages: [
          { role: "system", content: system },
          { role: "user", content: JSON.stringify({ query: q, constraints: c, catalog }) },
        ],
      }),
    });
    if (!res.ok) return null;
    const body = await res.json();
    const content = body?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return null;
    const parsed = parseJson(content) as {
      answer?: string;
      results?: Array<{ slug?: string; reasons?: string[]; tradeoffs?: string[] }>;
    };
    const allow = new Set(allowed);
    const reasonsBySlug: Record<string, string[]> = {};
    const orderedSlugs: string[] = [];
    for (const row of parsed.results ?? []) {
      if (!row.slug || !allow.has(row.slug) || orderedSlugs.includes(row.slug)) continue;
      orderedSlugs.push(row.slug);
      reasonsBySlug[row.slug] = [
        ...(row.reasons ?? []),
        ...(row.tradeoffs ?? []).map((x) => `Tradeoff: ${x}`),
      ]
        .filter((r) => typeof r === "string" && r.trim())
        .slice(0, 3);
    }
    const answer = (typeof parsed.answer === "string" ? parsed.answer : "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 900);
    return {
      answer: answer || fallback(q, tools),
      reasonsBySlug,
      orderedSlugs,
      used: Boolean(answer) || orderedSlugs.length > 0,
    };
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const started = Date.now();
  try {
    const { q } = (await req.json()) as { q?: string };
    const query = typeof q === "string" ? q.trim() : "";
    if (!query) return json({ error: "q required" }, 400);

    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const c = constraints(query);
    const words = tokens(query);
    const clarification =
      words.length <= 1 && !Object.values(c).some(Boolean)
        ? {
          needed: true,
          question:
            "Do you need it free, open source, with an API, or running locally? That will narrow the catalog match.",
        }
        : { needed: false, question: null as string | null };

    const rw = rewrite(lexical(query) || query);
    const attempts = [rw.ftsQuery, rw.tokens.slice(0, 8).join(" "), lexical(query)].filter(
      (v, i, arr) => v && arr.indexOf(v) === i,
    );

    const [ftsRows, embBundle, grokKey] = await Promise.all([
      fts(sb, attempts, c),
      (async () => {
        const emb = await embed(sb, rw.semanticQuery);
        if (!emb) return { emb: null as null, sem: [] as Hit[] };
        return { emb, sem: await sem(sb, emb.embedding, c) };
      })(),
      secret(sb, ["GROK_API_KEY", "XAI_API_KEY"]),
    ]);

    const semRows = embBundle.sem;
    const hybrid = merge(ftsRows, semRows);
    const candidateSlugs = hybrid.map((h) => h.slug).slice(0, OUT_N);
    const tools = await loadTools(sb, candidateSlugs);
    const bySlug = new Map(tools.map((t) => [t.slug, t]));
    const llmTools = candidateSlugs.slice(0, LLM_N).map((s) => bySlug.get(s)!).filter(Boolean);

    const ids = tools.map((t) => t.id);
    const [{ data: ev }, { data: ranks }] = await Promise.all([
      sb.from("tool_sources").select("tool_id, claim_key, sources ( url, reliability_level )").in("tool_id", ids),
      sb.from("tool_internal_ranks").select("tool_id, rank_score").in("tool_id", ids),
    ]);
    const evidence = new Map<string, string[]>();
    for (const row of ev ?? []) {
      const src = row.sources as { url: string; reliability_level: string } | null;
      if (!src?.url) continue;
      const list = evidence.get(row.tool_id as string) ?? [];
      list.push(`${src.reliability_level}:${row.claim_key}:${src.url}`);
      evidence.set(row.tool_id as string, list.slice(0, 4));
    }
    const internal = new Map<string, number>();
    for (const r of ranks ?? []) internal.set(r.tool_id as string, Number(r.rank_score) || 40);

    const model = Deno.env.get("GROK_MODEL") ?? (await secret(sb, ["GROK_MODEL"])) ?? CHAT;
    const llm = await grok(query, llmTools, c, grokKey, model);
    const source: "ai" | "hybrid" | "fts" = llm?.used ? "ai" : semRows.length ? "hybrid" : "fts";
    const ordered = llm?.orderedSlugs?.length
      ? [...llm.orderedSlugs, ...candidateSlugs.filter((s) => !llm.orderedSlugs.includes(s))]
      : candidateSlugs;
    const hybridBy = new Map(hybrid.map((h) => [h.slug, h]));

    const results = [];
    let pos = 0;
    for (const slug of ordered) {
      const tool = bySlug.get(slug);
      if (!tool) continue;
      const h = hybridBy.get(slug) ?? { rrf: 0, ftsRank: 0, semDistance: null };
      const sc = score(tool, c, h, rw.tokens);
      const lr = (llm?.reasonsBySlug?.[slug] ?? []).filter((r) => !r.startsWith("Tradeoff:"));
      const lt = (llm?.reasonsBySlug?.[slug] ?? [])
        .filter((r) => r.startsWith("Tradeoff:"))
        .map((r) => r.replace(/^Tradeoff:\s*/, ""));
      const blended = Math.round(sc.score * 0.92 + (internal.get(tool.id) ?? 40) * 0.08);
      const boost = llm?.orderedSlugs?.includes(slug) ? Math.max(0, 12 - pos) : 0;
      pos++;
      results.push({
        slug: tool.slug,
        name: tool.name,
        summary: tool.summary,
        score: Math.min(99, blended + boost),
        reasons: [...new Set([...lr, ...sc.reasons])].slice(0, 3),
        match_reason: [...new Set([...lr, ...sc.reasons])].slice(0, 3),
        tradeoffs: [...new Set([...lt, ...sc.tradeoffs])].slice(0, 3),
        confidence: sc.confidence,
        evidence: evidence.get(tool.id) ?? [],
      });
    }

    const answerTools = results.slice(0, 3).map((r) => bySlug.get(r.slug)!).filter(Boolean);
    const answer = llm?.answer || fallback(query, answerTools);

    void sb.from("search_logs").insert({
      query,
      constraints: { ...c, clarification_needed: clarification.needed, semantic: Boolean(embBundle.emb), rewritten_fts: rw.ftsQuery },
      result_count: results.length,
      latency_ms: Date.now() - started,
      source,
    });

    return json({
      source,
      answer,
      interpreted_need: query,
      constraints: c,
      clarification_needed: clarification.needed,
      clarification_question: clarification.question,
      coverage_note: results.length
        ? `Matched against the verified catalog. ${embBundle.emb ? "Hybrid FTS+semantic recall." : "FTS recall (embeddings unavailable)."}`
        : "No published catalog match under current constraints.",
      intent: {
        query,
        constraints: c,
        provider: grokKey ? "grok" : null,
        model: grokKey ? model : null,
        embedding_model: embBundle.emb?.model ?? null,
        retrieval: semRows.length ? "hybrid" : "fts",
        fts_query: rw.ftsQuery,
      },
      results,
    });
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "discover-search failed" }, 500);
  }
});
