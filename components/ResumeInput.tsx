"use client";

import { useState, useRef, useCallback } from "react";
import FileUpload from "./FileUpload";

interface ResumeInputProps {
  onAnalyze?: (resume: string, jobDesc: string) => void;
  onOptimize?: (resume: string, jobDesc: string, jobTitle: string) => void;
  resumeText: string;
  setResumeText: (text: string) => void;
  jobDescription: string;
  setJobDescription: (text: string) => void;
  jobTitle: string;
  setJobTitle: (text: string) => void;
}

export default function ResumeInput({
  resumeText,
  setResumeText,
  jobDescription,
  setJobDescription,
  jobTitle,
  setJobTitle,
}: ResumeInputProps) {
  const [activeTab, setActiveTab] = useState<"resume" | "job">("resume");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (activeTab === "resume") {
        setResumeText(text);
      } else {
        setJobDescription(text);
      }
    } catch {
      // Clipboard access denied, fall back to manual input
    }
  }, [activeTab, setResumeText, setJobDescription]);

  return (
    <section className="mt-12 fade-in">
      {/* Tab selector */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex rounded-lg bg-gray-100 p-1">
          <button
            onClick={() => setActiveTab("resume")}
            className={`rounded-md px-5 py-2 text-sm font-medium transition-all ${
              activeTab === "resume"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📄 我的简历
          </button>
          <button
            onClick={() => setActiveTab("job")}
            className={`rounded-md px-5 py-2 text-sm font-medium transition-all ${
              activeTab === "job"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            🎯 目标岗位
          </button>
        </div>

        <button
          onClick={handlePaste}
          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          粘贴
        </button>
      </div>

      {/* File upload */}
      <div className="mb-6 flex justify-center">
        <FileUpload onText={(text) => setResumeText(text)} />
      </div>

      {/* Input area */}
      <div className="space-y-6">
        {activeTab === "resume" ? (
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              粘贴你的简历内容
            </label>
            <textarea
              ref={textareaRef}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="在此粘贴你的简历内容...&#10;&#10;支持粘贴 Word/PDF 复制的文本，包含：个人信息、工作经历、教育背景、技能等"
              className="w-full min-h-[280px] resize-y rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            />
            <div className="mt-2 flex justify-end">
              <span className="text-xs text-gray-400">
                {resumeText.length} 字符
              </span>
            </div>
          </div>
        ) : (
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              目标岗位名称（可选）
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="例如：高级前端工程师、产品经理..."
              className="mb-4 w-full rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            />
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              粘贴目标岗位描述（选填，填写后优化更精准）
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="在此粘贴目标岗位的 JD（职位描述）...&#10;&#10;可以从招聘网站复制岗位要求、职责描述等内容。填写后 AI 会针对性地优化你的简历以匹配该岗位。"
              className="w-full min-h-[200px] resize-y rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        )}
      </div>
    </section>
  );
}
