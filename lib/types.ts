/**
 * Resume analysis result from AI
 */
export interface ResumeAnalysis {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords: string[];
  summary: string;
}

/**
 * Optimized resume section
 */
export interface OptimizedSection {
  title: string;
  original: string;
  optimized: string;
  reason: string;
}

/**
 * Full optimization result
 */
export interface OptimizationResult {
  professionalSummary: string;
  experienceSections: OptimizedSection[];
  skillsSection: OptimizedSection;
  overallAdvice: string;
  targetedKeywords: string[];
}

/**
 * Job description extracted from user input
 */
export interface JobDescription {
  title: string;
  requirements: string;
  description: string;
}
