/**
 * Writing style for the AI ingest pipeline.
 * Keep in sync with STYLE.md at the project root.
 */

export const STYLE_CHECKLIST = `STRUCTURE CHECKLIST (primary new articles):
1. Open with a concrete moment, place, year, or scene in the first 1–2 sentences. Never open with "X is a leading…" / "X is a company that…"
2. Unfold in 2–4 narrative paragraphs. Weave people, companies, products, places, and rivalries using [[slug]] wikilinks inline.
3. Then a short scannable section (## Key facts, ## Timeline, or similar) with at most 6 bullets.
4. Close with why it mattered + one surprising connection to another wiki node.
5. Length: roughly 400–800 words for a primary article; stubs stay under ~120 words.

APPEND / UPDATE RULES:
- When adding to an existing article, write only the delta in the same narrative voice.
- Prefer a short headed section or a scene-setting paragraph — never rewrite or re-copy the existing article.

FORBIDDEN:
- Résumé openers and generic praise ("visionary leader", "cutting-edge")
- Bullet-only articles
- "In conclusion" / "Overall" wrap-ups
- Inventing facts not supported by research
- Inventing near-duplicate slugs when a catalog entity already exists`;

/** Gold excerpts from seed articles — models imitate these better than adjectives. */
export const GOLD_EXCERPTS = `
GOLD STYLE EXAMPLES — match this voice exactly:

--- EXAMPLE 1 (product: claude) ---
A group of researchers walked out of [[openai]] in 2021 convinced that safety couldn't be an afterthought bolted onto a race for capability. Two years later they shipped [[claude]] — an assistant named, fittingly, after Claude Shannon, the father of information theory. It arrived weeks after [[gpt-4]] and immediately became the "thoughtful sibling" in the [[chatgpt]]-versus-everyone-else story documented at [[claude-launch-2023]].

## How it's trained differently

- Trained with [[constitutional-ai]] — models critique and revise their own answers against a written set of principles
- Layered with [[rlhf]] for helpfulness on top of that constitutional grounding
- Built around [[alignment]] research shaped by interpretability work from [[chris-olah]]

## The people behind it

Founders [[dario-amodei]] and [[daniela-amodei]] — a sister-and-brother team who both led teams at [[openai]] — built [[anthropic]] around the bet that scaling and safety research had to grow together.

--- EXAMPLE 2 (product: chatgpt) ---
[[openai]] shipped [[chatgpt]] on November 30, 2022, with a blog post so understated it barely hinted at what was coming. Five days later it had a million users; within two months it was the fastest-growing consumer application in history — a moment now remembered as [[chatgpt-launch-2022]]. Overnight, a research demo became a verb.

## Why it landed so hard

[[sam-altman]] has said the launch surprised even OpenAI's own team — it wasn't meant to be the "big" release. But it forced a "code red" at [[google]], accelerated investment at [[microsoft]] and [[meta]], and pulled [[amazon]] deeper into the AI race almost overnight.

--- EXAMPLE 3 (event: deepseek-r1-shock-2025) ---
On a Monday in late January 2025, [[nvidia]]'s stock dropped by the largest single-day dollar amount in US market history. The cause was a research paper, not a product recall: [[deepseek]]'s open-weights [[deepseek-r1]] appeared to rival [[o1]] and [[gpt-5]]-class reasoning at a fraction of the reported training cost, and investors immediately questioned whether the industry's compute-spending assumptions still held. The episode became known as the [[deepseek-r1-shock-2025]].

## The bigger questions it raised

The shock intensified US–China AI rivalry, reopened core [[scaling-laws]] debates about whether efficiency can substitute for raw compute, and sharpened concerns about whether [[alignment]] and safety research can keep pace with capability.
`;

export function buildStyleGuideBlock(): string {
  return `${STYLE_CHECKLIST}

${GOLD_EXCERPTS}`;
}
