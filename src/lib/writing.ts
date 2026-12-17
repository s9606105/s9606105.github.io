// ---------------------------------------------------------------------------
// Articles for the /writing section. `body` is markdown — write freely,
// it renders through react-markdown + remark-gfm (tables, strikethrough,
// etc. all work). Set `draft: false` once an article is actually ready;
// draft articles still render (marked with a badge) so you can preview
// them in place before flipping the flag.
// ---------------------------------------------------------------------------

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, e.g. "2026-07-16"
  tags: string[];
  draft: boolean;
  body: string;
};

export const articles: Article[] = [
  {
    slug: "embed-vs-reference-decision-matrix",
    title: "Embed vs. Reference: A Decision Matrix for MongoDB Schema Design",
    excerpt:
      "Why 'it depends' isn't a good enough answer for a mixed-seniority team, and the criteria-based framework I built instead of relying on rules of thumb.",
    date: "TODO: 2026-XX-XX",
    tags: ["MongoDB", "Schema Design", "Architecture"],
    draft: true,
    body: `TODO — expand the team tech talk into a full write-up.

Suggested shape, delete once you've written the real thing:

1. **The problem** — what specifically kept going wrong before there was a shared framework (a real incident or two makes this land).
2. **Why "it depends" wasn't good enough** — for a mixed-seniority team specifically.
3. **The matrix itself** — walk through the six criteria (read pattern, growth, write frequency, document size, consistency, reusability), each with a concrete example from real schemas you've worked with.
4. **Where it's already paid off** — a real before/after, or a review it changed the outcome of.

The interactive version of this matrix already lives on the [work page](/#work) — this article is the long-form companion, so it's fine to link back to it instead of repeating the whole table here.`,
  },
  {
    slug: "rag-behind-a-data-perimeter",
    title: "Retrieving Safely: RAG Architecture Behind a Data Perimeter",
    excerpt:
      "Notes on building VaultAgent — pairing Milvus with self-hosted LLM inference when the constraint isn't latency or cost, it's that the data can't leave infrastructure you control.",
    date: "TODO: 2026-XX-XX",
    tags: ["RAG", "Milvus", "Local LLMs", "Security"],
    draft: true,
    body: `> Draft note: this is written from VaultAgent's real architecture. Still marked draft because it hasn't had a voice/accuracy pass yet — read it, fix anything that doesn't sound like you, then flip \`draft\` to \`false\`.

Most RAG write-ups start with the retrieval algorithm. This one starts with the constraint that made the algorithm the *second* problem: none of the source documents were allowed to leave infrastructure we controlled. Not "encrypted in transit to a vendor," not "covered by a DPA" — physically not allowed to touch a third-party model API. That single constraint ruled out the fastest path (call a hosted LLM, done) and made everything downstream harder on purpose.

## The shape of the problem

VaultAgent is built around a tagline I keep coming back to when a design choice gets debated: **switchable LLMs, specialized memories, total privacy.** Each of those three words is a constraint I had to design against, not a feature to bolt on after:

- **Switchable LLMs** — the inference engine is oMLX in development and vLLM in production, behind the same OpenAI-compatible interface. Nothing upstream should care which one is running.
- **Specialized memories** — different knowledge domains (a finance corpus, a policy corpus, a contracts corpus) needed to stay isolated from each other, not blended into one giant index.
- **Total privacy** — the actual hard constraint. Every dependency — system tools, embedding models, the reranker — has to vendor into the project directory instead of relying on anything installed globally, so the whole stack can eventually ship air-gapped.

## Architecture

The pipeline is deliberately staged, not a single black box:

\`\`\`
data/raw/*.pdf
    │
    ▼  ETL — parse → clean → chunk → extract features
data/processed/*.json   (EnrichedChunk: text, page number, keywords, source)
    │
    ▼  Embed (BGE-M3) → upsert into Milvus (HNSW / COSINE)
Milvus + PostgreSQL (chunk metadata, kept in sync)
    │
    ▼  Stage 1: vector search for candidates
    ▼  Stage 2: reranker narrows the candidates
Top SearchResult (chunk text + file name + page number + scores)
    │
    ▼  Prompt builder injects "[source: file.pdf, page N]" citations
    ▼  Sliding-window memory
    ▼  Self-hosted LLM, streamed
Answer + citations, or an honest "I don't know"
\`\`\`

The two-stage retrieval (cheap vector search first, expensive reranker second) exists because a single HNSW pass over a large index returns *plausible* matches, not necessarily the *best* ones — the reranker's job is to re-score a small candidate set against the actual query text, which is slower per-item but only has to run on a small candidate set instead of the whole collection.

## The system prompt does more work than the model

The part of this I'd defend hardest in a review isn't the retrieval math — it's the layered system prompt, specifically the middle layer. It exists for one reason: **when the retrieved context doesn't actually answer the question, the model has to say so instead of confabulating something plausible.** That's not a nice-to-have for an internal knowledge tool; a confident wrong answer is worse than no answer, because nobody double-checks a confident answer. The prompt is structured so language-matching, hallucination-refusal, and scope boundaries are each their own layer rather than one paragraph trying to do all three — easier to test each one in isolation, and easier to change one without breaking the others.

## What I'd do differently, and what's next

Self-hosting inference isn't free, and I don't think a RAG write-up is honest if it skips that part. Running your own model means you own the latency, the GPU cost, and the "why is this slower than ChatGPT" conversation — none of which a hosted API makes you think about. The trade was worth it here because the constraint wasn't negotiable, not because self-hosting is always the right call.

The retrieval method was later improved in a work project, so this write-up describes the earlier version of the system rather than the current best approach.`,
  },
  {
    slug: "leading-a-mixed-seniority-team",
    title: "Leading a Mixed-Seniority Engineering Team",
    excerpt:
      "On treating architecture decisions as translation work, and why a design that can't survive being explained to the least experienced person in the room isn't ready yet.",
    date: "TODO: 2026-XX-XX",
    tags: ["Leadership", "Engineering Management"],
    draft: true,
    body: `TODO — this one can draw directly from the [about page](/about) leadership section, but with real examples.

Suggested shape, delete once you've written the real thing:

1. **A specific moment** this philosophy came from — a design review that went sideways, or one that went unexpectedly well.
2. **What "translation" looks like day to day** — a concrete example of turning an architecture decision into something a junior engineer could execute confidently.
3. **Where it breaks down** — no framework is perfect; what's the edge case where "explain it to the least experienced person" isn't the right bar?`,
  },
];

/**
 * What the site actually publishes. Drafts stay in `articles` above (they are
 * the source for the eventual write-ups) but are only rendered by `next dev`,
 * so a placeholder date or a "TODO" body is never exported to the live site.
 */
export const visibleArticles: Article[] = articles.filter(
  (a) => !a.draft || process.env.NODE_ENV === "development"
);
