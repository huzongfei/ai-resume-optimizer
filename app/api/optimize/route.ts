import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";
import { getOptimizePrompt, OPTIMIZE_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resume, jobDescription, jobTitle } = body as {
      resume: string;
      jobDescription?: string;
      jobTitle?: string;
    };

    if (!resume || resume.trim().length < 50) {
      return NextResponse.json(
        { error: "简历内容太短，请至少输入50个字符" },
        { status: 400 }
      );
    }

    const prompt = getOptimizePrompt(resume, jobDescription || "", jobTitle || "");

    const result = await callAI(
      [
        { role: "system", content: OPTIMIZE_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      { temperature: 0.7 }
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("Optimization error:", error);
    return NextResponse.json(
      { error: "优化失败，请稍后重试" },
      { status: 500 }
    );
  }
}
