// Serves the built site together with the chat function, which
// `gatsby serve` cannot run.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import chat from "../netlify/functions/chat.mjs";

const PORT = Number(process.env.PORT ?? 9138);
const ROOT = fileURLToPath(new URL("../public/", import.meta.url));
const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function serveFile(pathname) {
  const file = path.join(ROOT, decodeURIComponent(pathname));
  if (!file.startsWith(ROOT)) return new Response("Not found", { status: 404 });
  const target = file.endsWith(path.sep) ? path.join(file, "index.html") : file;
  try {
    const type = TYPES[path.extname(target)] ?? "application/octet-stream";
    return new Response(await readFile(target), {
      headers: { "content-type": type },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const response =
      url.pathname === "/api/chat" && req.method === "POST"
        ? await chat(
            new Request(url, {
              method: "POST",
              headers: req.headers,
              body: Readable.toWeb(req),
              duplex: "half",
            }),
          )
        : await serveFile(url.pathname);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    await pipeline(Readable.fromWeb(response.body), res);
  } catch (error) {
    if (error.code === "ERR_STREAM_PREMATURE_CLOSE") return;
    console.error(error.message);
    res.destroy();
  }
});

server.listen(PORT, "127.0.0.1", () =>
  console.log(`Preview with chat: http://localhost:${PORT}`),
);
