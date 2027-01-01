import { answer, parseMessages } from "../../rag/chat.mjs";
import { CONTACT_EMAIL } from "../../rag/prompt.mjs";

const MAX_BODY_BYTES = 64 * 1024;
const BUSY = "The assistant is busy right now. Please try again in a minute.";
const FAILED = `Something went wrong. Please try again, or email ${CONTACT_EMAIL}.`;

const fail = (status, error) =>
  Response.json(
    { error },
    { status, headers: { "cache-control": "no-store" } },
  );

const isSameOrigin = (request) => {
  const origin = request.headers.get("origin");
  return (
    URL.canParse(origin) && new URL(origin).host === new URL(request.url).host
  );
};

async function readBody(request) {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES)
    return null;
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > MAX_BODY_BYTES) return null;
  return new TextDecoder().decode(bytes);
}

const messageFor = ({ status }) =>
  status === 429 || status === 503 ? BUSY : FAILED;

// Only the error is logged. Visitors' questions must stay out of the logs.
const logError = (error) => console.error("chat failed:", error.message);

async function* toLines({ text, sources }) {
  const line = (event) => `${JSON.stringify(event)}\n`;
  let reply = "";
  try {
    for await (const part of text) {
      reply += part;
      yield line({ text: part });
    }
    if (!reply) throw new Error("empty answer");
    // Answers that send the visitor to email did not come from these pages.
    yield line({ sources: reply.includes(CONTACT_EMAIL) ? [] : sources });
  } catch (error) {
    logError(error);
    yield line({ error: messageFor(error) });
  }
}

export default async function chat(request) {
  if (!isSameOrigin(request)) return fail(403, "Forbidden.");

  const body = await readBody(request);
  if (body === null) return fail(413, "The conversation is too long.");

  let messages;
  try {
    messages = parseMessages(JSON.parse(body)?.messages);
  } catch {
    messages = null;
  }
  if (!messages)
    return fail(400, "Please send a question of up to 2,000 characters.");

  try {
    const result = await answer(messages, process.env.GEMINI_API_KEY);
    return new Response(
      ReadableStream.from(toLines(result)).pipeThrough(new TextEncoderStream()),
      {
        headers: {
          "content-type": "application/x-ndjson; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
        },
      },
    );
  } catch (error) {
    logError(error);
    const busy = error.status === 429 || error.status === 503;
    return fail(busy ? 503 : 500, messageFor(error));
  }
}

export const config = {
  path: "/api/chat",
  method: "POST",
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};
