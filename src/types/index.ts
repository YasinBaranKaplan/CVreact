export interface CV {
  id: string;
  userId: string;
  fileName: string;
  filePath: string;
  uploadedAt: string;
  parsedText?: string;
}

export interface Analysis {
  id: string;
  cvId: string;
  strengths: string[];
  weaknesses: string[];
  skills: string[];
  experience: number;
  education: string[];
  languages: string[];
  createdAt: string;
}

export interface JobPosting {
  id: string;
  userId: string;
  title: string;
  description: string;
  requirements: string[];
  createdAt: string;
}

export interface MatchResult {
  id: string;
  cvId: string;
  jobId: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  analysis: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

