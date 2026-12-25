export type DealPricing = "free" | "freemium" | "trial" | "paid";

export type DealCategory =
  | "video"
  | "image"
  | "writing"
  | "productivity"
  | "coding"
  | "audio"
  | "marketing"
  | "education"
  | "other";

export type DealOfferType = "discount" | "trial" | "partner" | "code";

export interface Deal {
  id: string;
  name: string;
  slug: string;
  summary: string;
  pricing: DealPricing;
  category: DealCategory;
  offerType: DealOfferType;
  /** Short feature chips shown on the deal card */
  features: string[];
  /** Percent off when known (0–100). Link-only deals can omit. */
  discountPercent?: number;
  /** Promo / coupon code; omit when the discount is applied via affiliate link only. */
  code?: string;
  /** Affiliate or tracked offer URL */
  offerUrl: string;
  /** Optional catalog tool slug for deep link */
  toolSlug?: string;
  logoUrl?: string;
  verified?: boolean;
  /** ISO date the deal was last checked */
  updatedAt: string;
  /** Optional expiry (ISO date); omit if ongoing */
  expiresAt?: string;
  notes?: string;
  /** Spotlight on /deals (mobile + desktop) */
  featured?: boolean;
}

export const DEAL_PRICING_LABELS: Record<DealPricing, string> = {
  free: "Free",
  freemium: "Freemium",
  trial: "Free trial",
  paid: "Paid",
};

export const DEAL_CATEGORY_LABELS: Record<DealCategory, string> = {
  video: "AI Video Generation",
  image: "AI Image Generation",
  writing: "AI Writing",
  productivity: "Productivity",
  coding: "AI Coding",
  audio: "AI Voice & Audio",
  marketing: "AI Marketing",
  education: "AI Courses",
  other: "Other",
};

export const DEAL_OFFER_TYPE_LABELS: Record<DealOfferType, string> = {
  discount: "Discount",
  trial: "Free trial",
  partner: "Partner offer",
  code: "Promo code",
};

/** Curated deals — expand as affiliate partnerships are approved. */
export const DEALS: Deal[] = [
  {
    id: "higgsfield",
    name: "Higgsfield AI",
    slug: "higgsfield",
    summary:
      "Upgrade offer through 22 Dec: up to 70% off plus unlimited Anime Studio for up to 14 days.",
    pricing: "freemium",
    category: "video",
    offerType: "discount",
    features: ["Up to 70% off", "Anime Studio", "Ends 22 Dec"],
    discountPercent: 70,
    offerUrl: "https://higgsfield.ai?fpr=aidiscov-e700b5",
    toolSlug: "higgsfield",
    logoUrl: "https://www.google.com/s2/favicons?domain=higgsfield.ai&sz=128",
    verified: true,
    featured: true,
    updatedAt: "2026-12-21",
    expiresAt: "2026-12-22",
    notes:
      "Higgsfield winter unlimited sale: 70% off upgrades and unlimited Anime Studio, listed from 18 Dec 00:00 UTC to 23 Dec 00:00 UTC. Confirm the live countdown and checkout price.",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    slug: "elevenlabs",
    summary:
      "First-month promo through 29 Dec: Starter $1 then $6/mo, Creator $11 then $22/mo.",
    pricing: "freemium",
    category: "audio",
    offerType: "discount",
    features: ["Starter $1 first month", "Creator $11 first month", "Ends 29 Dec"],
    offerUrl: "https://try.elevenlabs.io/svxp5cd3i356",
    toolSlug: "elevenlabs",
    logoUrl: "https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128",
    verified: true,
    updatedAt: "2026-12-21",
    expiresAt: "2026-12-29",
    notes:
      "ElevenLabs pricing: first month for $1 banner, ends December 29. Starter $1 then $6; Creator $11 then $22. First-month offers can be used once. Partner link still applies.",
  },
  {
    id: "elevencreative",
    name: "ElevenCreative",
    slug: "elevencreative",
    summary:
      "TTS, cloning, and dubbing workspace. Eligible plans: Starter $1 first month, Creator $11 first month, through 29 Dec.",
    pricing: "freemium",
    category: "audio",
    offerType: "discount",
    features: ["Text to Speech", "Voice cloning", "Ends 29 Dec"],
    offerUrl: "https://try.elevenlabs.io/svxp5cd3i356",
    toolSlug: "elevencreative",
    logoUrl: "https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128",
    verified: true,
    updatedAt: "2026-12-21",
    expiresAt: "2026-12-29",
    notes:
      "Same ElevenLabs first-month offer and partner link. Confirm plan eligibility on ElevenLabs before paying.",
  },
  {
    id: "elevenagents",
    name: "ElevenAgents",
    slug: "elevenagents",
    summary:
      "Voice agents for support and sales. Agents plans list the same first-month promo: Starter $1 then $6/mo, through 29 Dec.",
    pricing: "freemium",
    category: "audio",
    offerType: "discount",
    features: ["Voice agents", "Starter $1 first month", "Ends 29 Dec"],
    offerUrl: "https://try.elevenlabs.io/svxp5cd3i356",
    toolSlug: "elevenagents",
    logoUrl: "https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128",
    verified: true,
    updatedAt: "2026-12-21",
    expiresAt: "2026-12-29",
    notes:
      "ElevenAgents pricing page shows Starter $1 first month then $6, Creator $11 then $22. Confirm eligibility at checkout.",
  },
  {
    id: "elevenapi",
    name: "ElevenAPI",
    slug: "elevenapi",
    summary:
      "Voice API for apps and products. Self-serve plans list Starter $1 first month then $6, and Creator $11 first month then $22.",
    pricing: "freemium",
    category: "audio",
    offerType: "discount",
    features: ["Voice API", "Starter $1 first month", "Developer SDKs"],
    offerUrl: "https://try.elevenlabs.io/svxp5cd3i356",
    toolSlug: "elevenapi",
    logoUrl: "https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=128",
    verified: true,
    updatedAt: "2026-12-21",
    expiresAt: "2026-12-29",
    notes:
      "ElevenAPI pricing lists Starter $6 with first month $1 and Creator $22 with first month $11. Confirm plan limits on ElevenLabs.",
  },
  {
    id: "murf",
    name: "Murf AI",
    slug: "murf",
    summary:
      "Studio TTS, dubbing, and voice APIs. Free Studio start; Creator listed at $19/mo; API trial includes $10 credits.",
    pricing: "freemium",
    category: "audio",
    offerType: "partner",
    features: ["Studio TTS", "Voice agents", "Dubbing", "$10 API credits"],
    offerUrl: "https://get.murf.ai/z72xb1oikg7m",
    toolSlug: "murf",
    logoUrl: "https://www.google.com/s2/favicons?domain=murf.ai&sz=128",
    verified: true,
    updatedAt: "2026-12-21",
    notes:
      "Partner link still redirects to Murf. Pricing page: free Studio, Creator $19/mo, Business $66/mo, API free trial with $10 credits. A yearly Save 33% badge is shown, but listed yearly totals matched 12x monthly, so no percent-off is claimed.",
  },
];

export const DEALS_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "What is AI Discov Deals?",
    a: "A curated list of AI tool discounts, trials, and partner offers. Each deal shows the tool, pricing model, any promo code, and a tracked link to the vendor.",
  },
  {
    q: "Are these AI deals verified?",
    a: "We mark deals Verified when the partner link or promo terms were checked on our side. Offers can still change on the vendor site — always confirm price and eligibility at checkout.",
  },
  {
    q: "Does AI Discov earn money from these deals?",
    a: "Sometimes. Some links are affiliate links: if you subscribe, the maker may pay us a commission without changing the price you pay. That is disclosed on this page.",
  },
  {
    q: "How do I use an AI promo code?",
    a: "Copy the code on the deal card, open Get deal, pick the plan the offer applies to, then paste the code at checkout. Link-only deals apply the offer when you land via the partner URL.",
  },
];

export function isDealActive(deal: Deal, today = new Date()): boolean {
  if (!deal.expiresAt) return true;
  return deal.expiresAt.slice(0, 10) >= today.toISOString().slice(0, 10);
}

export function activeDeals(deals: Deal[] = DEALS, today = new Date()): Deal[] {
  return deals.filter((deal) => isDealActive(deal, today));
}

export function featuredDeal(deals: Deal[] = activeDeals()): Deal | undefined {
  return deals.find((d) => d.featured) ?? [...deals].sort(
    (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0),
  )[0];
}

/** Active deal for a catalog tool page, if any. */
export function dealForToolSlug(toolSlug: string, deals: Deal[] = activeDeals()): Deal | undefined {
  const key = toolSlug.trim().toLowerCase();
  if (!key) return undefined;
  return deals.find((d) => d.toolSlug?.toLowerCase() === key || d.slug.toLowerCase() === key);
}

export function maxDealDiscount(deals: Deal[] = activeDeals()): number {
  return deals.reduce((max, d) => Math.max(max, d.discountPercent ?? 0), 0);
}

export function formatDealDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function filterDeals(
  deals: Deal[],
  opts: {
    q?: string;
    pricing?: DealPricing | "all";
    category?: DealCategory | "all";
    sort?: "discount" | "alpha" | "code";
  },
): Deal[] {
  const q = opts.q?.trim().toLowerCase() ?? "";
  let list = deals.filter((d) => {
    if (opts.pricing && opts.pricing !== "all" && d.pricing !== opts.pricing) return false;
    if (opts.category && opts.category !== "all" && d.category !== opts.category) return false;
    if (!q) return true;
    const hay = `${d.name} ${d.summary} ${d.code ?? ""} ${d.category} ${d.features.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const sort = opts.sort ?? "discount";
  list = [...list].sort((a, b) => {
    if (sort === "alpha") return a.name.localeCompare(b.name);
    if (sort === "code") {
      const ac = a.code ? 0 : 1;
      const bc = b.code ? 0 : 1;
      if (ac !== bc) return ac - bc;
      return (b.discountPercent ?? 0) - (a.discountPercent ?? 0);
    }
    return (b.discountPercent ?? 0) - (a.discountPercent ?? 0) || a.name.localeCompare(b.name);
  });

  return list;
}

export function dealsUpdatedLabel(deals: Deal[]): string {
  const latest = deals
    .map((d) => d.updatedAt)
    .sort()
    .at(-1);
  if (!latest) return "—";
  return new Date(latest).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
