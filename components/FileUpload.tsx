"use client";

import { useRef, useState } from "react";

interface FileUploadProps {
  onText: (text: string) => void;
}

export default function FileUpload({ onText }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    setFileName(file.name);

    if (file.type === "application/pdf") {
      // For PDF, we rely on the user copying text from the PDF
      // and pasting it, since we can't parse PDFs client-side easily
      alert(
        "PDF 文件请先复制其中的文本内容，然后粘贴到简历输入框中。"
      );
      return;
    }

    // Handle .txt and .docx (basic .txt extraction)
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) {
        onText(text);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => fileInputRef.current?.click()}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
        isDragging
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.md,.csv"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="flex flex-col items-center gap-2">
        <svg
          className={`h-8 w-8 transition-colors ${
            isDragging ? "text-blue-500" : "text-gray-400"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
        {fileName ? (
          <p className="text-sm font-medium text-green-600">
            已加载：{fileName}
          </p>
        ) : (
          <>
            <p className="text-sm text-gray-500">
              点击或拖拽文件到此处
            </p>
            <p className="text-xs text-gray-400">
              支持 .txt、.md 文件（PDF 请复制文本后粘贴）
            </p>
          </>
        )}
      </div>
    </div>
  );
}
