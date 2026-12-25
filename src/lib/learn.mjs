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

Use [How to check an AI answer](/learn/how-to-check-an-ai-answer) before you publish anything important. If you still need a product, go back to [How to choose an AI tool](/learn/how-to-choose-an-ai-tool). To practice with a current public list, try [How to use an AI tip list on a real job](/learn/use-ai-tips-on-a-real-job).`,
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

Pair this lesson with [How to check an AI answer](/learn/how-to-check-an-ai-answer). If a tool will act on systems, not just draft text, read [Agents vs chat assistants](/learn/agents-vs-chat-assistants). To practice with a current public tip list, continue with [How to use an AI tip list on a real job](/learn/use-ai-tips-on-a-real-job).`,
  },
  {
    slug: "use-ai-tips-on-a-real-job",
    title: "How to use an AI tip list on a real job",
    summary:
      "A practice lesson on turning Google’s 2026 tips and prompts into one checked workflow, instead of copying a long list into chat.",
    track: "practice",
    level: "beginner",
    minutes: 15,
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
    body: `On December 21, 2026, Google published [70 of our most helpful tips and prompts of 2026](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/). The same roundup was shared by [News from Google](https://x.com/NewsFromGoogle/status/2135763894199050439). It covers Gemini, Search, Chrome, Maps, Photos, and other Google tools.

A list like that is useful as a menu. It is not a lesson by itself. Copying all 70 tips into a chat will not finish your work, and some features depend on the account, device, language, or region.

## Lesson goal

You will take one published tip, turn it into a prompt for a real job, and check the result before you use it.

## 1. Treat the list as a menu

Google grouped the roundup around everyday jobs: documents and inbox work, an assistant that can see or hear, study, building apps, shopping, travel, photos, and account safety.

Start from the job, not from the feature name:

- Writing: resume bullets, meeting notes, a follow-up email
- Research: a dense page, a spreadsheet, a set of sources
- Planning: a trip budget, a flight price, a saved place
- Checking: a citation, a suspicious text, an AI watermark

If you do not have that job this week, skip the tip. Trying a feature is not the same as finishing work.

## 2. Adapt the sample prompt

Google’s resume tip includes a sample prompt. The useful parts are the role, the source notes, the number of bullets, and the tone. A copied prompt still needs your material.

A safer version for practice: “Act as a professional resume writer. Use only the notes below. Turn them into four resume bullets for a [role]. Start each bullet with an action verb. Do not invent numbers, employers, or dates. If a result is not in the notes, write not stated. Keep the tone clear and ATS-friendly. Notes: [paste your notes]. Job description: [paste the target role].”

The same pattern works for other tips in the roundup. Google’s gift prompt asks for a person, hobbies, and a dollar cap. Google’s leftover-recipe prompt asks for the ingredients you actually have and a time limit. Google’s Gmail subscription prompt asks for the service, monthly cost, and next renewal date. In each case, the constraint is what makes the answer usable.

Do not paste a resume, inbox, tax file, or customer record into a personal tool unless your workplace allows it. See [Using AI at work safely](/learn/using-ai-at-work-safely).

## 3. Match the tip to the tool you can actually open

The roundup mixes chat prompts with product features. Examples from the official list:

- Gemini in Chrome can summarize a page beside the site you are reading.
- Google Sheets can fill cells with Gemini and attach web citations, which Google says you can open to double-check facts.
- Auto browse in Gemini in Chrome can take multi-step browser tasks, and Google says it asks for confirmation before sensitive steps.
- The Gemini agent can stage drafts or calendar items, and Google says important actions need a voice or one-tap approval.
- SynthID Detector can check whether an image, video, or audio clip carries a SynthID watermark from Google or partner tools.

Availability is not universal. The same article ties some tips to Pixel devices, paid plans, or specific apps. Open the current product page before you plan work around a feature. If the feature is missing, use the underlying job with a tool you already have: summarize the page, list the fees, or compare the two options.

[Gemini](/tools/gemini) is in the catalog if you want the product page. This lesson does not assume you should switch tools.

## 4. Check the result, including citations

A citation, a price, a renewal date, or a flight fare is a claim. Open the source.

For the Sheets tip, click the cell citation and confirm the page actually supports the number. For a trip plan, check dates and prices on the airline or hotel page. For a subscription list, open the receipt.

A SynthID hit is evidence that a watermark was found. No hit does not prove the file is untouched, because not every generator uses SynthID. Use [How to check an AI answer](/learn/how-to-check-an-ai-answer) for the rest of the verification routine.

If the tool can send, buy, delete, or change a setting, stop at the draft. Confirm the action yourself.

## 5. Keep only the prompt that survived the check

When the checked result is usable, save three lines:

- the job
- the prompt
- what you had to correct

That saved prompt is the learning outcome. The other 69 tips can wait until you have those jobs.

## Practice

Open the official Google roundup. Pick one tip that matches a job you have this week. Rewrite the prompt with your own constraints. Run it once. Check every number, name, date, or citation against the original source. Keep the prompt only if you would use the result.

## Checklist

- You chose one job, not the whole list.
- The prompt includes your source material and a limit.
- Missing facts are marked, not invented.
- Citations, prices, and dates were opened, not trusted from the summary.
- Sensitive files stayed out of a tool your workplace does not allow.
- Any send, purchase, or account change still needs your confirmation.

## Next

Review [Prompting fundamentals](/learn/prompting-fundamentals) if the first draft was vague. If the tool will act in a browser or inbox, read [Chat assistants, agents, and automations](/learn/agents-vs-chat-assistants).`,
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
            ? `<figure><img src="${escapeHtml(lesson.image.src)}" alt="${escapeHtml(lesson.image.alt || title)}" width="960" height="540" /><figcaption>${escapeHtml(lesson.image.caption || "")}</figcaption></figure>`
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
