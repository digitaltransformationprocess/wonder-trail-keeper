export type LearnTrackId = "foundations" | "practice" | "work";
export type LearnLevelId = "beginner" | "intermediate";

export type LearnTrack = {
  id: LearnTrackId;
  label: string;
};

export type LearnImage = {
  src: string;
  alt: string;
  caption: string;
};

export type LearnSchemaStep = {
  title: string;
  detail: string;
};

export type LearnSchema = {
  title: string;
  caption: string;
  layout: "flow" | "columns" | "decision";
  steps: LearnSchemaStep[];
};

export type LearnLesson = {
  slug: string;
  title: string;
  summary: string;
  track: LearnTrackId;
  level: LearnLevelId;
  minutes: number;
  order: number;
  updatedAt: string;
  outcomes: string[];
  relatedSlugs: string[];
  image: LearnImage;
  schema: LearnSchema;
  body: string;
};

export const LEARN_TRACKS: LearnTrack[];
export const LEARN_LEVELS: Record<LearnLevelId, string>;
export const LEARN_LESSONS: LearnLesson[];

export function learnTrackLabel(track: string): string;
export function learnLevelLabel(level: string): string;
export function lessonBySlug(slug: string): LearnLesson | undefined;
export function lessonsForTrack(track?: string): LearnLesson[];
export function nextLesson(slug: string): LearnLesson | undefined;
export function learnPageTitle(title: string): string;
export function learnHubCrawlerHtml(): string;
export function learnCrawlerHtml(lesson: LearnLesson): string;
