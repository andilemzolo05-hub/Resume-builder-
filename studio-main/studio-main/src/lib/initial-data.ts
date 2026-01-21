import { type ResumeData } from './types';

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Your Name',
    title: 'Professional Title',
    email: 'your.email@example.com',
    phone: '(123) 456-7890',
    linkedin: 'linkedin.com/in/yourprofile',
    photoUrl: '',
  },
  industry: 'Technology',
  summary:
    'A brief, engaging summary of your career, skills, and professional aspirations. Tailor this to the job you are applying for.',
  experience: [
    {
      role: 'Job Title',
      company: 'Company Name',
      date: 'Month Year - Present',
      description:
        '- Managed key projects, delivering them on time and within budget.\n- Collaborated with cross-functional teams to develop new features.\n- Mentored junior team members, fostering a culture of growth.',
    },
  ],
  education: [
    {
      institution: 'University Name',
      degree: 'Degree, Major',
      date: 'Month Year - Month Year',
      description: '',
      type: 'education',
    },
  ],
  skills: [
    { name: 'Project Management', level: 90 },
    { name: 'React & Next.js', level: 80 },
    { name: 'Agile Methodologies', level: 85 },
  ],
};
