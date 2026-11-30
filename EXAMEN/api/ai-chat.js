import { buildTutorInput, callAiProvider } from "../server/aiProvider.js";

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") return JSON.parse(req.body);
  return req.body;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = parseBody(req);
    const result = await callAiProvider({
      effort: "low",
      temperature: 0.2,
      numPredict: 700,
      input: buildTutorInput(body),
    });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.message || "AI request failed" });
  }
}
