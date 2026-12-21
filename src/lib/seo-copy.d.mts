export const TITLE_SUFFIX: string;

export type ToolSeoInput = {
  slug?: string;
  name: string;
  publisher?: string;
  url?: string;
  type?: string;
  categories?: string[];
  categorySlugs?: string[];
  summary?: string;
  description?: string;
  pricingModel?: string;
  price?: string;
  platforms?: string[];
  apiAvailable?: boolean | null;
  apiDocsUrl?: string | null;
  license?: string | null;
  openSource?: boolean;
  local?: boolean;
  strengths?: string[];
  limits?: string[];
  audience?: string[];
};

export type FaqItem = { q: string; a: string };

export type LatestSeoItem = {
  title?: string;
  summary?: string;
  body?: string | null;
  published_at?: string;
  solution_slug?: string | null;
  source_url?: string | null;
};

export type CategorySeoItem = {
  name?: string;
  description?: string | null;
};

export type CategoryToolLink = {
  slug: string;
  name: string;
  summary?: string;
};

export type AlternativeLink = {
  slug: string;
  name?: string;
};

export function escapeHtml(text: string): string;
export function clipMetaDescription(text: string, max?: number): string;
export function toolPageTitle(input: string | ToolSeoInput): string;
export function toolMetaDescription(input: string | ToolSeoInput): string;
export function latestPageTitle(title: string): string;
export function categoryPageTitle(name: string): string;
export function plainTextFromMarkdown(md: string): string;
export function toolFaqItems(input: string | ToolSeoInput): FaqItem[];
export function toolCrawlerHtml(
  tool: ToolSeoInput,
  extras?: {
    categoryName?: string;
    categorySlug?: string;
    alternatives?: AlternativeLink[];
  },
): string;
export function latestCrawlerHtml(item: LatestSeoItem): string;
export function categoryCrawlerHtml(category: CategorySeoItem, tools?: CategoryToolLink[]): string;
export function toolJsonLdGraph(
  tool: ToolSeoInput,
  slug: string,
  pageUrl: string,
): Record<string, unknown>[];
