/**
 * Resume text parser - extracts sections from plain text resume
 */

export interface ResumeSections {
  summary: string;
  experience: Array<{ title: string; company: string; period: string; content: string }>;
  education: Array<{ school: string; degree: string; period: string }>;
  skills: string;
  projects: string;
}

export function parseResume(text: string): ResumeSections {
  const sections = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);

  const result: ResumeSections = {
    summary: "",
    experience: [],
    education: [],
    skills: "",
    projects: "",
  };

  let currentSection: string | null = null;
  let buffer: string[] = [];

  const sectionRegex = /^(?:个人简介|自我评价|工作经历|工作经|工作经验|教育经历|教育背景|专业技能|技能专长|技能|项目经验|项目经历|主修课程|证书资格|荣誉奖项)/i;

  for (const line of sections) {
    const match = line.match(sectionRegex);
    if (match) {
      flushBuffer();
      currentSection = match[0];
      continue;
    }

    buffer.push(line);
  }

  flushBuffer();
  return result;

  function flushBuffer() {
    const content = buffer.join(" ");
    if (currentSection === "个人简介" || currentSection === "自我评价") {
      result.summary = content;
    } else if (currentSection === "工作经历" || currentSection === "工作经") {
      // Simple split by blank lines within experience
      result.experience.push({
        title: content.slice(0, 50),
        company: content.slice(50, 100) || "未知公司",
        period: "",
        content,
      });
    } else if (currentSection === "技能" || currentSection === "专业技能" || currentSection === "技能专长") {
      result.skills = content;
    } else if (currentSection === "项目经验" || currentSection === "项目经历") {
      result.projects = content;
    }
    buffer = [];
    currentSection = null;
  }
}
