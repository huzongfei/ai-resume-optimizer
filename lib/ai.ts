import OpenAI from "openai";

/**
 * Get a configured OpenRouter (OpenAI-compatible) client.
 * Lazily initializes to avoid build-time errors when API key is missing.
 */
let client: OpenAI | null = null;

export function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY || "",
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "AI Resume Optimizer",
      },
    });
  }
  return client;
}

export const DEFAULT_MODEL = "google/gemini-2.0-flash-001";

export interface AnalyzeOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export async function callAI(
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
  options: AnalyzeOptions = {}
) {
  const { model = DEFAULT_MODEL, temperature = 0.7, maxTokens = 4096 } = options;
  const openai = getClient();

  const completion = await openai.chat.completions.create({
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No response from AI model");
  }

  return JSON.parse(content);
}
