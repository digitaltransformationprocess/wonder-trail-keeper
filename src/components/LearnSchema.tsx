import type { LearnLesson, LearnSchema } from "@/lib/learn";

function SchemaSteps({ schema }: { schema: LearnSchema }) {
  if (schema.layout === "columns") {
    return (
      <ol className="grid gap-3 md:grid-cols-3">
        {schema.steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl bg-fill/50 px-4 py-4">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
              {index + 1}
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-foreground">{step.title}</p>
            <p className="mt-1.5 text-[0.8125rem] leading-6 text-muted-foreground">{step.detail}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (schema.layout === "decision") {
    const lead = schema.steps.slice(0, -3);
    const choices = schema.steps.slice(-3);
    return (
      <div className="space-y-3">
        <ol className="grid gap-3 md:grid-cols-3">
          {lead.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-fill/50 px-4 py-4">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Step {index + 1}
              </p>
              <p className="mt-2 text-[0.95rem] font-medium text-foreground">{step.title}</p>
              <p className="mt-1.5 text-[0.8125rem] leading-6 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
        <ol className="grid gap-3 md:grid-cols-3">
          {choices.map((step) => (
            <li key={step.title} className="rounded-2xl border hairline px-4 py-4">
              <p className="text-[0.95rem] font-medium text-foreground">{step.title}</p>
              <p className="mt-1.5 text-[0.8125rem] leading-6 text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <ol className="space-y-2">
      {schema.steps.map((step, index) => (
        <li key={step.title} className="flex gap-3 rounded-2xl bg-fill/50 px-4 py-3.5">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fill text-[0.75rem] font-medium text-foreground">
            {index + 1}
          </span>
          <div>
            <p className="text-[0.95rem] font-medium text-foreground">{step.title}</p>
            <p className="mt-1 text-[0.8125rem] leading-6 text-muted-foreground">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function LearnSchemaPreview({ lesson }: { lesson: LearnLesson }) {
  return (
    <div className="mt-4">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
        {lesson.schema.title}
      </p>
      <ol className="mt-2 flex flex-wrap gap-2" aria-label={`${lesson.schema.title} steps`}>
        {lesson.schema.steps.map((step, index) => (
          <li
            key={step.title}
            className="inline-flex items-center gap-2 rounded-full bg-fill px-3 py-1.5 text-[0.75rem] text-foreground"
          >
            <span className="font-medium text-muted-foreground">{index + 1}</span>
            {step.title}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function LearnLessonVisuals({ lesson }: { lesson: LearnLesson }) {
  return (
    <div className="space-y-5">
      <figure className="overflow-hidden rounded-[1.75rem] border hairline bg-fill/20">
        <img
          src={lesson.image.src}
          alt={lesson.image.alt}
          width={960}
          height={540}
          className="h-auto w-full object-contain"
        />
        <figcaption className="px-5 py-3 text-[0.8125rem] leading-6 text-muted-foreground">
          {lesson.image.caption}
        </figcaption>
      </figure>

      <section
        className="rounded-[1.75rem] border hairline bg-fill/20 px-4 py-5 md:px-5"
        aria-labelledby="lesson-schema"
      >
        <h2
          id="lesson-schema"
          className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-muted-foreground"
        >
          Schema
        </h2>
        <p className="mt-2 text-[1.05rem] font-medium text-foreground">{lesson.schema.title}</p>
        <p className="mt-1.5 max-w-[62ch] text-[0.875rem] leading-6 text-muted-foreground">
          {lesson.schema.caption}
        </p>
        <div className="mt-4">
          <SchemaSteps schema={lesson.schema} />
        </div>
      </section>
    </div>
  );
}
