import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Clock3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BlogContent } from "@/components/BlogContent";
import { LearnLessonVisuals } from "@/components/LearnSchema";
import { SiteShell } from "@/components/SiteShell";
import {
  learnLevelLabel,
  learnPageTitle,
  learnTrackLabel,
  lessonBySlug,
  nextLesson,
} from "@/lib/learn";
import { fadeUp, staggerChildren } from "@/lib/motion";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  clipMetaDescription,
  mergeHead,
  pageSeo,
} from "@/lib/seo";

export const Route = createFileRoute("/learn/$slug")({
  loader: ({ params }) => {
    const lesson = lessonBySlug(params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData, params }) => {
    const lesson = loaderData?.lesson;
    if (!lesson) return {};
    const title = learnPageTitle(lesson.title);
    const description = clipMetaDescription(lesson.summary, 155);
    return mergeHead(
      {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: title },
          { name: "twitter:description", content: description },
        ],
      },
      pageSeo({
        path: `/learn/${params.slug}`,
        ogType: "article",
        jsonLd: [
          {
            ...articleJsonLd({
              title: lesson.title,
              description,
              path: `/learn/${params.slug}`,
              publishedAt: lesson.updatedAt,
            }),
            "@type": "LearningResource",
            learningResourceType: "Lesson",
            educationalLevel: learnLevelLabel(lesson.level),
            timeRequired: `PT${lesson.minutes}M`,
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Learning Hub", path: "/learn" },
            { name: lesson.title, path: `/learn/${params.slug}` },
          ]),
        ],
      }),
    );
  },
  notFoundComponent: () => (
    <SiteShell>
      <p className="text-muted-foreground">
        Lesson not found.{" "}
        <Link to="/learn" className="text-primary">
          Back to Learning Hub
        </Link>
      </p>
    </SiteShell>
  ),
  component: LessonPage,
});

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function LessonPage() {
  const { lesson } = Route.useLoaderData();
  const reduce = useReducedMotion();
  const upcoming = nextLesson(lesson.slug);
  const related = lesson.relatedSlugs
    .map((slug) => lessonBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <SiteShell>
      <motion.article
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={staggerChildren}
        className="relative mx-auto max-w-3xl"
      >
        <motion.nav
          variants={fadeUp}
          className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link to="/learn" className="transition-apple hover:text-primary">
            Learning Hub
          </Link>
          <span aria-hidden>/</span>
          <span className="rounded-full bg-fill px-2.5 py-0.5 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-foreground/80">
            {learnTrackLabel(lesson.track)}
          </span>
        </motion.nav>

        <motion.h1
          variants={fadeUp}
          className="type-display text-clarity mt-5 text-[clamp(1.9rem,4.5vw,3.15rem)] leading-[1.08] text-balance"
        >
          {lesson.title}
        </motion.h1>

        <motion.div
          variants={fadeUp}
          className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.875rem] text-muted-foreground"
        >
          <span>{learnLevelLabel(lesson.level)}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 opacity-70" aria-hidden />
            {lesson.minutes} min
          </span>
          <time dateTime={lesson.updatedAt}>Updated {formatDate(lesson.updatedAt)}</time>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="type-body mt-8 max-w-[62ch] text-[1.125rem] leading-[1.7] text-pretty text-foreground/90 md:text-[1.2rem]"
        >
          {lesson.summary}
        </motion.p>

        <motion.section
          variants={fadeUp}
          className="mt-8 rounded-3xl border hairline bg-fill/30 px-5 py-5"
          aria-labelledby="lesson-outcomes"
        >
          <h2
            id="lesson-outcomes"
            className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-foreground"
          >
            What you will learn
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[0.975rem] leading-7 text-foreground/90">
            {lesson.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </motion.section>

        <motion.div variants={fadeUp} className="mt-8">
          <LearnLessonVisuals lesson={lesson} />
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 max-w-[62ch]">
          <BlogContent content={lesson.body} />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center gap-3 border-t hairline pt-8"
        >
          {upcoming ? (
            <Link
              to="/learn/$slug"
              params={{ slug: upcoming.slug }}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[0.875rem] font-medium text-primary-foreground transition-apple hover:brightness-110"
            >
              Next: {upcoming.title}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          ) : null}
          <Link
            to="/learn"
            className="rounded-full px-5 py-2.5 text-[0.875rem] text-muted-foreground transition-apple hover:text-foreground"
          >
            All lessons
          </Link>
        </motion.div>

        {related.length ? (
          <motion.section variants={fadeUp} className="mt-10" aria-labelledby="related-lessons">
            <h2 id="related-lessons" className="type-title text-[1.05rem] tracking-[-0.02em]">
              Related lessons
            </h2>
            <ul className="mt-4 grid gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/learn/$slug"
                    params={{ slug: item.slug }}
                    className="glass block rounded-2xl px-4 py-3 text-[0.9375rem] transition-apple hover:bg-fill/40"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.section>
        ) : null}
      </motion.article>
    </SiteShell>
  );
}
