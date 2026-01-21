'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-resume-descriptions.ts';
import '@/ai/flows/optimize-resume-keywords.ts';
import '@/ai/flows/improve-resume.ts';
import '@/ai/flows/generate-cover-letter.ts';
