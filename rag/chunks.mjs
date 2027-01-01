import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const MAX_CHARS = 1500;

export function parseDocument(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing frontmatter`);

  const meta = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":");
      const value = line.slice(colon + 1).trim();
      return [line.slice(0, colon).trim(), value.replace(/^"(.*)"$/, "$1")];
    }),
  );
  if (!meta.title || !meta.url) throw new Error(`${file}: needs title and url`);

  const [intro, ...sections] = match[2].split(/^## /m);
  if (intro.trim()) throw new Error(`${file}: text before the first heading`);
  if (!sections.length) throw new Error(`${file}: no sections`);

  return sections.map((section) => {
    const newline = section.indexOf("\n");
    const heading = section.slice(0, newline).trim();
    const text = section.slice(newline + 1).trim();
    if (!heading || !text) throw new Error(`${file}: empty section`);
    if (text.length > MAX_CHARS) {
      throw new Error(`${file}: "${heading}" is over ${MAX_CHARS} characters`);
    }
    return {
      id: `${file.replace(/\.md$/, "")}#${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: `${meta.title} - ${heading}`,
      page: meta.title,
      url: meta.url,
      text,
    };
  });
}

export async function loadChunks(directory) {
  const files = (await readdir(directory, { recursive: true }))
    .filter((file) => file.endsWith(".md"))
    .sort();
  const documents = await Promise.all(
    files.map(async (file) =>
      parseDocument(await readFile(path.join(directory, file), "utf8"), file),
    ),
  );
  const chunks = documents.flat();
  if (new Set(chunks.map(({ id }) => id)).size !== chunks.length) {
    throw new Error("Two sections have the same id");
  }
  return chunks;
}

export const hashChunks = (chunks) =>
  createHash("sha256").update(JSON.stringify(chunks)).digest("hex");
