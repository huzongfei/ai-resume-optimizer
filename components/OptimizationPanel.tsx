"use client";

import { useState } from "react";
import type { OptimizationResult } from "@/lib/types";

interface OptimizationPanelProps {
  resumeText: string;
  jobDescription: string;
  jobTitle: string;
}

export default function OptimizationPanel({ resumeText, jobDescription, jobTitle }: OptimizationPanelProps) {
  const [optimizing, setOptimizing] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const optimize = async () => {
    if (!resumeText.trim()) return;

    setOptimizing(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: resumeText,
          jobDescription,
          jobTitle,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "优化失败");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "优化出错");
    } finally {
      setOptimizing(false);
    }
  };

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="mt-12 fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          AI 简历优化
        </h2>
        <button
          onClick={optimize}
          disabled={optimizing || !resumeText.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-700 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {optimizing ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              优化中...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              开始优化
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-6 space-y-6">
          {/* Professional Summary */}
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-6">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-indigo-700">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
              </svg>
              优化后的个人简介
            </h3>
            <p className="text-sm leading-relaxed text-gray-700">
              {result.professionalSummary}
            </p>
          </div>

          {/* Experience sections */}
          {result.experienceSections.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                工作经历优化
              </h3>
              {result.experienceSections.map((exp, i) => {
                const key = `exp-${i}`;
                const isExpanded = expandedSections[key];
                return (
                  <div key={i} className="mb-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <button
                      onClick={() => toggleSection(key)}
                      className="flex w-full items-center justify-between text-left"
                    >
                      <span className="text-sm font-semibold text-gray-800">
                        第 {i + 1} 段经历
                      </span>
                      <svg
                        className={`h-5 w-5 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>
                    {isExpanded && (
                      <div className="mt-4 space-y-4 fade-in">
                        <div>
                          <p className="mb-1 text-xs font-medium text-gray-400 uppercase">原始内容</p>
                          <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                            {exp.original}
                          </p>
                        </div>
                        <div>
                          <p className="mb-1 text-xs font-medium text-green-600 uppercase">优化后</p>
                          <p className="rounded-lg bg-green-50 p-3 text-sm text-gray-800">
                            {exp.optimized}
                          </p>
                        </div>
                        <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
                          <span className="font-medium">优化说明：</span>
                          {exp.reason}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Skills */}
          {result.skillsSection && (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                技能优化
              </h3>
              <p className="mb-2 text-sm leading-relaxed text-gray-800">
                {result.skillsSection.optimized}
              </p>
              <p className="text-xs text-gray-500">{result.skillsSection.reason}</p>
            </div>
          )}

          {/* Targeted Keywords */}
          {result.targetedKeywords.length > 0 && (
            <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-6">
              <h3 className="mb-3 text-sm font-semibold text-purple-700">
                推荐关键词
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.targetedKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Overall advice */}
          {result.overallAdvice && (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                整体建议
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                {result.overallAdvice}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
