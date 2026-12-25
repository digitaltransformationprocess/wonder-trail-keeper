import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Clock3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { z } from "zod";
import { LearnSchemaPreview } from "@/components/LearnSchema";
import { SiteShell } from "@/components/SiteShell";
import {
  LEARN_TRACKS,
  learnLevelLabel,
  learnTrackLabel,
  lessonsForTrack,
  type LearnTrackId,
} from "@/lib/learn";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { mergeHead, pageSeo, SITE_NAME } from "@/lib/seo";

const trackOptions = ["all", ...LEARN_TRACKS.map((track) => track.id)] as const;

export const Route = createFileRoute("/learn")({
  validateSearch: z.object({
    track: z.enum(trackOptions).optional(),
  }),
  head: ({ match }) => {
    const filtered = Boolean(match.search.track && match.search.track !== "all");
    return mergeHead(
      {
        meta: [
          { title: `Learning Hub - AI training lessons | ${SITE_NAME}` },
          {
            name: "description",
            content:
              "Short AI training lessons: choose a tool, write better prompts, check answers, understand RAG and agents, use AI safely at work, and turn tip lists into a real workflow.",
          },
        ],
      },
      pageSeo(filtered ? { path: "/learn", noindex: true } : { path: "/learn" }),
    );
  },
  component: LearnLayout,
});

function LearnLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname !== "/learn" && pathname.startsWith("/learn/")) {
    return <Outlet />;
  }
  return <LearnHub />;
}

function LearnHub() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/learn" });
  const reduce = useReducedMotion();
  const activeTrack = (search.track ?? "all") as "all" | LearnTrackId;
  const lessons = lessonsForTrack(activeTrack);

  return (
    <SiteShell>
      <motion.div
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={staggerChildren}
        transition={{ staggerChildren: 0.03, delayChildren: 0 }}
      >
        <motion.p
          variants={fadeUp}
          className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-muted-foreground"
        >
          AI Discov
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="type-display text-clarity mt-2 text-[clamp(2.1rem,8vw,3.4rem)] leading-[1.05]"
        >
          Learning Hub
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-2xl text-[1.05rem] leading-7 text-muted-foreground text-pretty md:leading-8"
        >
          Short training lessons for real AI work. Each lesson has a goal, a practice task, and a
          checklist — not a news recap.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
          {[{ id: "all" as const, label: "All lessons" }, ...LEARN_TRACKS].map((track) => {
            const active = activeTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                className={`rounded-full px-3.5 py-1.5 text-[0.8125rem] transition-apple ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
                onClick={() =>
                  navigate({
                    search: () => (track.id === "all" ? {} : { track: track.id }),
                    replace: true,
                  })
                }
              >
                {track.label}
              </button>
            );
          })}
        </motion.div>

        <motion.ol variants={staggerChildren} className="mt-10 grid gap-3">
          {lessons.map((lesson) => (
            <motion.li key={lesson.slug} variants={fadeUp}>
              <Link
                to="/learn/$slug"
                params={{ slug: lesson.slug }}
                className="glass group grid overflow-hidden rounded-3xl transition-apple hover:bg-fill/40"
              >
                <img
                  src={lesson.image.src}
                  alt={lesson.image.alt}
                  width={960}
                  height={540}
                  className="aspect-[16/9] w-full bg-[#16181f] object-contain"
                />
                <div className="px-5 py-5 md:px-6">
                  <div className="flex flex-wrap items-center gap-2 text-[0.75rem] text-muted-foreground">
                    <span className="rounded-full bg-fill px-2.5 py-0.5 font-medium text-foreground/80">
                      {learnTrackLabel(lesson.track)}
                    </span>
                    <span>{learnLevelLabel(lesson.level)}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden />
                      {lesson.minutes} min
                    </span>
                  </div>
                  <h2 className="type-title mt-3 text-[1.2rem] tracking-[-0.02em] text-balance transition-apple group-hover:text-primary md:text-[1.4rem]">
                    {lesson.title}
                  </h2>
                  <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-7 text-pretty text-muted-foreground">
                    {lesson.summary}
                  </p>
                  <LearnSchemaPreview lesson={lesson} />
                  <p className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-primary">
                    Start lesson
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>
    </SiteShell>
  );
}
