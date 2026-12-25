/** Learning Hub lessons. Keep copy factual and tool-agnostic unless a catalog link is stable. */

export const LEARN_TRACKS = [
  { id: "foundations", label: "Foundations" },
  { id: "practice", label: "Practice" },
  { id: "work", label: "Work & safety" },
];

export const LEARN_LEVELS = {
  beginner: "Beginner",
  intermediate: "Intermediate",
};

export const LEARN_LESSONS = [
  {
    slug: "how-to-choose-an-ai-tool",
    title: "How to choose an AI tool for a real job",
    summary:
      "A short training on matching an AI product to a task, checking limits, and comparing options without getting lost in feature lists.",
    track: "foundations",
    level: "beginner",
    minutes: 12,
    order: 1,
    updatedAt: "2026-12-25",
    outcomes: [
      "Turn a vague AI request into a concrete job",
      "Separate must-have constraints from nice-to-have features",
      "Compare two tools on the same task instead of on marketing claims",
    ],
    relatedSlugs: ["prompting-fundamentals", "how-to-check-an-ai-answer"],
    image: {
      src: "/learn/how-to-choose-an-ai-tool.svg",
      alt: "A job brief, two candidate AI tools, and a scored comparison.",
      caption: "Start from the job, compare two tools on the same task, then score the result.",
    },
    schema: {
      title: "Tool choice flow",
      caption: "Do not start from a product name. Move left to right only after the previous step is written down.",
      layout: "flow",
      steps: [
        { title: "Write the job", detail: "Name the output, reader, quality bar, and time limit." },
        { title: "List must-haves", detail: "Keep only constraints that would make a tool unusable." },
        { title: "Check the facts", detail: "Confirm price, data use, export, and limits on the official page." },
        { title: "Run the same task", detail: "Give two tools the same job and the same source files." },
        { title: "Score edit time", detail: "Keep the tool that reduces total time, including checking." },
      ],
    },
    body: `Most people start with a product name. A better start is the job: what should be finished when the tool is closed?

## Lesson goal

By the end of this lesson you can write a one-sentence job, list the constraints that actually matter, and run a fair two-tool comparison.

## 1. Write the job, not the category

“I need an AI writer” is a category. “I need a first draft of a 600-word product update, in our existing tone, that I can edit in 15 minutes” is a job.

A usable job sentence includes:

- the output (draft, image, transcript, code patch, summary)
- the audience or destination (customer email, internal note, GitHub pull request)
- the quality bar (good enough to edit, or ready to publish)
- the time or budget limit

If you cannot name the output, you are not ready to pick a tool.

## 2. List constraints before features

Write two short lists.

Must-haves:

- language and region
- file types you already have (PDF, spreadsheet, screenshots, code repo)
- privacy needs (can the data leave your company?)
- where the work happens (browser, desktop, API, IDE)
- whether a human must approve the result

Nice-to-haves:

- templates, brand voice, extra models, integrations you might use later

A tool that fails a must-have is out, even if the demo looks impressive.

## 3. Check the boring facts

Before you subscribe, confirm on the official product page:

- what the free plan actually allows
- whether the paid plan is monthly, yearly, or usage-based
- whether your files are used for training, and how to opt out
- export options if you leave
- rate limits that would block your real volume

Catalog pages on AI Discov can help you shortlist. The vendor page is still the place to confirm price and terms.

## 4. Run the same task twice

Do not compare tools with two different prompts and two different goals.

1. Pick one real task from your week.
2. Use the same source material in both tools.
3. Give both tools the same job sentence and constraints.
4. Score the result on accuracy, edit time, and whether you would reuse it.

The winner is the tool that reduces your total time, including checking and fixing. A flashy first draft that takes 40 minutes to repair is slower than a plainer draft you can ship.

## Practice

Take one task you will do this week. Write the job sentence, five must-have constraints, and the two tools you will test. After the test, write one line: which tool won, and why.

## Checklist

- The job names an output, not a product category.
- Must-haves are written before you open a pricing page.
- Price, data use, and export were checked on the official site.
- Both tools received the same task and the same source files.
- You scored edit time, not just first-impression quality.

## Next

Continue with [Prompting fundamentals](/learn/prompting-fundamentals), then [How to check an AI answer](/learn/how-to-check-an-ai-answer). You can also shortlist products on [Explore](/explore) or put two finalists on [Compare](/compare).`,
  },
  {
    slug: "prompting-fundamentals",
    title: "Prompting fundamentals: ask for a usable result",
    summary:
      "A beginner lesson on writing prompts that include the job, context, constraints, and output format, then improving the result with a second pass.",
    track: "foundations",
    level: "beginner",
    minutes: 14,
    order: 2,
    updatedAt: "2026-12-25",
    outcomes: [
      "Write a prompt with goal, context, constraints, and format",
      "Use examples instead of vague style adjectives",
      "Iterate with a targeted revision instead of starting over",
    ],
    relatedSlugs: ["how-to-choose-an-ai-tool", "how-to-check-an-ai-answer"],
    image: {
      src: "/learn/prompting-fundamentals.svg",
      alt: "Four prompt blocks leading to a draft and a revision check.",
      caption: "A usable prompt has a goal, context, rules, and format, then a second pass to check the draft.",
    },
    schema: {
      title: "Prompt structure",
      caption: "Write the four parts first. Then revise one thing at a time.",
      layout: "flow",
      steps: [
        { title: "Goal", detail: "Say what to produce and who will read it." },
        { title: "Context", detail: "Paste the facts or source text the model must use." },
        { title: "Rules", detail: "State what to keep, avoid, or mark as missing." },
        { title: "Format", detail: "Set length, structure, language, and tone." },
        { title: "Revise", detail: "Ask for one check: facts, length, or audience." },
      ],
    },
    body: `A prompt is a work order. If the model has to guess the audience, the length, or the facts it may use, the first answer will look fluent and still be wrong for the job.

## Lesson goal

You will write a four-part prompt, add one example, and revise the output with a specific follow-up.

## 1. Use four parts

A reliable prompt usually contains:

1. **Goal** — what to produce
2. **Context** — facts, source text, or constraints the model cannot invent
3. **Rules** — what to include, avoid, or keep unchanged
4. **Format** — length, structure, language, and tone

Weak: “Write something about our launch.”

Stronger: “Write a 120-word internal note for the support team about the launch. Use only the facts below. Do not invent dates or prices. End with three bullet points support can paste into tickets.”

## 2. Put source material in the prompt

If the answer must stay faithful to a document, paste the relevant extract or attach the file when the product allows it. Then say: “Use only this source. If a fact is missing, write ‘not in source’.”

This does not make the model perfect. It does make missing facts easier to spot.

## 3. Show, don’t just describe style

“Professional and engaging” means different things to every reader. A short example is clearer:

- paste 4–6 lines of writing you like
- say what to copy (sentence length, directness) and what not to copy (jokes, claims)

One real example beats a paragraph of adjectives.

## 4. Ask for the draft, then the check

A useful second prompt is often better than a longer first prompt:

- “List any claim that is not supported by the source.”
- “Cut this to 90 words without dropping the deadline.”
- “Rewrite for a customer, keep the same facts.”

Change one thing at a time. If you change audience, length, and tone together, you will not know what improved the draft.

## 5. Keep a prompt you can reuse

When a prompt works, save the job sentence and the rules. Next time, swap only the source material. That is how a prompt becomes a small workflow instead of a one-off chat.

## Practice

Pick a real message you need to write. Draft a four-part prompt, generate an answer, then send one revision prompt that checks facts or length. Keep the version you would actually send.

## Checklist

- The goal names the output and the reader.
- Source facts are included, not assumed.
- The format states length and structure.
- Style is shown with an example or a clear rule.
- The follow-up changes one thing and asks for a check.

## Next

Use [How to check an AI answer](/learn/how-to-check-an-ai-answer) before you publish anything important. If you still need a product, go back to [How to choose an AI tool](/learn/how-to-choose-an-ai-tool). To practice with a current public list, try [Google’s 70 AI tips and prompts of 2026](/learn/use-ai-tips-on-a-real-job).`,
  },
  {
    slug: "how-to-check-an-ai-answer",
    title: "How to check an AI answer before you use it",
    summary:
      "A practical lesson on spotting unsupported claims, checking sources, and deciding when an AI draft is safe to edit, send, or discard.",
    track: "practice",
    level: "beginner",
    minutes: 13,
    order: 3,
    updatedAt: "2026-12-25",
    outcomes: [
      "Separate fluent writing from verified facts",
      "Check names, numbers, dates, and quotes against a source",
      "Decide whether to use, revise, or reject an AI draft",
    ],
    relatedSlugs: ["prompting-fundamentals", "using-ai-at-work-safely"],
    image: {
      src: "/learn/how-to-check-an-ai-answer.svg",
      alt: "A highlighted AI draft checked against an original source before a decision.",
      caption: "Mark claims, check them on the original source, then use, revise, or reject the draft.",
    },
    schema: {
      title: "Verification path",
      caption: "Fluency is not evidence. High-risk claims need a primary source.",
      layout: "decision",
      steps: [
        { title: "Mark the claims", detail: "Highlight numbers, names, dates, quotes, and recommendations." },
        { title: "Open the source", detail: "Check the vendor page, paper, file, or contract — not another chatbot." },
        { title: "Record the result", detail: "Mark each claim confirmed, contradicted, or not found." },
        { title: "Use", detail: "Only after high-risk claims are confirmed." },
        { title: "Revise", detail: "Keep the structure, fix facts or tone." },
        { title: "Reject", detail: "Drop the draft if key facts are invented." },
      ],
    },
    body: `AI answers often sound finished. Fluency is not evidence. This lesson is a short verification routine you can run in a few minutes.

## Lesson goal

You will mark claims in an AI draft, check the high-risk ones, and make a use / revise / reject decision.

## 1. Assume the draft is unverified

Treat the first output as notes from a fast assistant, not as a source. This is especially true for:

- prices, plan limits, and release dates
- legal, medical, financial, or safety advice
- quotes attributed to a person or paper
- product comparisons
- anything that will be published under your name

## 2. Highlight the claims

Read the draft once and mark:

- numbers
- names of people, companies, and products
- dates
- causal claims (“X caused Y”)
- recommendations that would cost money or change a decision

If a sentence has no claim, it may still be useful as wording. If it has a claim, it needs a source.

## 3. Check against the original, not against another chatbot

The right check is the primary source: the vendor page, the paper, the dataset, the contract, or your own files. Asking a second model “is this true?” can repeat the same mistake.

For each marked claim, write one of:

- confirmed, with the source
- contradicted
- not found

“Not found” is not the same as true.

## 4. Watch for confident gaps

Common failure patterns:

- a real product with an invented feature
- a real paper with the wrong finding
- a plausible number with no unit or date
- a summary that drops the limitation that mattered
- a citation that does not contain the claim

If the model cannot show where a fact came from, do not promote that fact into a final document.

## 5. Decide

- **Use** only after high-risk claims are confirmed.
- **Revise** when the structure is useful but facts or tone need work.
- **Reject** when the draft invents key facts or would be costly to repair.

Keep a one-line note of what you checked. That note is useful if someone asks later why the text was approved.

## Practice

Generate a short summary of a public page you can open, such as a product pricing page. Mark every number and plan name. Check each one on the live page. Count how many were confirmed, contradicted, or missing.

## Checklist

- High-risk claims are marked before editing for style.
- Checks use a primary source.
- Missing evidence is treated as unresolved.
- The decision is use, revise, or reject — not “it sounded good”.

## Next

If the work involves company files or customer data, continue with [Using AI at work safely](/learn/using-ai-at-work-safely). For better first drafts, review [Prompting fundamentals](/learn/prompting-fundamentals).`,
  },
  {
    slug: "rag-for-beginners",
    title: "RAG for beginners: answers from your own documents",
    summary:
      "A training lesson on retrieval-augmented generation: what it is, when it helps, and how to judge whether a document-based answer is grounded.",
    track: "practice",
    level: "intermediate",
    minutes: 16,
    order: 4,
    updatedAt: "2026-12-25",
    outcomes: [
      "Explain RAG in plain language",
      "Know when retrieval helps and when it does not",
      "Check whether an answer is actually grounded in retrieved passages",
    ],
    relatedSlugs: ["how-to-check-an-ai-answer", "agents-vs-chat-assistants"],
    image: {
      src: "/learn/rag-for-beginners.svg",
      alt: "Documents indexed, relevant passages retrieved, then used to write a grounded answer.",
      caption: "RAG looks up passages first, then writes. If retrieval is wrong, the answer can still sound confident.",
    },
    schema: {
      title: "RAG in four steps",
      caption: "Inspect retrieved passages before you trust the written answer.",
      layout: "flow",
      steps: [
        { title: "Index", detail: "Split documents into searchable chunks." },
        { title: "Retrieve", detail: "Fetch the passages that match the question." },
        { title: "Generate", detail: "Write an answer from the question plus those passages." },
        { title: "Ground", detail: "Check that each important claim appears in the cited passages." },
      ],
    },
    body: `RAG means retrieval-augmented generation. The system first looks up relevant passages, then asks a model to answer using those passages. It is a way to ground answers in a document set. It is not a guarantee of truth.

## Lesson goal

You will describe a RAG flow, choose when to use it, and inspect a cited answer for grounding failures.

## 1. The three steps

A typical RAG flow is:

1. **Index** — documents are split into chunks and stored so they can be searched.
2. **Retrieve** — the question is used to fetch the most relevant chunks.
3. **Generate** — the model writes an answer from the question plus those chunks.

If retrieval fetches the wrong passages, the answer can still sound confident. The failure often starts before the writing step.

## 2. When RAG is a good fit

RAG helps when:

- the answer must follow your policies, manuals, or knowledge base
- the facts change and should be updated in documents, not retrained into a model
- you need to show which passage supported the answer

RAG is a weak fit when:

- the question needs live calculation, not a passage
- the documents are outdated or contradictory
- the task is creative writing with no required source
- nobody will maintain the document set

## 3. Chunks and questions

Retrieval quality depends on how documents are split and how the question is asked.

- Chunks that are too large bury the useful sentence.
- Chunks that are too small lose the surrounding rule.
- Vague questions retrieve generic passages.
- A question that uses the same terms as the document usually retrieves better.

If answers are weak, inspect the retrieved passages before you blame the model.

## 4. Grounding checks

For a RAG answer, ask:

- Which passages were used?
- Does each important claim appear in those passages?
- Did the answer add a date, number, or exception that is not in the source?
- Are the cited documents current?

A citation is useful only if it supports the sentence next to it. A link to a 40-page PDF is not a check.

## 5. A small evaluation set

Before you trust a document assistant, write 10 real questions from your team. For each one, note the passage that should be found and the answer a careful colleague would accept. Re-run the set after you change chunking, documents, or the prompt. That is more useful than a single impressive demo.

## Practice

Take one policy or help article you know well. Ask three questions: one answered in the text, one only partly answered, and one not answered at all. Check whether the system says “not in the documents” on the third question. If it invents an answer, the setup is not ready.

## Checklist

- You can explain index, retrieve, generate.
- The document set has an owner and an update path.
- Answers can be traced to passages.
- Unanswerable questions are tested, not only easy ones.

## Next

If you want a system that also takes actions, read [Agents vs chat assistants](/learn/agents-vs-chat-assistants). Keep [How to check an AI answer](/learn/how-to-check-an-ai-answer) as the verification step.`,
  },
  {
    slug: "agents-vs-chat-assistants",
    title: "Chat assistants, agents, and automations",
    summary:
      "A lesson on the difference between a chat reply, a tool-using agent, and a fixed automation, plus how to decide which one a job actually needs.",
    track: "practice",
    level: "intermediate",
    minutes: 15,
    order: 5,
    updatedAt: "2026-12-25",
    outcomes: [
      "Distinguish chat, agent, and automation",
      "Match a job to the simplest system that can finish it",
      "List the controls an agent needs before it can act",
    ],
    relatedSlugs: ["rag-for-beginners", "using-ai-at-work-safely"],
    image: {
      src: "/learn/agents-vs-chat-assistants.svg",
      alt: "Three columns comparing a chat reply, a fixed automation, and an agent that uses tools.",
      caption: "Chat writes a reply, automation repeats known steps, and an agent can choose tools and take actions.",
    },
    schema: {
      title: "Three system types",
      caption: "Pick the simplest system that can finish the job without an unnecessary action.",
      layout: "columns",
      steps: [
        { title: "Chat", detail: "You ask, it replies. A person still copies, sends, or deploys the result." },
        { title: "Automation", detail: "A trigger runs a fixed sequence. The steps are known in advance." },
        { title: "Agent", detail: "The system chooses tools and steps. Irreversible actions need approval." },
      ],
    },
    body: `People often say “agent” for any AI product that feels capable. The useful distinction is not the label. It is whether the system only writes, or also takes actions.

## Lesson goal

You will classify a workflow as chat, automation, or agent, and list the permissions and stop conditions it needs.

## 1. Three different systems

**Chat assistant.** You ask, it replies. The output is text, code, or an image. A person still copies, sends, or deploys the result.

**Automation.** A fixed sequence runs when a trigger happens: form submitted, file uploaded, row added. The steps are known in advance. AI may fill one step, such as classifying a ticket.

**Agent.** The system can choose tools and take several steps toward a goal: search, read a file, draft a message, open a ticket. The path is not fully fixed.

Many products mix these. A chat window can still be an agent if it can browse, run code, or change records.

## 2. Start with the simplest system

Ask:

- Does a person need to stay in the loop for every result?
- Are the steps stable enough to write down?
- What is the cost of a wrong action?

If a person must approve every output, a chat assistant plus a checklist may be enough. If the steps never change, automation is usually clearer than an agent. Use an agent when the path varies and the system must choose tools.

## 3. Actions need boundaries

Before an agent can act, define:

- which tools it may use
- which data it may read
- which actions need human approval
- what it must never do (send email, delete records, spend money)
- how you will see what it did

A useful agent log answers: what was requested, which tools ran, what changed, and who approved it.

## 4. Failure looks different

- Chat fails by writing a wrong answer.
- Automation fails by repeating a wrong step quickly.
- An agent fails by taking a plausible but unauthorized action.

That is why agent projects need smaller scopes first: draft only, or recommend only, then allow a narrow action after review.

## 5. A decision example

Job: “When a support email arrives, tag it and draft a reply.”

- Chat: a person pastes the email and copies the draft.
- Automation: every email is tagged by a rule or classifier, then a draft is created in the helpdesk.
- Agent: the system reads the email, looks up the order, chooses a macro, drafts the reply, and waits for approval before sending.

The agent version is useful only if lookup and draft quality are good enough, and sending still requires a person.

## Practice

Pick one recurring task. Write whether it is chat, automation, or agent today. Then write the smallest next step that would save time without adding an irreversible action.

## Checklist

- The system type matches the job, not the marketing label.
- Irreversible actions need approval.
- Tool access is limited to what the job requires.
- There is a record of actions taken.

## Next

If the agent needs company documents, review [RAG for beginners](/learn/rag-for-beginners). Before connecting work accounts, read [Using AI at work safely](/learn/using-ai-at-work-safely).`,
  },
  {
    slug: "using-ai-at-work-safely",
    title: "Using AI at work without leaking sensitive data",
    summary:
      "A workplace lesson on classifying information, choosing what can be pasted into an AI tool, and keeping a review step before anything leaves the team.",
    track: "work",
    level: "beginner",
    minutes: 12,
    order: 6,
    updatedAt: "2026-12-25",
    outcomes: [
      "Classify information before pasting it into an AI tool",
      "Remove or replace sensitive details when a draft does not need them",
      "Keep a human review step for external or high-impact outputs",
    ],
    relatedSlugs: ["how-to-check-an-ai-answer", "agents-vs-chat-assistants"],
    image: {
      src: "/learn/using-ai-at-work-safely.svg",
      alt: "Four data buckets leading to an approved tool, a minimized prompt, and a human review.",
      caption: "Classify the data, minimize sensitive details, then review the output before it leaves the team.",
    },
    schema: {
      title: "Safe workplace routine",
      caption: "If you do not know the data bucket, treat it as confidential.",
      layout: "flow",
      steps: [
        { title: "Classify", detail: "Public, internal, confidential, or regulated." },
        { title: "Match the tool", detail: "Use only an approved tool for that bucket." },
        { title: "Minimize", detail: "Remove names, secrets, and details the draft does not need." },
        { title: "Review", detail: "A person checks facts and leaks before sharing." },
        { title: "Share", detail: "Send through the normal channel, not from the AI tool." },
      ],
    },
    body: `The fastest way to create an AI incident is to paste the real file into a tool because the draft was urgent. This lesson is a short operating routine for everyday work.

## Lesson goal

You will classify a work item, decide whether an AI tool may see it, and keep a review step before the result is shared.

## 1. Classify before you paste

Use four buckets:

- **Public** — already published, or approved for publication
- **Internal** — ordinary work notes with no customer, employee, or secret data
- **Confidential** — customer records, contracts, unreleased financials, credentials, private HR details
- **Regulated** — data covered by a legal or contractual rule in your organization

If you do not know the bucket, treat it as confidential until someone who owns the data says otherwise.

## 2. Match the tool to the bucket

Public and some internal tasks can often use a general assistant, depending on your workplace rules.

Confidential and regulated data need an approved tool, an enterprise setting, or no AI at all. A personal account is not the same as a company workspace. Read the current data-use and retention terms for the plan you are actually on.

Never paste passwords, API keys, private keys, or one-time codes into a prompt.

## 3. Minimize the input

If the task is “rewrite this email”, the model usually does not need:

- full customer names
- account numbers
- home addresses
- medical details
- unreleased prices

Replace them with placeholders such as [Customer A] or [Amount]. Keep a private mapping outside the tool if you need to restore the details later.

## 4. Watch the outputs too

A draft can leak information even if you were careful:

- the model repeats a secret from earlier in the chat
- a screenshot includes another window
- a generated file is uploaded to the wrong shared folder
- an agent has permission to send or publish

Close the loop: review the output, then share it through the normal channel.

## 5. Keep a simple team rule

A usable team rule can fit on one card:

1. Classify the data.
2. Use only approved tools for that bucket.
3. Minimize personal or secret details.
4. Check facts before external use.
5. A person approves anything sent to a customer, published, or used for a decision.

If your organization already has an AI policy, that policy wins over this lesson.

## Practice

Take one document you used this week. Classify it, list any details that should be removed before an AI draft, and write whether the result would need a second person to review it.

## Checklist

- The data bucket is named before the tool is opened.
- Secrets and credentials are never pasted.
- Inputs are minimized.
- External or high-impact outputs have a human review.
- Local workplace policy is followed when it is stricter.

## Next

Pair this lesson with [How to check an AI answer](/learn/how-to-check-an-ai-answer). If a tool will act on systems, not just draft text, read [Agents vs chat assistants](/learn/agents-vs-chat-assistants). To practice with a current public tip list, continue with [Google’s 70 AI tips and prompts of 2026](/learn/use-ai-tips-on-a-real-job).`,
  },
  {
    slug: "use-ai-tips-on-a-real-job",
    title: "Google’s 70 AI tips and prompts of 2026",
    summary:
      "A practical guide to 70 Google AI tips for work, learning, shopping, travel, photos, and account safety, with what each feature does and how to check the result.",
    track: "practice",
    level: "beginner",
    minutes: 28,
    order: 7,
    updatedAt: "2026-12-25",
    outcomes: [
      "Pick one job from a tip list instead of trying every feature",
      "Rewrite a sample prompt with your own files, limits, and format",
      "Check sources, availability, and sensitive data before you use the result",
    ],
    relatedSlugs: ["prompting-fundamentals", "how-to-check-an-ai-answer", "using-ai-at-work-safely"],
    image: {
      src: "/learn/use-ai-tips-on-a-real-job.svg",
      alt: "Five steps from one job to an adapted tip, a single run, a source check, and a saved prompt.",
      caption: "Use a tip list as a menu. Finish one job, check the result, then save only the prompt that worked.",
    },
    schema: {
      title: "Tip to workflow",
      caption: "A published tip is a starting point. The useful result is a checked output for your job.",
      layout: "flow",
      steps: [
        { title: "Pick one job", detail: "Choose a task you actually need to finish this week." },
        { title: "Adapt the tip", detail: "Add your files, limits, audience, and output format." },
        { title: "Run once", detail: "Ask for one draft, list, or comparison. Do not stack ten tips." },
        { title: "Check the source", detail: "Open citations, prices, dates, and product limits yourself." },
        { title: "Save what worked", detail: "Keep the prompt only if the checked result was usable." },
      ],
    },
    body: `This guide explains 70 Google AI features you can use for real jobs: a resume, a spreadsheet, a trip, a suspicious text, or a locked account. Each tip says what the feature does, what to give it, and what to check before you trust the result.

The tools include Gemini, Search, Chrome, Maps, Photos, Gmail, Docs, Sheets, Meet, and related Google apps. A feature can depend on the device, plan, language, or country. If it is missing, keep the job and use a tool you already have.

## Lesson goal

You will pick one job, use the matching tip with your own files and limits, and check the result before you send, buy, or change a setting.

## How to use this guide

1. Choose one job, not all 70 tips.
2. Read the tip that matches that job.
3. Give the tool your real notes, budget, and format. Do not ask it to invent missing facts.
4. Open the source yourself: a citation, a price, a date, a place, or an account setting.
5. Confirm any step that sends a message, places an order, or changes access.

Do not paste a resume, inbox, tax file, or customer record into a personal tool unless your workplace allows it. See [Using AI at work safely](/learn/using-ai-at-work-safely).

## Work and documents

### Tip 1. Resume bullets.

Put your raw work notes and the target job in the Gemini app. Ask for a short set of bullets that start with action verbs and match the role. A useful request names the role, asks for a fixed number of bullets, and says to use only the notes you provided. Check every number, employer, and date against your own notes. A polished bullet that adds a result you did not achieve is not usable.

### Tip 2. Workspace voice.

In Gmail, Google Docs, or Google Keep, you can speak instead of typing. Use it to dictate a rough draft, pull a detail from the inbox, or save a quick idea while you are moving. Read the draft before you send it. Voice capture can drop a name or turn a number into the wrong word.

### Tip 3. Meet translation.

Google Meet can translate spoken audio and captions during one-on-one and team calls, across combinations of 63 languages. Each person can turn on translated speech and captions in the language they prefer, without changing the call for everyone else. If a decision depends on the wording, confirm it in the meeting chat or in a written follow-up.

### Tip 4. Sheets with citations.

Fill with Gemini, or the Sheets AI function, can populate, categorize, or research cells. One request can cover up to 3,000 cells, and cells can include web citations. Open those citations before you use a figure in a report. A filled cell is a draft until the source matches the number.

### Tip 5. Markdown in Docs and Drive.

Google Docs and Drive can preview, edit, and comment on Markdown files without converting them first. You also keep version history. This is useful when a prompt, a README, or a technical note needs to stay in Markdown. After an edit, check that headings, lists, and links still render as you intended.

### Tip 6. Chrome Skills.

On Chrome desktop, a Skill saves a prompt you already like, either from Gemini in Chrome history or from the built-in Skills library. Rerun it on a page by typing slash or clicking plus. A Skill is handy for the same comparison on many product pages. Still open the page and check the spec, price, or quantity yourself.

### Tip 7. Gmail search.

In the Gmail search bar, ask a plain-language question instead of guessing keywords. Gemini can return an overview drawn from matching mail. You can also summarize a long thread. Thread summaries are described for personal Gmail accounts. Open the original messages before you act on a date, amount, or commitment.

### Tip 8. Meet notes.

Take notes for me in Google Meet now defaults to a short Quick notes page: decisions and next steps. Full transcripts are still saved in the document tabs. After the call, the post-call screen can draft a follow-up and sync action items to Google Tasks through Workspace Studio. Edit the follow-up before it goes out. Notes can miss who owns a task.

### Tip 9. Google Vids.

Google Vids, using Gemini Omni 1.2 Flash, can generate and edit longer AI video clips, with 1080p upscaling. Through January 31, 2027, a Google Account can generate more clips: the monthly allowance rises from 4 to 25. Check names, logos, and claims in the video before you share it. A generated clip is not proof of a real event.

## Gemini as an assistant

### Tip 10. Gemini notebooks.

In the Gemini app side panel, create a notebook for one class, job search, or trip. Move related chats into it, add PDFs and notes, and set custom instructions so later answers stay with that project. Keep one notebook per job. Mixing two projects is how details leak from one answer into the other.

### Tip 11. Import history.

If you are moving to Gemini, open Gemini import settings. Copy the preference prompt into your previous assistant, then upload the exported ZIP so Gemini can pick up chat history and preferences. Review what you export. Old chats can contain personal or work details you do not want in a new tool.

### Tip 12. Gemini Live camera.

In the Gemini app, start Live and use the camera or screen share. Point the phone at a manual, an error code, or a confusing app, and ask for steps. Gemini can also turn what you show it into a list, a Doc, or a Sheet, keep working after you hang up, and notify you when the document is ready. Follow the real manual or screen if a step controls money, health, or a device setting.

### Tip 13. Daily rundown.

In Gemini Live, ask which emails and calendar events matter today. You can also search, summarize, star, archive, or delete mail by voice. Confirm a deletion or an archive in the inbox. A spoken summary can skip the one message that changes your day.

### Tip 14. Pixel widgets.

On a Pixel, touch and hold the home screen, open Widgets, then Create, and describe the widget you want. Examples include a spending tracker, a trip countdown, or a goal tracker with reminders. Check the numbers the widget shows against the source app. A home-screen card is easy to trust and easy to leave outdated.

### Tip 15. Chrome auto browse.

Gemini in Chrome can take on a multi-step browser task, such as booking parking, updating a recurring order, or organizing trip logistics. It asks for confirmation before sensitive steps. Read that confirmation. Do not approve a payment, a cancellation, or a form submit from a summary alone.

### Tip 16. Gemini agent.

In the Gemini app, the Agent tab keeps quick questions, plans, and background errands in one thread. It can pull deadlines onto Calendar, stage draft replies in Gmail, or prepare a rundown from mail and calendar. Watch progress in Activity, and approve important actions by voice or tap. A staged draft is not sent until you confirm it.

### Tip 17. Rambler.

Rambler is part of Gemini Intelligence on Pixel 10, Pixel 11, and motorola signature 27. While you voice-type a text or email, it removes filler words and formats the message. Read the cleaned text before sending. Removing “um” is useful. Changing the meaning is not.

### Tip 18. Search Live.

In the Google app on Android or iOS, tap Live under the search bar and talk. Turn on the camera to show what you are looking at. Steps, nearby stores, and web links can appear on screen while you speak. Open the link if the answer affects a purchase, a repair, or a deadline.

### Tip 19. Search alerts.

In AI Mode, say what to watch: tickets when they go on sale, weekend activities, or a price drop. Search can keep checking sites, forums, and retailers, then send an alert in the Google app with links. Treat the alert as a lead. Open the page and confirm the price, date, and seller.

## Learning

### Tip 20. Gemini Canvas.

Canvas is a workspace beside the Gemini chat. It can turn class PDFs into a quiz, turn a spreadsheet into a calculator or tracker, or tighten highlighted copy. Open a chat, select Canvas, and name the output you want, such as a multiple-choice quiz from lecture notes. Check the quiz answers against the source notes before you study from them.

### Tip 21. Gemini Notebook audio.

Gemini Notebook can already take photos and uploads of notes or worksheets. The mobile audio recorder can also capture a lecture. Those notes stay next to the sources, so you can chat, cite, and edit them later. After class, check names and formulas in the notes against the recording or the handout.

### Tip 22. Notebook slides and video.

Ask Gemini Notebook to turn uploaded sources into slides or a narrated video overview. Edit the outline and visual style before it renders. A slide deck is only as accurate as the files you uploaded. Remove a slide if the source does not support the claim.

### Tip 23. Interactive models.

Ask Gemini to visualize a hard idea inside the chat, such as a rotating molecule, lunar phases, or a physics simulation you can turn. Use the model to understand the idea, then check the explanation in the course material. A smooth animation can still simplify the science too far.

### Tip 24. Search quizzes.

Search can build a practice quiz with an explanation for each answer, including prep for tests such as the SAT. Ask for the subject, the level, and the kind of questions you need. Work the quiz, then check any explanation that disagrees with your textbook or teacher.

### Tip 25. Circle to Search.

On Android, Circle to Search can take several objects in one image and one question about all of them, such as what the animals are and how they live together. Use the answer as a starting ID. For a purchase, a plant, or a safety question, confirm the identification from a second source.

### Tip 26. Translate practice.

In Google Translate, open practice, set your level and goal, and do listening and speaking sessions. On Android, pronunciation practice is available in the United States and India for English, Spanish, and Hindi. Use the feedback before a real conversation, and still listen to a fluent speaker when the phrase matters.

### Tip 27. Antigravity.

Google Antigravity is a coding environment for newer Gemini models, in a desktop app and a command-line interface. On eligible plans, remote agents can run in cloud virtual machines: start a refactor or feature, check progress from a browser, and come back to tests and a pull request. When one session is not enough, /swarm can run parallel agents in separate workspaces. Review the diff and the test output before you merge.

## Apps and code

### Tip 28. Sketch to app.

Draw a simple mockup on paper, such as a habit tracker or a budget tool. Photograph it, upload it in the Gemini app, open Canvas, and ask Gemini to code a preview. You can then change colors or features in Canvas. Click through the preview. A sketch-to-app result is a prototype, not a finished product.

### Tip 29. AI Studio.

Google AI Studio can turn a prompt into a web app or a native Android app. Web apps can use Firebase for a database and sign-in, connect to Google Workspace, or support multiplayer. Android apps can use Kotlin and Jetpack Compose, with an emulator in the browser. Eligible new builders can deploy a web app to Google Cloud at no cost. Read the current deploy terms before you publish, and test sign-in and saved data yourself.

### Tip 30. Project Genie.

Project Genie can build an interactive world from a short description or a photo. You can preview and adjust the world and character with Nano Banana 3, then explore in first person or third person. This is a creative sandbox. Do not treat a generated place as a real location or a real product.

### Tip 31. Coding agents and docs.

Coding agents can write outdated Gemini API code because their training data stops at a cutoff date. The Gemini Docs MCP server connects an agent to current API docs, including SDKs and model information. Gemini Agent Skills add instructions that point the agent at current SDK patterns. In Google’s April 2026 evaluations, using both raised the pass rate and used fewer tokens per correct answer than plain prompting. Still compile the sample and check it against the current docs.

### Tip 32. File slicing.

In Google AI Studio and Google Cloud’s Gemini platform, the Gemini API can take PDFs, Office and OpenDocument files, audio, and video, then inspect only the pages, sheet tabs, cells, media segments, or layers you name. Billing applies to the parts Gemini inspects. Name the exact range. A slice that misses the appendix can miss the number you needed.

### Tip 33. Gemma 4.

Gemma 4 is Google’s open model family, released under the Apache 2.0 license, and it can run offline. E2B and E4B can run on phones and Raspberry Pi. The 12B model is aimed at laptops with 16 GB of memory. Quantized 26B mixture-of-experts and 31B versions can run on consumer GPUs. Models are available from Hugging Face, Kaggle, or Ollama, and you can adapt them with Colab, Google Cloud’s Gemini platform, or a local GPU. Read the license and the hardware notes before you rely on a local model for private files.

## Everyday life and shopping

### Tip 34. Personal Intelligence.

If you opt in, Gemini or AI Mode in Search can use connected Wallet, Drive, or Photos data. That can help with personal finance questions or with gathering Drive files for a task such as tax prep. Connect only the apps you are willing to use for that answer. Disconnect them when the job is done if you do not want ongoing access.

### Tip 35. Gemini in Chrome.

Click Ask Gemini in the Chrome toolbar to open the side panel beside the page. Ask it to summarize a long instruction page, compare products, explain jargon, or list fees and deadlines in a return policy. Then read those fees and dates on the page itself. The side panel can miss a footnote.

### Tip 36. Forgotten subscriptions.

In the Gmail side panel, ask Gemini to find recurring subscription receipts from a recent period. Ask for the service, the cost, and the next renewal date. Open each receipt. A missed renewal date is the detail that matters if you plan to cancel.

### Tip 37. Lens while thrifting.

In the Google app, open Lens and photograph a secondhand item. Ask about the decade, the designer, a typical price, or how to style it. Check the label and a current listing before you buy. Lens can suggest a brand. It cannot authenticate the item.

### Tip 38. Gift ideas.

Tell Gemini who the gift is for, two or three interests, and a firm budget. Ask for a short list, not a generic catalog. Check the current price and whether the item is actually available. A gift idea over budget is not a match.

### Tip 39. Universal Cart.

Save items from different stores into Universal Cart on Google. You can get alerts for price drops and restocks, and see merchant promo codes. Google Wallet can also suggest a card based on perks before you pay with Google Pay or on the store site. Confirm the final price, shipping, and return rule on the store page.

### Tip 40. Price Insights.

Open a product on Google to see whether the current price is low, typical, or high compared with other retailers. You can track the price or ask to be notified when it goes on sale. A “low” label is a comparison, not a guarantee that the seller or the condition is right.

### Tip 41. Gemini for Home.

In the Google Home app, turn on Continued Conversation. Gemini for Home can then take follow-up questions without the wake phrase each time, and it can ignore some background talk. Supported languages depend on the household setup. If a follow-up controls a lock, alarm, or purchase, confirm the device state yourself.

### Tip 42. Room ideas.

In AI Mode, upload a photo of the room and ask for furniture, paint, or layout ideas that fit the space. Include a real measurement, such as wall width, if the item has to fit. Measure again before you order. A generated room can ignore a door, a radiator, or a walkway.

### Tip 43. Outfit preview.

In the Gemini app, upload a photo of yourself and screenshots of clothes you are considering. Ask to see the combination, or to change one piece, such as the top color. Use the preview to narrow choices. Check size, fabric, and color on the product page. A generated image can change the fit.

### Tip 44. Photos wardrobe.

Google Photos can group clothes from past pictures into a wardrobe. Filter by category, mix pieces on a moodboard, and use Try it on for a virtual preview. The catalog only knows clothes that appear in your photos. Check the real garment before you plan an outfit around it.

### Tip 45. Kitchen swaps.

Ask Gemini for a pantry substitute, or for recipes that use leftovers you actually have. Name the ingredients and a time limit. Check allergies, cooking temperatures, and whether a substitute changes the recipe. Do not cook from a suggestion that adds an ingredient you do not have.

### Tip 46. Health Coach.

In the Google Health app, Health Coach can adapt guidance to goals, routine, equipment, and injuries, and it can change the plan when those inputs change. With Google Health Premium, it can add proactive insights for fitness, sleep, nutrition, and cycle tracking, weekly workout plans, and Ask Coach. It is available on Pixel Watch and Fitbit, and some third-party devices can connect. This is not a diagnosis. For pain, medication, or a medical decision, use a clinician.

### Tip 47. YouTube and Music.

Ask YouTube can recommend videos, build a feed around a mood, and make a weekly podcast lineup. Ask Music can suggest new tracks. Use the suggestions to browse. Check the channel, the date, and whether a video is an ad or a real review before you treat it as advice.

## Travel and maps

### Tip 48. Trip Canvas.

In AI Mode, open the plus menu, choose Canvas, and describe the trip: who is going, budget, pace, and constraints such as pet-friendly stops. The side panel can draft flights, hotels, and daily stops, and you can refine it with follow-ups. Check every flight time, hotel rule, and opening hour on the booking or venue page.

### Tip 49. Intelligent Eyewear.

On supported frames, long-press the touchpad and ask to start live translation. Google says translation can play in more than 70 languages. You can also set a destination by voice and hear Maps directions for walking, biking, or driving. If the frames are not available where you are, use the phone for the same job. Confirm a street or platform with your eyes, not only with the audio.

### Tip 50. Flight Deals.

In Google Flights, open Flight Deals from the top-left menu and describe a flexible trip, such as a week this winter, a food city, and nonstop only. It uses Google Flights data across airlines and booking sites, including destinations you did not name. Open the fare and check baggage, stops, and the final price before you book.

### Tip 51. Ask Maps.

Ask Maps answers practical place questions, using Gemini models and information across a large set of places. Ask in plain language, such as whether a public court with lights is open tonight. Before you go, check the hours, weather, and parking on the place page. A conversational answer can be out of date.

### Tip 52. Maps Lists.

If you have saved many places, ask which saved spots have availability for your group and time, such as five people in the next 30 minutes. Ask Maps can look across your lists and check live availability. Call or open the booking page if the table, ticket, or appointment matters.

### Tip 53. Maps navigation.

While navigating by car, on foot, or by bike, ask Gemini for a stop along the way, what is nearby, the neighborhood, or your arrival time. Keep your attention on the road or path. Confirm a restaurant or exit on the map before you change route.

### Tip 54. Trip budgets.

Give Gemini a daily or total spending cap and ask for an itinerary, plus a couple of variations, such as a slower wellness trip and a cheaper backpacking version. Compare the trade-offs, then price the hotels, trains, and tickets yourself. A budget draft often leaves out taxes, bags, or local transport.

### Tip 55. Flight price tracking.

In AI Mode, describe the route and dates, then ask it to watch the fare. You can get an email if the price changes. Open the email link and confirm the same dates, airports, and fare class. A tracked price can move again before you pay.

## Photos and media

### Tip 56. Video Remix.

In Google Photos, open Create and use Video Remix, powered by Gemini Omni. It can relight a clip, replace a plain background, or apply a watercolor, sketch, or oil-paint look. Label a remixed clip if you share it as a record of what happened. The edit can change what the scene shows.

### Tip 57. Video maker.

Also in the Photos Create tab, video maker can build a highlight reel from pictures and clips you choose. You can apply a template and match cuts to the beat of a soundtrack. Watch the reel before sharing. Check that no private photo was included by accident.

### Tip 58. Ask Photos.

Ask Photos can make a quick touch-up or a longer edit from a description, such as removing a reflection. Say exactly what should change and what should stay. Look at the result at full size. An edit can alter a face, a sign, or a document in the background.

### Tip 59. Photos Recap.

Open the 2026 Recap at the top of Google Photos. With Gemini features in Photos turned on, the recap can add stories, themes, and captions. You can hide photos and change the soundtrack before sharing. Review every photo in the recap. A private image should not go out with a shared recap.

### Tip 60. Personal images.

With Personal Intelligence and Google apps connected, Nano Banana in the Gemini app can make an image from your preferences and Photos library, without a manual upload. Ask for a specific scene, and say what must stay accurate. Do not use a generated image as proof of a real moment.

### Tip 61. Nano Banana edits.

Nano Banana 3 can change one part of an image, such as a jacket, a sign, or a product, and leave the rest alone. It can also recolor an object with a hex code, or make a sticker on a transparent background. Compare the edit with the original. If the image will be published, say that it was edited.

## Family, account, and safety

### Tip 62. Ask Family Link.

In the Google Family Link app, Ask Family Link can check a child’s device habits and change settings in the chat, such as locking a phone for dinner, moving downtime, or adding a short amount of screen time. Confirm the child’s name and the new limit after the change. A chat command should match the setting you see in the app.

### Tip 63. SynthID Detector.

Upload an image, video, or audio clip to SynthID Detector to see whether it carries a SynthID watermark from Google or partner tools. A watermark is a useful signal. A missing watermark does not prove the file is untouched, and a watermark does not tell you whether the content is true.

### Tip 64. Ad controls.

On an ad in Search, YouTube, or Discover, open the three-dot menu to see advertiser verification and how the ad was made. That panel may include a disclosure when generative AI was used. My Ad Center is where you set ad preferences and limit sensitive topics. Check the advertiser before you click through to a payment page.

### Tip 65. Security Checkup.

Run Google Security Checkup to see signed-in devices and third-party apps connected to the account. Remove access you no longer use, and set up passkeys so a lookalike site cannot collect the password as easily. Do this from the real account settings, not from a link in an unexpected email.

### Tip 66. Scam ads.

Treat an offer that looks too good as suspect. Check the web address, and use the three-dot menu to report a suspicious ad. Google says it blocks most policy-violating ads before people see them, and it prohibits deceptive and impersonation ads. A blocked-ad rate does not make every remaining ad safe.

### Tip 67. Call Screen.

On Pixel 11, you can screen an unknown caller. Gemini asks why the person is calling and shows a live transcript, so you can join or hang up. Do not share a code, password, or payment detail because a screened call sounded official. Call the organization back on a number you already trust.

### Tip 68. Suspicious texts.

If a text looks wrong, do not open the link first. On Android, long-press the home button or navigation bar, open Circle to Search, and circle the message. You can get an overview and suggested next steps. On Android and iOS, you can also screenshot the message, open Lens in the Google app, and check the screenshot. If it asks for a login or a payment, stop.

### Tip 69. Android parental controls.

On devices that update to Android 17, parental controls live in Settings and are protected by a PIN. You can set daily screen time, schedule downtime, filter Google Play downloads by content rating, and limit or block specific apps. Set the PIN yourself, and check the limits on the child’s device after you save them.

### Tip 70. Recovery contacts.

If you lose the phone or get locked out, a recovery contact can help confirm that the sign-in is really you. You can add up to 10 people. They do not get access to the account or to your personal information. Choose people you can still reach if you lose the phone, and tell them they may be asked to help.

## Practice

Choose one tip. Write the job, the limit, and the fact you will check. Run it once. Keep the prompt or the setting only if the checked result is usable.

## Checklist

- You picked one job instead of trying all 70 tips.
- The prompt uses your material and does not invent missing facts.
- Prices, dates, citations, and availability were checked on the product or source page.
- A send, purchase, account change, or device setting still needed your confirmation.
- A missing feature was skipped instead of forced.

## Next

Review [Prompting fundamentals](/learn/prompting-fundamentals) if the first draft was vague. If the tool will act in a browser or inbox, read [Chat assistants, agents, and automations](/learn/agents-vs-chat-assistants). For the verification routine, use [How to check an AI answer](/learn/how-to-check-an-ai-answer).`,
  },
];

export function learnTrackLabel(track) {
  return LEARN_TRACKS.find((item) => item.id === track)?.label ?? track;
}

export function learnLevelLabel(level) {
  return LEARN_LEVELS[level] ?? level;
}

export function lessonBySlug(slug) {
  const key = String(slug || "")
    .trim()
    .toLowerCase();
  return LEARN_LESSONS.find((lesson) => lesson.slug === key);
}

export function lessonsForTrack(track) {
  const list = [...LEARN_LESSONS].sort((a, b) => a.order - b.order);
  if (!track || track === "all") return list;
  return list.filter((lesson) => lesson.track === track);
}

export function nextLesson(slug) {
  const current = lessonBySlug(slug);
  if (!current) return undefined;
  return [...LEARN_LESSONS]
    .sort((a, b) => a.order - b.order)
    .find((lesson) => lesson.order > current.order);
}

export function learnPageTitle(title) {
  const base = String(title || "Learning Hub").trim() || "Learning Hub";
  const suffix = " | AI Discov";
  const full = `${base}${suffix}`;
  if (full.length <= 60) return full;
  const max = Math.max(8, 60 - suffix.length - 1);
  return `${base.slice(0, max)}…${suffix}`;
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function plainTextFromMarkdown(md) {
  return String(md || "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function learnHubCrawlerHtml() {
  const items = lessonsForTrack("all")
    .map(
      (lesson) => `<li>
            <h3><a href="/learn/${escapeHtml(lesson.slug)}">${escapeHtml(lesson.title)}</a></h3>
            <p>${escapeHtml(lesson.summary)}</p>
            <p>${escapeHtml(learnTrackLabel(lesson.track))} · ${escapeHtml(learnLevelLabel(lesson.level))} · ${lesson.minutes} min</p>
          </li>`,
    )
    .join("\n          ");

  return `<div id="root">
      <main>
        <h1>Learning Hub</h1>
        <p>Short AI training lessons on AI Discov. Each lesson has a goal, a practice task, and a checklist.</p>
        <h2>Lessons</h2>
        <ul>
          ${items}
        </ul>
        <p>Browse tools on <a href="/explore">Explore</a> or product updates on <a href="/latest">Latest</a>.</p>
      </main>
    </div>`;
}

export function learnCrawlerHtml(lesson) {
  const title = String(lesson.title || "AI lesson").trim() || "AI lesson";
  const summary = String(lesson.summary || "").trim();
  const body = plainTextFromMarkdown(lesson.body || "");
  const outcomes = (lesson.outcomes || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  return `<div id="root">
      <main>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/learn">Learning Hub</a> / ${escapeHtml(title)}</nav>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(learnTrackLabel(lesson.track))} · ${escapeHtml(learnLevelLabel(lesson.level))} · ${lesson.minutes} min · Updated ${escapeHtml(lesson.updatedAt)}</p>
        ${summary ? `<p>${escapeHtml(summary)}</p>` : ""}
        ${outcomes ? `<h2>What you will learn</h2><ul>${outcomes}</ul>` : ""}
        ${
          lesson.image?.src
            ? `<figure><img src="${escapeHtml(lesson.image.src)}" alt="${escapeHtml(lesson.image.alt || title)}" width="960" height="300" /><figcaption>${escapeHtml(lesson.image.caption || "")}</figcaption></figure>`
            : ""
        }
        ${
          lesson.schema?.steps?.length
            ? `<h2>${escapeHtml(lesson.schema.title || "Schema")}</h2><p>${escapeHtml(lesson.schema.caption || "")}</p><ol>${lesson.schema.steps
                .map(
                  (step) =>
                    `<li><strong>${escapeHtml(step.title)}</strong> — ${escapeHtml(step.detail)}</li>`,
                )
                .join("")}</ol>`
            : ""
        }
        ${body ? `<p>${escapeHtml(body.slice(0, 1800))}</p>` : ""}
        <p>More lessons on the <a href="/learn">Learning Hub</a>.</p>
      </main>
    </div>`;
}
