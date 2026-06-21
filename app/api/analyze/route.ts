import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";
import { getAnalyzePrompt, ANALYSIS_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resume, jobDescription } = body as {
      resume: string;
      jobDescription?: string;
    };

    if (!resume || resume.trim().length < 50) {
      return NextResponse.json(
        { error: "简历内容太短，请至少输入50个字符" },
        { status: 400 }
      );
    }

    const prompt = getAnalyzePrompt(resume, jobDescription || "");

    const result = await callAI(
      [
        { role: "system", content: ANALYSIS_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      { temperature: 0.5 }
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "分析失败，请稍后重试" },
      { status: 500 }
    );
  }
}
