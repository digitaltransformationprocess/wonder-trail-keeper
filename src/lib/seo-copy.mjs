/** Shared SERP copy + crawler HTML. Keep in sync with app SEO helpers. */

export const TITLE_SUFFIX = " | AI Discov";

/** High-impression pages: match comparison intent, not the official brand query. */
const TOOL_TITLE_OVERRIDES = {
  "semantic-scholar": "Semantic Scholar API, pricing & alternatives",
  "google-colab": "Google Colab pricing, free GPU & API",
  quillbot: "QuillBot pricing, free plan & alternatives",
  "brisk-teaching": "Brisk Teaching pricing & alternatives",
  openevidence: "OpenEvidence pricing & alternatives",
  "bloomberg-terminal": "Bloomberg Terminal pricing & alternatives",
  speechify: "Speechify pricing, free plan & alternatives",
  "deepl-write": "DeepL Write pricing & alternatives",
  "voice-ai": "Voice.ai pricing, free plan & alternatives",
};

export function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function clipMetaDescription(text, max = 155) {
  const t = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!t) return "";
  if (t.length <= max) return t;
  const budget = max - 1;
  const slice = t.slice(0, budget);
  const sp = slice.lastIndexOf(" ");
  const base = sp > Math.floor(budget * 0.55) ? slice.slice(0, sp) : slice;
  return `${base.replace(/[,:;.–—-]\s*$/u, "").trimEnd()}…`;
}

function fitTitle(candidates, suffix = TITLE_SUFFIX) {
  for (const candidate of candidates) {
    const full = `${candidate}${suffix}`;
    if (full.length <= 60) return full;
  }
  const fallback = String(candidates[candidates.length - 1] || "AI Discov");
  const maxName = Math.max(8, 60 - suffix.length - 1);
  return `${fallback.slice(0, maxName)}…${suffix}`;
}

function asTool(input) {
  if (typeof input === "string") return { name: input };
  return input && typeof input === "object" ? input : { name: "AI tool" };
}

function isFreeish(pricingModel) {
  return /^(Free|Freemium|Open source)$/i.test(String(pricingModel || ""));
}

function usablePrice(price) {
  const value = String(price || "").trim();
  if (!value || /to verify|not disclosed|n\/a/i.test(value)) return "";
  return value;
}

export function toolPageTitle(input) {
  const tool = asTool(input);
  const name = String(tool.name || "AI tool").trim() || "AI tool";
  const override = tool.slug ? TOOL_TITLE_OVERRIDES[tool.slug] : "";
  const candidates = [];
  if (override) candidates.push(override);
  if (isFreeish(tool.pricingModel) && tool.apiAvailable === true) {
    candidates.push(`${name} pricing, free plan & API`);
  }
  if (isFreeish(tool.pricingModel)) {
    candidates.push(`${name} pricing, free plan & alternatives`);
  }
  if (tool.apiAvailable === true) {
    candidates.push(`${name} pricing, API & alternatives`);
  }
  candidates.push(`${name} pricing & alternatives`);
  candidates.push(`${name} overview`);
  candidates.push(name);
  return fitTitle(candidates);
}

export function toolMetaDescription(input) {
  const tool = asTool(input);
  const name = String(tool.name || "This tool").trim() || "This tool";
  const summary = String(tool.summary || tool.description || "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.]+$/, "");
  const pricing =
    tool.pricingModel && tool.pricingModel !== "Not disclosed" ? String(tool.pricingModel) : "";
  const price = usablePrice(tool.price);
  const priceBit = price || pricing;
  const parts = [];
  if (tool.slug === "semantic-scholar") {
    parts.push("Semantic Scholar API and pricing");
  } else if (priceBit) {
    parts.push(`${name} pricing: ${priceBit}`);
  } else {
    parts.push(`${name} pricing and alternatives`);
  }
  if (summary) parts.push(summary);
  if (tool.apiAvailable === true && tool.slug !== "semantic-scholar") {
    parts.push("API available");
  }
  parts.push("Alternatives on AI Discov");
  return clipMetaDescription(`${parts.join(". ")}.`, 155);
}

export function latestPageTitle(title) {
  const headline = String(title || "AI update").replace(/\s+/g, " ").trim() || "AI update";
  const branded = `${headline}${TITLE_SUFFIX}`;
  if (branded.length <= 65) return branded;
  return headline;
}

export function categoryPageTitle(name) {
  const label = String(name || "Category").trim() || "Category";
  return fitTitle([`${label} AI tools`, `${label} tools`, label]);
}

export function plainTextFromMarkdown(md) {
  return String(md || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>#-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function toolFaqItems(input) {
  const tool = asTool(input);
  const name = String(tool.name || "This tool").trim() || "This tool";
  const price = usablePrice(tool.price);
  const apiText =
    tool.apiAvailable === true
      ? `Yes. ${name} lists an API as available${tool.apiDocsUrl ? ` (docs: ${tool.apiDocsUrl})` : ""}.`
      : tool.apiAvailable === false
        ? `No API is listed as available for ${name} on AI Discov.`
        : `API availability for ${name} is not disclosed on AI Discov.`;

  const faqs = [
    {
      q: `What is ${name}?`,
      a:
        String(tool.summary || "").trim() ||
        `${name} is an AI ${tool.type || "solution"} from ${tool.publisher || "its publisher"}, listed on AI Discov.`,
    },
    {
      q: `How much does ${name} cost?`,
      a: price
        ? `${name} is listed as ${tool.pricingModel || "Not disclosed"} (${price}) on AI Discov. Confirm current pricing on the official site.`
        : `${name} is listed as ${tool.pricingModel || "Not disclosed"} on AI Discov. Confirm current pricing on the official site.`,
    },
    {
      q: `Does ${name} have an API?`,
      a: apiText,
    },
    {
      q: `Is ${name} open source?`,
      a: tool.openSource
        ? `Yes. ${name} is listed as open source${tool.license?.trim() ? ` (${tool.license.trim()})` : ""}.`
        : `No. ${name} is not listed as open source on AI Discov.`,
    },
  ];

  if (Array.isArray(tool.audience) && tool.audience.length) {
    faqs.push({
      q: `Who is ${name} for?`,
      a: `${name} is geared toward ${tool.audience.join(", ")}.`,
    });
  }

  faqs.push({
    q: `Is this the official ${name} website?`,
    a: `No. This is an independent AI Discov listing with pricing notes, API status, and alternatives. Use the official website for the product itself.`,
  });

  return faqs;
}

function listItems(items) {
  return (items || [])
    .map((item) => String(item || "").trim())
    .filter(Boolean)
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
}

function paragraphs(text) {
  return String(text || "")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
}

export function toolCrawlerHtml(tool, extras = {}) {
  const name = String(tool.name || "AI tool").trim() || "AI tool";
  const summary = String(tool.summary || "").trim();
  const description = String(tool.description || "").trim();
  const publisher = String(tool.publisher || "").trim();
  const categoryName = extras.categoryName || tool.categories?.[0] || "";
  const categorySlug = extras.categorySlug || tool.categorySlugs?.[0] || "";
  const platforms = Array.isArray(tool.platforms) ? tool.platforms.filter(Boolean) : [];
  const alternatives = Array.isArray(extras.alternatives) ? extras.alternatives : [];
  const faqs = toolFaqItems(tool);
  const price = usablePrice(tool.price);
  const apiLabel =
    tool.apiAvailable === true ? "Yes" : tool.apiAvailable === false ? "No" : "Not disclosed";

  const crumbs = [
    `<a href="/">Home</a>`,
    categorySlug && categoryName
      ? `<a href="/categories/${escapeHtml(categorySlug)}">${escapeHtml(categoryName)}</a>`
      : `<a href="/explore">Explore</a>`,
    escapeHtml(name),
  ].join(" / ");

  const about =
    description && description !== summary
      ? paragraphs(description)
      : summary
        ? `<p>${escapeHtml(summary)}</p>`
        : `<p>${escapeHtml(name)} is listed on AI Discov with pricing, API status, and alternatives.</p>`;

  const altHtml = alternatives.length
    ? `<h2>Alternatives to ${escapeHtml(name)}</h2>
        <ul>${alternatives
          .slice(0, 6)
          .map(
            (alt) =>
              `<li><a href="/tools/${escapeHtml(alt.slug)}">${escapeHtml(alt.name || alt.slug)}</a></li>`,
          )
          .join("")}</ul>`
    : "";

  const official = tool.url
    ? `<p><a href="${escapeHtml(tool.url)}" rel="noopener noreferrer">Official ${escapeHtml(name)} website</a></p>`
    : "";

  return `<div id="root">
      <main>
        <nav aria-label="Breadcrumb">${crumbs}</nav>
        <h1>${escapeHtml(name)}</h1>
        <p>Independent ${escapeHtml(name)} listing on AI Discov, not the official ${escapeHtml(name)} website.${
          publisher ? ` Publisher: ${escapeHtml(publisher)}.` : ""
        }</p>
        ${summary ? `<p>${escapeHtml(summary)}</p>` : ""}
        <h2>What is ${escapeHtml(name)}?</h2>
        ${about}
        <h2>${escapeHtml(name)} pricing</h2>
        <p>${escapeHtml(name)} is listed as ${escapeHtml(tool.pricingModel || "Not disclosed")}${
          price ? ` (${escapeHtml(price)})` : ""
        } on AI Discov. Confirm current pricing on the official site.</p>
        <h2>Platforms and API</h2>
        <ul>
          <li>Platforms: ${escapeHtml(platforms.join(", ") || "To verify")}</li>
          <li>API: ${escapeHtml(apiLabel)}</li>
          <li>Open source: ${tool.openSource ? "Yes" : "No"}</li>
          <li>Local execution: ${tool.local ? "Possible" : "Cloud only"}</li>
        </ul>
        ${
          tool.strengths?.length
            ? `<h2>Strengths</h2><ul>${listItems(tool.strengths)}</ul>`
            : ""
        }
        ${tool.limits?.length ? `<h2>Limitations</h2><ul>${listItems(tool.limits)}</ul>` : ""}
        <h2>${escapeHtml(name)} FAQ</h2>
        ${faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join("")}
        ${altHtml}
        ${official}
        <p>Browse more tools in <a href="/explore">Explore</a>, compare options on <a href="/compare">Compare</a>, or see current offers on <a href="/deals">Deals</a>.</p>
      </main>
    </div>`;
}

export function latestCrawlerHtml(item) {
  const title = String(item.title || "AI update").trim() || "AI update";
  const summary = String(item.summary || "").trim();
  const body = plainTextFromMarkdown(item.body || "");
  const toolSlug = String(item.solution_slug || "").trim();
  const toolLabel = toolSlug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const source = String(item.source_url || "").trim();
  const date = String(item.published_at || "").slice(0, 10);

  return `<div id="root">
      <main>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/latest">Latest</a> / ${escapeHtml(title)}</nav>
        <h1>${escapeHtml(title)}</h1>
        ${date ? `<p>Published ${escapeHtml(date)} on AI Discov Latest.</p>` : ""}
        ${summary ? `<p>${escapeHtml(summary)}</p>` : ""}
        ${body && body !== summary ? `<p>${escapeHtml(body.slice(0, 1200))}</p>` : ""}
        ${
          toolSlug
            ? `<p>Related tool: <a href="/tools/${escapeHtml(toolSlug)}">${escapeHtml(toolLabel)}</a></p>`
            : ""
        }
        ${
          source
            ? `<p><a href="${escapeHtml(source)}" rel="noopener noreferrer">Original source</a></p>`
            : ""
        }
        <p>More product updates on <a href="/latest">Latest</a>.</p>
      </main>
    </div>`;
}

export function categoryCrawlerHtml(category, tools = []) {
  const name = String(category.name || "Category").trim() || "Category";
  const description =
    String(category.description || "").trim() ||
    `Verified AI solutions classified under ${name}.`;
  const links = tools
    .slice(0, 24)
    .map(
      (tool) =>
        `<li><a href="/tools/${escapeHtml(tool.slug)}">${escapeHtml(tool.name)}</a>${
          tool.summary ? ` - ${escapeHtml(clipMetaDescription(tool.summary, 110))}` : ""
        }</li>`,
    )
    .join("");

  return `<div id="root">
      <main>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/explore">Explore</a> / ${escapeHtml(name)}</nav>
        <h1>${escapeHtml(name)}</h1>
        <p>${escapeHtml(description)}</p>
        ${links ? `<h2>${escapeHtml(name)} tools</h2><ul>${links}</ul>` : ""}
        <p>See the full catalog on <a href="/explore">Explore</a>.</p>
      </main>
    </div>`;
}

export function toolJsonLdGraph(tool, slug, pageUrl) {
  const faqs = toolFaqItems(tool);
  const payload = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description || tool.summary,
    url: tool.url || pageUrl,
    mainEntityOfPage: pageUrl,
    applicationCategory: tool.categories?.[0] || tool.type || "Tool",
  };
  if (tool.pricingModel === "Free" || tool.pricingModel === "Open source") {
    payload.offers = { "@type": "Offer", price: "0", priceCurrency: "USD" };
    payload.isAccessibleForFree = true;
  } else if (usablePrice(tool.price)) {
    payload.offers = { "@type": "Offer", description: usablePrice(tool.price) };
  }

  return [
    payload,
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: pageUrl.replace(/\/tools\/.*$/, "/") },
        {
          "@type": "ListItem",
          position: 2,
          name: tool.name,
          item: pageUrl,
        },
      ],
    },
  ];
}
