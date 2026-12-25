import type { LearnLesson, LearnSchema } from "@/lib/learn";

function SchemaSteps({ schema }: { schema: LearnSchema }) {
  if (schema.layout === "columns") {
    return (
      <ol className="grid gap-2 md:grid-cols-3">
        {schema.steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl bg-fill/60 px-3.5 py-3">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
              {index + 1}
            </p>
            <p className="mt-1 text-[0.9rem] font-medium text-foreground">{step.title}</p>
            <p className="mt-1 text-[0.78rem] leading-5 text-muted-foreground">{step.detail}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (schema.layout === "decision") {
    const lead = schema.steps.slice(0, -3);
    const choices = schema.steps.slice(-3);
    return (
      <div className="space-y-2">
        <ol className="grid gap-2 md:grid-cols-3">
          {lead.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-fill/60 px-3.5 py-3">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Step {index + 1}
              </p>
              <p className="mt-1 text-[0.9rem] font-medium text-foreground">{step.title}</p>
              <p className="mt-1 text-[0.78rem] leading-5 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
        <ol className="grid gap-2 md:grid-cols-3">
          {choices.map((step) => (
            <li key={step.title} className="rounded-2xl border hairline px-3.5 py-3">
              <p className="text-[0.9rem] font-medium text-foreground">{step.title}</p>
              <p className="mt-1 text-[0.78rem] leading-5 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <ol className="grid gap-2 sm:grid-cols-2">
      {schema.steps.map((step, index) => (
        <li key={step.title} className="flex gap-2.5 rounded-2xl bg-fill/60 px-3.5 py-2.5">
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fill text-[0.7rem] font-medium text-foreground">
            {index + 1}
          </span>
          <div>
            <p className="text-[0.875rem] font-medium text-foreground">{step.title}</p>
            <p className="mt-0.5 text-[0.78rem] leading-5 text-muted-foreground">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function LearnSchemaPreview({ lesson }: { lesson: LearnLesson }) {
  return (
    <div className="rounded-2xl bg-fill/45 px-3.5 py-3">
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {lesson.schema.title}
      </p>
      <ol className="mt-2.5 space-y-1.5" aria-label={`${lesson.schema.title} steps`}>
        {lesson.schema.steps.map((step, index) => (
          <li key={step.title} className="flex items-center gap-2 text-[0.78rem] text-foreground">
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-background/50 text-[0.65rem] font-medium text-muted-foreground">
              {index + 1}
            </span>
            <span>{step.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LearnLessonVisuals({ lesson }: { lesson: LearnLesson }) {
  return (
    <div className="space-y-4">
      <figure className="overflow-hidden rounded-2xl border hairline bg-[#16181f]">
        <img
          src={lesson.image.src}
          alt={lesson.image.alt}
          width={960}
          height={300}
          className="h-auto w-full object-contain"
        />
        <figcaption className="border-t border-white/10 px-4 py-2.5 text-[0.78rem] leading-5 text-muted-foreground">
          {lesson.image.caption}
        </figcaption>
      </figure>

      <section
        className="rounded-2xl border hairline bg-fill/20 px-4 py-4"
        aria-labelledby="lesson-schema"
      >
        <h2
          id="lesson-schema"
          className="text-[0.7rem] font-medium uppercase tracking-[0.1em] text-muted-foreground"
        >
          Schema
        </h2>
        <p className="mt-1.5 text-[0.98rem] font-medium text-foreground">{lesson.schema.title}</p>
        <p className="mt-1 max-w-[62ch] text-[0.8125rem] leading-5 text-muted-foreground">
          {lesson.schema.caption}
        </p>
        <div className="mt-3">
          <SchemaSteps schema={lesson.schema} />
        </div>
      </section>
    </div>
  );
}
