import { describe, expect, it } from "vitest";
import {
  clipMetaDescription,
  latestPageTitle,
  toolCrawlerHtml,
  toolMetaDescription,
  toolPageTitle,
} from "@/lib/seo-copy.mjs";

describe("SEO copy", () => {
  it("uses comparison intent for high-impression tool pages", () => {
    expect(toolPageTitle({ slug: "quillbot", name: "QuillBot" })).toBe(
      "QuillBot pricing, free plan & alternatives | AI Discov",
    );
    expect(toolPageTitle({ slug: "google-colab", name: "Google Colab" })).toBe(
      "Google Colab pricing, free GPU & API | AI Discov",
    );
    expect(toolPageTitle({ slug: "semantic-scholar", name: "Semantic Scholar" })).toBe(
      "Semantic Scholar API, pricing & alternatives | AI Discov",
    );
  });

  it("keeps titles within 60 characters", () => {
    const title = toolPageTitle({
      slug: "very-long-tool",
      name: "Extremely Long Artificial Intelligence Platform Name",
      pricingModel: "Freemium",
      apiAvailable: true,
    });
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title.endsWith("| AI Discov")).toBe(true);
  });

  it("writes intent-matched descriptions with pricing first", () => {
    const description = toolMetaDescription({
      slug: "quillbot",
      name: "QuillBot",
      summary:
        "AI writing assistant for paraphrasing, grammar checking, summarization, AI detection, image generation, and document creation.",
      pricingModel: "Freemium",
      price: "Free / Premium",
      apiAvailable: false,
    });
    expect(description.startsWith("QuillBot pricing: Free / Premium.")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("clips descriptions on a word boundary", () => {
    const clipped = clipMetaDescription(
      "AI-powered academic search over 200M+ papers with a free Academic Graph Recommendations Datasets API for authors citations embeds",
      80,
    );
    expect(clipped.endsWith("…")).toBe(true);
    expect(clipped.includes("embed")).toBe(false);
  });

  it("uses the article headline for latest titles", () => {
    expect(latestPageTitle("Google Colab API and hosted MCP endpoint")).toContain(
      "Google Colab API",
    );
    expect(
      latestPageTitle("Google Colab launches API and hosted MCP endpoint for agents"),
    ).toBe("Google Colab launches API and hosted MCP endpoint for agents");
  });

  it("renders a real tool H1 and FAQ in crawler HTML", () => {
    const html = toolCrawlerHtml({
      name: "QuillBot",
      slug: "quillbot",
      summary: "AI writing assistant for paraphrasing.",
      description: "AI writing assistant for paraphrasing.",
      pricingModel: "Freemium",
      apiAvailable: false,
      publisher: "QuillBot",
      url: "https://quillbot.com",
    });
    expect(html).toContain("<h1>QuillBot</h1>");
    expect(html).not.toContain("<h1>QuillBot pricing");
    expect(html).toContain("QuillBot FAQ");
    expect(html).toContain("not the official QuillBot website");
  });
});
