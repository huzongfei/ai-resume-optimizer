import OpenAI from "openai";

/**
 * Get a configured Zhipu GLM (OpenAI-compatible) client.
 * Lazily initializes to avoid build-time errors when API key is missing.
 */
let client: OpenAI | null = null;

export function getClient(): OpenAI {
  const apiKey = process.env.ZHIPU_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Missing ZHIPU_API_KEY environment variable. " +
      "Please set it in Vercel Dashboard → Settings → Environment Variables."
    );
  }
  if (!client) {
    client = new OpenAI({
      baseURL: "https://open.bigmodel.cn/api/paas/v4/",
      apiKey,
    });
  }
  return client;
}

export const DEFAULT_MODEL = "glm-4-flash";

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
