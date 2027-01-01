export const EMBEDDING_MODEL = "gemini-embedding-2";
export const DIMENSIONS = 768;

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

// This model ignores the API's task type field, so the task goes in the text.
export const asQuery = (text) => `task: question answering | query: ${text}`;
export const asDocument = ({ title, text }) =>
  `title: ${title} | text: ${text}`;

export async function embed(texts, apiKey) {
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  const response = await fetch(
    `${BASE_URL}/${EMBEDDING_MODEL}:batchEmbedContents`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        requests: texts.map((text) => ({
          model: `models/${EMBEDDING_MODEL}`,
          content: { parts: [{ text }] },
          outputDimensionality: DIMENSIONS,
        })),
      }),
      signal: AbortSignal.timeout(20_000),
    },
  );

  if (!response.ok) {
    const error = new Error(`Embedding request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  const { embeddings } = await response.json();
  if (embeddings?.length !== texts.length) {
    throw new Error("Embedding count does not match the request");
  }
  return embeddings.map(({ values }) => normalize(values));
}

export function normalize(vector) {
  const length = Math.hypot(...vector);
  return vector.map((value) => value / length);
}
