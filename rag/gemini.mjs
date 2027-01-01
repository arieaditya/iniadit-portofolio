export const EMBEDDING_MODEL = "gemini-embedding-2";
export const CHAT_MODEL = "gemini-3.1-flash-lite";
export const DIMENSIONS = 768;

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

// This model ignores the API's task type field, so the task goes in the text.
export const asQuery = (text) => `task: question answering | query: ${text}`;
export const asDocument = ({ title, text }) =>
  `title: ${title} | text: ${text}`;

export async function embed(texts, apiKey) {
  const response = await post(
    `${EMBEDDING_MODEL}:batchEmbedContents`,
    {
      requests: texts.map((text) => ({
        model: `models/${EMBEDDING_MODEL}`,
        content: { parts: [{ text }] },
        outputDimensionality: DIMENSIONS,
      })),
    },
    apiKey,
    AbortSignal.timeout(15_000),
  );

  const { embeddings } = await response.json();
  if (embeddings?.length !== texts.length) {
    throw new Error("Embedding count does not match the request");
  }
  return embeddings.map(({ values }) => normalize(values));
}

export async function streamText({ system, contents }, apiKey) {
  const response = await post(
    `${CHAT_MODEL}:streamGenerateContent?alt=sse`,
    {
      systemInstruction: { parts: [{ text: system }] },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
        thinkingConfig: { thinkingLevel: "minimal" },
      },
    },
    apiKey,
    AbortSignal.timeout(30_000),
  );
  return readText(response.body);
}

async function post(path, body, apiKey, signal) {
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`${BASE_URL}/${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(body),
      signal,
    });
    if (response.ok) return response;

    await response.body?.cancel();
    // A 503 is a brief overload. Retrying a 429 would only use more quota.
    if (response.status === 503 && attempt === 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      continue;
    }
    const error = new Error(`Gemini request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
}

async function* readText(body) {
  const decoder = new TextDecoder();
  let buffer = "";
  for await (const bytes of body) {
    buffer += decoder.decode(bytes, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) yield* textFrom(line);
  }
  yield* textFrom(buffer);
}

function* textFrom(line) {
  if (!line.startsWith("data:")) return;
  const [candidate] = JSON.parse(line.slice(5)).candidates ?? [];
  for (const { text, thought } of candidate?.content?.parts ?? []) {
    if (text && !thought) yield text;
  }
}

export function normalize(vector) {
  const length = Math.hypot(...vector);
  return vector.map((value) => value / length);
}
