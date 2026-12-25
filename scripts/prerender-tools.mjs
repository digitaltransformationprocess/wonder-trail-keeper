/**
 * After `vite build`, write per-route HTML under dist/ with correct SEO tags.
 * Without this, every SPA route serves the homepage canonical → GSC
 * "Alternate page with proper canonical tag" and tools never get indexed.
 */
import { createClient } from "@supabase/supabase-js";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  categoryCrawlerHtml,
  categoryPageTitle,
  clipMetaDescription,
  escapeHtml,
  latestCrawlerHtml,
  latestPageTitle,
  toolCrawlerHtml,
  toolJsonLdGraph,
  toolMetaDescription,
  toolPageTitle,
} from "../src/lib/seo-copy.mjs";
import {
  learnCrawlerHtml,
  learnHubCrawlerHtml,
  learnPageTitle,
  lessonBySlug,
} from "../src/lib/learn.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = join(ROOT, "dist", "index.html");
const sitemapPath = join(ROOT, "public", "sitemap.xml");

function loadEnvFile(path) {
  const env = { ...process.env };
  if (!existsSync(path)) return env;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) env[key] = value;
  }
  return env;
}

function pathsFromSitemap(xml) {
  const paths = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let match;
  while ((match = re.exec(xml)) !== null) {
    try {
      const u = new URL(match[1]);
      let path = u.pathname || "/";
      if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
      paths.push(path || "/");
    } catch {
      /* skip */
    }
  }
  return [...new Set(paths)];
}

function siteBase(env) {
  return (env.VITE_SITE_URL || "https://aidiscov.com").replace(/\/$/, "");
}

function titleCaseSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function defaultMeta(path, base) {
  const url = path === "/" ? `${base}/` : `${base}${path}`;
  const map = {
    "/": {
      title: "AI Discov - Find the right AI solution for your use case.",
      description:
        "Describe a job, get matched AI tools with reasons - or open a Top 10 list. Verified pricing and comparisons.",
      h1: "Discover the right AI solution for your use case.",
    },
    "/explore": {
      title: "Explore - AI solution catalog | AI Discov",
      description:
        "Browse AI tools, models, APIs, and agents by category, pricing, and platform.",
      h1: "Explore AI solutions",
    },
    "/latest": {
      title: "Latest - AI models, features & updates | AI Discov",
      description:
        "What AI tools just shipped: models, features, versions, pricing and access changes. Headlines live on News.",
      h1: "Latest AI product updates",
    },
    "/learn": {
      title: "Learning Hub - AI training lessons | AI Discov",
      description:
        "Short AI training lessons: choose a tool, write better prompts, check answers, understand RAG and agents, and use AI safely at work.",
      h1: "Learning Hub",
    },
    "/news": {
      title: "AI News - model launches, agents & tools | AI Discov",
      description:
        "AI news briefings on models, agents, tools, infra, safety, and policy - with links to original publishers.",
      h1: "AI News",
    },
    "/compare": {
      title: "Compare - AI solution comparison | AI Discov",
      description: "Compare up to 5 AI tools side by side on pricing, API, and limits.",
      h1: "Compare AI tools",
    },
    "/deals": {
      title: "AI Deals & promo codes - verified offers | AI Discov",
      description:
        "Curated AI tool deals, promo codes, and partner discounts with affiliate disclosure.",
      h1: "AI Deals & promo codes",
    },
    "/legal": {
      title: "Legal | AI Discov",
      description: "Terms, privacy, cookies, and policies for AI Discov.",
      h1: "Legal",
    },
  };

  if (map[path]) {
    return { ...map[path], url, ogType: "website" };
  }

  if (path.startsWith("/tools/")) {
    const slug = path.slice("/tools/".length);
    const name = titleCaseSlug(slug);
    return {
      title: toolPageTitle({ slug, name }),
      description: toolMetaDescription({ slug, name }),
      h1: name,
      url,
      ogType: "website",
    };
  }

  if (path.startsWith("/categories/")) {
    const slug = path.slice("/categories/".length);
    const name = titleCaseSlug(slug);
    return {
      title: categoryPageTitle(name),
      description: `Browse ${name} AI tools and solutions on AI Discov.`,
      h1: name,
      url,
      ogType: "website",
    };
  }

  if (path.startsWith("/latest/")) {
    const slug = path.slice("/latest/".length);
    const name = titleCaseSlug(slug);
    return {
      title: latestPageTitle(name),
      description: "Product update from the AI Discov Latest feed.",
      h1: name,
      url,
      ogType: "article",
    };
  }

  if (path.startsWith("/learn/")) {
    const slug = path.slice("/learn/".length);
    const lesson = lessonBySlug(slug);
    const name = lesson?.title || titleCaseSlug(slug);
    return {
      title: learnPageTitle(name),
      description: lesson?.summary || "AI training lesson on the AI Discov Learning Hub.",
      h1: name,
      url,
      ogType: "article",
    };
  }

  if (path.startsWith("/legal/")) {
    const slug = path.slice("/legal/".length);
    const name = titleCaseSlug(slug);
    return {
      title: `${name} | AI Discov`,
      description: `${name} for AI Discov.`,
      h1: name,
      url,
      ogType: "website",
    };
  }

  return {
    title: "AI Discov",
    description: "Find the right AI solution for your use case.",
    h1: "AI Discov",
    url,
    ogType: "website",
  };
}

function mapToolRow(row) {
  const categoryRows = (row.tool_categories ?? [])
    .slice()
    .sort((a, b) => Number(b.is_primary) - Number(a.is_primary));
  const categories = categoryRows
    .map((c) => c.categories?.name)
    .filter(Boolean);
  const categorySlugs = categoryRows
    .map((c) => c.categories?.slug)
    .filter(Boolean);
  const platforms = (row.tool_platforms ?? [])
    .map((p) => p.platforms?.label)
    .filter(Boolean);
  const alternatives = (row.tool_relations ?? [])
    .filter((r) => r.relation_type === "alternative")
    .map((r) => r.tools)
    .filter((t) => t?.slug && t.status === "published")
    .map((t) => ({ slug: t.slug, name: t.name || t.slug }));

  return {
    slug: row.slug,
    name: row.name,
    publisher: row.publishers?.name || "",
    url: row.official_url || "",
    summary: row.summary || "",
    description: row.description || row.summary || "",
    pricingModel: row.pricing_model || "Not disclosed",
    price: row.price_display || "",
    apiAvailable: row.api_available,
    apiDocsUrl: row.api_docs_url,
    license: row.license,
    openSource: Boolean(row.open_source),
    local: Boolean(row.local_available),
    strengths: row.strengths ?? [],
    limits: row.limits ?? [],
    audience: row.audience ?? [],
    platforms,
    categories,
    categorySlugs,
    alternatives,
  };
}

async function loadCatalog(env) {
  const empty = {
    tools: new Map(),
    latest: new Map(),
    categories: new Map(),
  };
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return empty;

  const supabase = createClient(url, key);
  const tools = new Map();
  const pageSize = 200;
  let from = 0;
  const toolSelect = `
    slug, name, summary, description, official_url, pricing_model, price_display,
    api_available, api_docs_url, license, open_source, local_available,
    strengths, limits, audience,
    publishers ( name ),
    tool_categories ( is_primary, categories ( name, slug ) ),
    tool_platforms ( platforms ( label ) ),
    tool_relations!tool_relations_source_tool_id_fkey (
      relation_type,
      tools!tool_relations_target_tool_id_fkey ( slug, name, status )
    )
  `;

  for (;;) {
    const { data, error } = await supabase
      .from("tools")
      .select(toolSelect)
      .eq("status", "published")
      .range(from, from + pageSize - 1);
    if (error) {
      console.warn("[prerender] tool meta:", error.message);
      break;
    }
    const rows = data ?? [];
    for (const row of rows) {
      if (!row.slug) continue;
      tools.set(row.slug, mapToolRow(row));
    }
    if (rows.length < pageSize) break;
    from += pageSize;
  }

  const latest = new Map();
  from = 0;
  for (;;) {
    const { data, error } = await supabase
      .from("news_items")
      .select("slug, title, summary, body, published_at, kind, source_url, solution_slug")
      .eq("status", "published")
      .not("slug", "is", null)
      .range(from, from + 999);
    if (error) {
      console.warn("[prerender] latest meta:", error.message);
      break;
    }
    const rows = data ?? [];
    for (const row of rows) {
      if (!row.slug) continue;
      latest.set(row.slug, row);
    }
    if (rows.length < 1000) break;
    from += 1000;
  }

  const categories = new Map();
  const { data: categoryRows, error: categoryError } = await supabase
    .from("categories")
    .select("slug, name, description")
    .eq("is_active", true);
  if (categoryError) {
    console.warn("[prerender] category meta:", categoryError.message);
  } else {
    for (const row of categoryRows ?? []) {
      if (!row.slug) continue;
      categories.set(row.slug, row);
    }
  }

  return { tools, latest, categories };
}

function escapeRegExp(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function upsertMeta(html, attrs, content) {
  const attr = Object.entries(attrs)
    .map(([k, v]) => `${k}="${escapeHtml(v)}"`)
    .join(" ");
  const [[k0, v0]] = Object.entries(attrs);
  const simple = new RegExp(
    `<meta\\s+[^>]*${escapeRegExp(k0)}=["']${escapeRegExp(v0)}["'][^>]*>`,
    "i",
  );
  const tag = `<meta ${attr} content="${escapeHtml(content)}" />`;
  if (simple.test(html)) return html.replace(simple, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function upsertLink(html, rel, href, hreflang) {
  let pattern;
  if (hreflang) {
    pattern = new RegExp(
      `<link\\s+[^>]*(?:rel=["']${escapeRegExp(rel)}["'][^>]*hreflang=["']${escapeRegExp(hreflang)}["']|hreflang=["']${escapeRegExp(hreflang)}["'][^>]*rel=["']${escapeRegExp(rel)}["'])[^>]*>`,
      "i",
    );
  } else {
    pattern = new RegExp(
      `<link\\s+[^>]*rel=["']${escapeRegExp(rel)}["'](?![^>]*hreflang=)[^>]*>`,
      "i",
    );
  }
  const tag = hreflang
    ? `<link rel="${rel}" hreflang="${escapeHtml(hreflang)}" href="${escapeHtml(href)}" />`
    : `<link rel="${rel}" href="${escapeHtml(href)}" />`;
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`);
}

function staticCrawlerHtml(path, meta) {
  const h1 = escapeHtml(meta.h1 || meta.title);
  const desc = escapeHtml(meta.description || "");

  if (path === "/deals") {
    return `<div id="root">
      <main>
        <h1>${h1}</h1>
        <p>Verified promo codes and partner discounts on AI tools - video, voice, writing, and more. Updated regularly on AI Discov with clear affiliate disclosure.</p>
        <p>Affiliate disclosure: some links are partner links. If you buy through them, AI Discov may earn a commission at no extra cost to you. Offers can change; always confirm on the vendor site.</p>
        <h2>Featured AI deal</h2>
        <article>
          <h3>Higgsfield AI</h3>
          <p>Upgrade offer through 22 December 2026: up to 70% off plus unlimited Anime Studio for up to 14 days. Confirm the live countdown and checkout price.</p>
          <p><a href="https://higgsfield.ai?fpr=aidiscov-e700b5" rel="sponsored noopener noreferrer">Get Higgsfield deal</a></p>
        </article>
        <h2>All AI deals</h2>
        <ul>
          <li>
            <h3>Higgsfield AI</h3>
            <p>AI video · Freemium · up to −70%. Upgrade offer listed through 22 December 2026.</p>
            <p><a href="https://higgsfield.ai?fpr=aidiscov-e700b5" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
          <li>
            <h3>ElevenLabs</h3>
            <p>AI voice · Freemium. First-month promo through 29 December 2026: Starter $1 then $6/mo, Creator $11 then $22/mo.</p>
            <p><a href="https://try.elevenlabs.io/svxp5cd3i356" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
          <li>
            <h3>ElevenCreative</h3>
            <p>AI voice · Freemium. Same ElevenLabs first-month promo on eligible plans, listed through 29 December 2026.</p>
            <p><a href="https://try.elevenlabs.io/svxp5cd3i356" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
          <li>
            <h3>ElevenAgents</h3>
            <p>AI voice · Freemium. Agents plans list Starter $1 first month then $6/mo, through 29 December 2026.</p>
            <p><a href="https://try.elevenlabs.io/svxp5cd3i356" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
          <li>
            <h3>ElevenAPI</h3>
            <p>AI voice · Freemium. Self-serve API plans list Starter $1 first month then $6, Creator $11 first month then $22.</p>
            <p><a href="https://try.elevenlabs.io/svxp5cd3i356" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
          <li>
            <h3>Murf AI</h3>
            <p>AI voice · Freemium. Free Studio start, Creator listed at $19/mo, API trial with $10 credits. Confirm current plans on Murf.</p>
            <p><a href="https://get.murf.ai/z72xb1oikg7m" rel="sponsored noopener noreferrer">Get deal</a></p>
          </li>
        </ul>
        <h2>AI deals FAQ</h2>
        <h3>What is AI Discov Deals?</h3>
        <p>A curated list of AI tool discounts, trials, and partner offers. Each deal shows the tool, pricing model, any promo code, and a tracked link to the vendor.</p>
        <h3>Are these AI deals verified?</h3>
        <p>We mark deals Verified when the partner link or promo terms were checked on our side. Offers can still change on the vendor site - always confirm price and eligibility at checkout.</p>
        <h3>Does AI Discov earn money from these deals?</h3>
        <p>Sometimes. Some links are affiliate links: if you subscribe, the maker may pay us a commission without changing the price you pay. That is disclosed on this page.</p>
        <h3>How do I use an AI promo code?</h3>
        <p>Copy the code on the deal card, open Get deal, pick the plan the offer applies to, then paste the code at checkout. Link-only deals apply the offer when you land via the partner URL.</p>
        <p>Browse the full catalog on <a href="/explore">Explore</a> or product updates on <a href="/latest">Latest</a>.</p>
      </main>
    </div>`;
  }

  if (path === "/") {
    return `<div id="root">
      <main>
        <h1>${h1}</h1>
        <p>${desc}</p>
        <p>AI Discov helps you discover, compare, and track AI tools, models, APIs, and agents. Describe a job, get matched tools with reasons, or browse Top 10 lists by category.</p>
        <h2>Browse AI Discov</h2>
        <ul>
          <li><a href="/explore">Explore</a> - full AI solution catalog with filters</li>
          <li><a href="/latest">Latest</a> - AI product updates and releases</li>
          <li><a href="/learn">Learning Hub</a> - short AI training lessons</li>
          <li><a href="/news">News</a> - industry briefings</li>
          <li><a href="/deals">Deals</a> - promo codes and partner discounts</li>
          <li><a href="/compare">Compare</a> - side-by-side tool comparison</li>
        </ul>
        <h2>Popular tool listings</h2>
        <ul>
          <li><a href="/tools/quillbot">QuillBot pricing, free plan and alternatives</a></li>
          <li><a href="/tools/google-colab">Google Colab pricing, free GPU and API</a></li>
          <li><a href="/tools/semantic-scholar">Semantic Scholar API, pricing and alternatives</a></li>
        </ul>
      </main>
    </div>`;
  }

  if (path === "/explore") {
    return `<div id="root">
      <main>
        <h1>${h1}</h1>
        <p>${desc}</p>
        <p>Scan the AI Discov catalog - filter by category, pricing, API access, open source, and local tools until the signal is clear. Each listing includes summary, evidence level, and verification status.</p>
        <p>Also see <a href="/deals">AI Deals</a>, <a href="/latest">Latest updates</a>, and <a href="/compare">Compare</a>.</p>
      </main>
    </div>`;
  }

  if (path === "/learn") {
    return learnHubCrawlerHtml();
  }

  if (path === "/latest" || path === "/news" || path === "/compare" || path === "/legal") {
    return `<div id="root">
      <main>
        <h1>${h1}</h1>
        <p>${desc}</p>
        <p>Part of AI Discov - discover the right AI solution for your use case. Continue to <a href="/explore">Explore</a> or <a href="/deals">Deals</a>.</p>
      </main>
    </div>`;
  }

  return `<div id="root">
    <main>
      <h1>${h1}</h1>
      <p>${desc}</p>
    </main>
  </div>`;
}

function crawlerRootHtml(path, meta, catalog) {
  if (path.startsWith("/tools/")) {
    const slug = path.slice("/tools/".length);
    const tool = catalog.tools.get(slug);
    if (tool) {
      return toolCrawlerHtml(tool, {
        categoryName: tool.categories[0],
        categorySlug: tool.categorySlugs[0],
        alternatives: tool.alternatives,
      });
    }
  }

  if (path.startsWith("/latest/")) {
    const item = catalog.latest.get(path.slice("/latest/".length));
    if (item) return latestCrawlerHtml(item);
  }

  if (path.startsWith("/learn/")) {
    const lesson = lessonBySlug(path.slice("/learn/".length));
    if (lesson) return learnCrawlerHtml(lesson);
  }

  if (path.startsWith("/categories/")) {
    const slug = path.slice("/categories/".length);
    const category = catalog.categories.get(slug) || {
      name: meta.h1,
      description: meta.description,
    };
    const tools = [...catalog.tools.values()]
      .filter((tool) => tool.categorySlugs.includes(slug))
      .sort((a, b) => a.name.localeCompare(b.name));
    return categoryCrawlerHtml(category, tools);
  }

  return staticCrawlerHtml(path, meta);
}

function applySeo(html, meta, image, path, catalog) {
  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  out = upsertMeta(out, { name: "description" }, meta.description);
  out = upsertMeta(out, { name: "robots" }, "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  out = upsertMeta(out, { property: "og:title" }, meta.title);
  out = upsertMeta(out, { property: "og:description" }, meta.description);
  out = upsertMeta(out, { property: "og:type" }, meta.ogType || "website");
  out = upsertMeta(out, { property: "og:url" }, meta.url);
  out = upsertMeta(out, { property: "og:image" }, image);
  out = upsertMeta(out, { name: "twitter:card" }, "summary_large_image");
  out = upsertMeta(out, { name: "twitter:title" }, meta.title);
  out = upsertMeta(out, { name: "twitter:description" }, meta.description);
  out = upsertMeta(out, { name: "twitter:image" }, image);

  out = upsertLink(out, "canonical", meta.url);
  out = upsertLink(out, "alternate", meta.url, "en");
  out = upsertLink(out, "alternate", meta.url, "x-default");

  if (path.startsWith("/tools/")) {
    const slug = path.slice("/tools/".length);
    const tool = catalog.tools.get(slug);
    if (tool) {
      const graphs = toolJsonLdGraph(tool, slug, meta.url);
      const scripts = graphs
        .map(
          (graph) =>
            `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`,
        )
        .join("\n    ");
      out = out.replace(/<\/head>/i, `    ${scripts}\n  </head>`);
    }
  }

  if (path.startsWith("/latest/")) {
    const item = catalog.latest.get(path.slice("/latest/".length));
    if (item) {
      const graph = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: item.title,
        description: clipMetaDescription(item.summary || item.title, 155),
        datePublished: item.published_at,
        mainEntityOfPage: meta.url,
        url: meta.url,
      };
      out = out.replace(
        /<\/head>/i,
        `    <script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>\n  </head>`,
      );
    }
  }

  if (path.startsWith("/learn/")) {
    const lesson = lessonBySlug(path.slice("/learn/".length));
    if (lesson) {
      const graph = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: lesson.title,
        headline: lesson.title,
        description: clipMetaDescription(lesson.summary, 155),
        learningResourceType: "Lesson",
        educationalLevel: lesson.level,
        timeRequired: `PT${lesson.minutes}M`,
        dateModified: lesson.updatedAt,
        mainEntityOfPage: meta.url,
        url: meta.url,
      };
      out = out.replace(
        /<\/head>/i,
        `    <script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>\n  </head>`,
      );
    }
  }

  // Replace the whole #root block. Nested markup is allowed in the crawler HTML.
  out = out.replace(
    /<div id="root">[\s\S]*<\/div>(?=\s*<\/body>)/i,
    crawlerRootHtml(path, meta, catalog),
  );

  return out;
}

function distFileForPath(path) {
  if (path === "/") return join(ROOT, "dist", "index.html");
  const parts = path.replace(/^\//, "").split("/");
  return join(ROOT, "dist", ...parts, "index.html");
}

async function main() {
  if (!existsSync(distIndex)) {
    console.warn("[prerender] dist/index.html not found — run build first.");
    return;
  }
  if (!existsSync(sitemapPath)) {
    console.warn("[prerender] public/sitemap.xml not found — run sitemap first.");
    return;
  }

  const env = {
    ...loadEnvFile(join(ROOT, ".env.production")),
    ...loadEnvFile(join(ROOT, ".env")),
    ...process.env,
  };
  const base = siteBase(env);
  const image = `${base}/brand/aidiscov-og-home.jpg`;
  const template = readFileSync(distIndex, "utf8");
  const paths = pathsFromSitemap(readFileSync(sitemapPath, "utf8"));
  if (!paths.includes("/")) paths.unshift("/");

  const catalog = await loadCatalog(env);
  let written = 0;

  for (const path of paths) {
    let meta = defaultMeta(path, base);
    if (path.startsWith("/tools/")) {
      const slug = path.slice("/tools/".length);
      const tool = catalog.tools.get(slug);
      if (tool?.name) {
        meta = {
          title: toolPageTitle(tool),
          description: toolMetaDescription(tool),
          h1: tool.name,
          url: meta.url,
          ogType: "website",
        };
      }
    }
    if (path.startsWith("/latest/")) {
      const item = catalog.latest.get(path.slice("/latest/".length));
      if (item?.title) {
        meta = {
          title: latestPageTitle(item.title),
          description: clipMetaDescription(item.summary || item.title, 155),
          h1: item.title,
          url: meta.url,
          ogType: "article",
        };
      }
    }
    if (path.startsWith("/learn/")) {
      const lesson = lessonBySlug(path.slice("/learn/".length));
      if (lesson?.title) {
        meta = {
          title: learnPageTitle(lesson.title),
          description: clipMetaDescription(lesson.summary, 155),
          h1: lesson.title,
          url: meta.url,
          ogType: "article",
        };
      }
    }
    if (path.startsWith("/categories/")) {
      const category = catalog.categories.get(path.slice("/categories/".length));
      if (category?.name) {
        meta = {
          title: categoryPageTitle(category.name),
          description: clipMetaDescription(
            category.description?.trim() ||
              `Browse verified AI solutions in the ${category.name} category.`,
            155,
          ),
          h1: category.name,
          url: meta.url,
          ogType: "website",
        };
      }
    }

    const html = applySeo(template, meta, image, path, catalog);
    const outFile = distFileForPath(path);
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, html, "utf8");
    written += 1;
  }

  console.log(`[prerender] Wrote SEO HTML for ${written} routes under dist/`);
}

main().catch((err) => {
  console.error("[prerender]", err);
  process.exitCode = 1;
});
