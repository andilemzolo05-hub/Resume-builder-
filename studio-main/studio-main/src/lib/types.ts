export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  photoUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  date: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  date: string;
  description: string;
  type: 'education' | 'certificate';
}

export interface Skill {
  name: string;
  level: number;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  industry: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
}
