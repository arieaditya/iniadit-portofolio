import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { hashChunks, loadChunks, parseDocument } from "./chunks.mjs";
import { asQuery, embed } from "./gemini.mjs";
import { search } from "./search.mjs";

const readJson = async (file) =>
  JSON.parse(await readFile(new URL(file, import.meta.url), "utf8"));

const index = await readJson("index.json");
const cases = await readJson("search-cases.json");
let vectors;

before(async () => {
  vectors = await embed(
    cases.map(({ question }) => asQuery(question)),
    process.env.GEMINI_API_KEY,
  );
});

test("the index matches the knowledge files", async () => {
  const chunks = await loadChunks(
    fileURLToPath(new URL("../knowledge", import.meta.url)),
  );
  assert.equal(index.hash, hashChunks(chunks), "run npm run build-rag");
});

test("expected sections exist in the index", () => {
  const ids = new Set(index.chunks.map(({ id }) => id));
  const missing = cases.flatMap((c) => c.expect).filter((id) => !ids.has(id));
  assert.deepEqual(missing, []);
});

test("documents without frontmatter are rejected", () => {
  assert.throws(
    () => parseDocument("## Heading\n\nText", "a.md"),
    /frontmatter/,
  );
});

test("search sorts by score and applies the limits", () => {
  const sample = {
    chunks: [
      { id: "low", vector: [0, 1] },
      { id: "high", vector: [1, 0] },
      { id: "middle", vector: [0.6, 0.8] },
    ],
  };
  const ids = (options) => search(sample, [1, 0], options).map(({ id }) => id);
  assert.deepEqual(ids({ limit: 2, minScore: 0 }), ["high", "middle"]);
  assert.deepEqual(ids({ minScore: 0.7 }), ["high"]);
});

for (const [i, { question, expect }] of cases.entries()) {
  if (!expect.length) {
    test(`finds nothing for an unrelated question: ${question}`, () => {
      assert.deepEqual(search(index, vectors[i]), []);
    });
    continue;
  }
  test(`finds the right section: ${question}`, () => {
    const found = search(index, vectors[i], { limit: 3 }).map(({ id }) => id);
    assert.ok(
      expect.some((id) => found.includes(id)),
      `got ${found.join(", ")}`,
    );
  });
}
