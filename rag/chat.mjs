import { asQuery, embed, streamText } from "./gemini.mjs";
import index from "./index.json" with { type: "json" };
import { SYSTEM_PROMPT } from "./prompt.mjs";
import { search } from "./search.mjs";

export const MAX_MESSAGE_CHARS = 2000;
const MAX_HISTORY = 12;
const MAX_HITS = 5;
const MAX_SOURCES = 3;
// Greetings score up to 0.65 against some sections without being about them.
const MIN_SOURCE_SCORE = 0.66;
const SOURCE_SCORE_GAP = 0.05;

// The context markers are removed so a visitor cannot fake a context block.
const clean = (text) =>
  text
    .replace(/[^\P{Cc}\n\t]/gu, "")
    .replace(/<<<|>>>/g, "")
    .trim();

export function parseMessages(input) {
  if (!Array.isArray(input) || !input.length) return null;

  const messages = [];
  for (const message of input.slice(-MAX_HISTORY)) {
    const { role, content } = message ?? {};
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    if (role === "user" && content.length > MAX_MESSAGE_CHARS) return null;
    const text = clean(content.slice(0, MAX_MESSAGE_CHARS * 2));
    if (text) messages.push({ role, content: text });
  }

  const firstQuestion = messages.findIndex(({ role }) => role === "user");
  if (firstQuestion === -1 || messages.at(-1).role !== "user") return null;
  return messages.slice(firstQuestion);
}

// A follow-up such as "tell me more" means little alone, so it is also
// searched together with the question before it.
export function searchQueries(messages) {
  const questions = messages.filter(({ role }) => role === "user");
  const latest = questions.at(-1).content;
  const previous = questions.at(-2)?.content;
  return previous ? [latest, `${previous}\n${latest}`] : [latest];
}

async function findContext(messages, apiKey) {
  const vectors = await embed(searchQueries(messages).map(asQuery), apiKey);
  const best = new Map();
  for (const hit of vectors.flatMap((vector) => search(index, vector))) {
    if (!(best.get(hit.id)?.score >= hit.score)) best.set(hit.id, hit);
  }
  return [...best.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_HITS);
}

export function toSources(hits) {
  const minScore = Math.max(
    MIN_SOURCE_SCORE,
    hits[0]?.score - SOURCE_SCORE_GAP,
  );
  const pages = new Map();
  for (const { page, url, score } of hits) {
    if (score >= minScore && !url.startsWith("mailto:")) pages.set(url, page);
  }
  return [...pages]
    .slice(0, MAX_SOURCES)
    .map(([url, title]) => ({ title, url }));
}

export function toContents(messages, hits) {
  const context = hits.length
    ? hits.map(({ title, text }) => `## ${title}\n${text}`).join("\n\n")
    : "(Nothing relevant was found.)";
  return messages.map(({ role, content }, i) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [
      {
        text:
          i === messages.length - 1
            ? `<<<CONTEXT\n${context}\nCONTEXT>>>\n\nVisitor's question:\n${content}`
            : content,
      },
    ],
  }));
}

export async function answer(messages, apiKey) {
  const hits = await findContext(messages, apiKey);
  const text = await streamText(
    { system: SYSTEM_PROMPT, contents: toContents(messages, hits) },
    apiKey,
  );
  return { text, sources: toSources(hits) };
}
