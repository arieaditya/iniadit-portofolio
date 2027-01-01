import chat from "../netlify/functions/chat.mjs";

const messages = [];
for (const question of process.argv.slice(2)) {
  messages.push({ role: "user", content: question });
  const response = await chat(
    new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { origin: "http://localhost" },
      body: JSON.stringify({ messages }),
    }),
  );
  const body = await response.text();
  console.log(`\n> ${question}`);
  if (!response.ok) {
    console.log(response.status, body);
    break;
  }
  const events = body.trim().split("\n").map(JSON.parse);
  const reply = events.map(({ text = "" }) => text).join("");
  console.log(reply);
  const { sources, error } = events.at(-1);
  console.log(
    error ??
      `Sources: ${sources.map(({ title }) => title).join("; ") || "none"}`,
  );
  messages.push({ role: "assistant", content: reply });
}
