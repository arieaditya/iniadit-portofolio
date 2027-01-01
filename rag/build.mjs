import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { hashChunks, loadChunks } from "./chunks.mjs";
import { asDocument, DIMENSIONS, embed, EMBEDDING_MODEL } from "./gemini.mjs";

const fromHere = (file) => fileURLToPath(new URL(file, import.meta.url));

const chunks = await loadChunks(fromHere("../knowledge"));
const vectors = await embed(chunks.map(asDocument), process.env.GEMINI_API_KEY);
const index = {
  model: EMBEDDING_MODEL,
  dimensions: DIMENSIONS,
  hash: hashChunks(chunks),
  chunks: chunks.map((chunk, i) => ({
    ...chunk,
    vector: vectors[i].map((value) => Number(value.toFixed(6))),
  })),
};

await writeFile(fromHere("index.json"), `${JSON.stringify(index)}\n`);
console.log(`Indexed ${chunks.length} sections`);
