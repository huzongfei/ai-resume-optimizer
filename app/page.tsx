"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ResumeInput from "@/components/ResumeInput";
import AnalysisPanel from "@/components/AnalysisPanel";
import OptimizationPanel from "@/components/OptimizationPanel";

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <HeroSection />
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <ResumeInput
          resumeText={resumeText}
          setResumeText={setResumeText}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          jobTitle={jobTitle}
          setJobTitle={setJobTitle}
        />
        <AnalysisPanel resumeText={resumeText} jobDescription={jobDescription} />
        <OptimizationPanel resumeText={resumeText} jobDescription={jobDescription} jobTitle={jobTitle} />
      </div>
    </main>
  );
}
