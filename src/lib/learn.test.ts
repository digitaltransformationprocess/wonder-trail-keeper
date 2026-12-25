import { describe, expect, it } from "vitest";
import {
  LEARN_LESSONS,
  learnCrawlerHtml,
  learnHubCrawlerHtml,
  lessonBySlug,
  lessonsForTrack,
  nextLesson,
} from "@/lib/learn";

describe("Learning Hub", () => {
  it("keeps unique lesson slugs and a next lesson until the last one", () => {
    const slugs = LEARN_LESSONS.map((lesson) => lesson.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(lessonBySlug("prompting-fundamentals")?.title).toMatch(/Prompting/);
    expect(nextLesson("how-to-choose-an-ai-tool")?.slug).toBe("prompting-fundamentals");
    expect(nextLesson("using-ai-at-work-safely")?.slug).toBe("use-ai-tips-on-a-real-job");
    expect(nextLesson("use-ai-tips-on-a-real-job")).toBeUndefined();
    expect(lessonBySlug("use-ai-tips-on-a-real-job")?.body).toContain(
      "https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/",
    );
  });

  it("filters lessons by track and writes crawler HTML", () => {
    expect(lessonsForTrack("foundations").every((lesson) => lesson.track === "foundations")).toBe(
      true,
    );
    expect(learnHubCrawlerHtml()).toContain("<h1>Learning Hub</h1>");
    const lesson = lessonBySlug("rag-for-beginners");
    expect(lesson).toBeTruthy();
    expect(learnCrawlerHtml(lesson!)).toContain("<h1>RAG for beginners");
    expect(learnCrawlerHtml(lesson!)).toContain("/learn/rag-for-beginners.svg");
    expect(learnCrawlerHtml(lesson!)).toContain("RAG in four steps");
  });

  it("gives every lesson an image and a schema", () => {
    for (const lesson of LEARN_LESSONS) {
      expect(lesson.image.src).toMatch(/^\/learn\/.+\.svg$/);
      expect(lesson.schema.steps.length).toBeGreaterThan(2);
    }
  });
});
