'use server';

/**
 * @fileOverview Flow to analyze a resume and suggest improvements.
 *
 * - improveResume - A function that provides suggestions to improve resume content.
 * - ImproveResumeInput - The input type for the improveResume function.
 * - ImproveResumeOutput - The return type for the improveResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveResumeInputSchema = z.object({
  resumeContent: z.string().describe("The full text content of the user's current resume."),
  industry: z.string().describe('The target industry for the resume.'),
  role: z.string().describe('The target role for the resume.'),
});
export type ImproveResumeInput = z.infer<
  typeof ImproveResumeInputSchema
>;

const ImproveResumeOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('Actionable suggestions to improve the resume, formatted as markdown.'),
});
export type ImproveResumeOutput = z.infer<
  typeof ImproveResumeOutputSchema
>;

export async function improveResume(
  input: ImproveResumeInput
): Promise<ImproveResumeOutput> {
  return improveResumeFlow(input);
}

const improveResumePrompt = ai.definePrompt({
  name: 'improveResumePrompt',
  input: {schema: ImproveResumeInputSchema},
  output: {schema: ImproveResumeOutputSchema},
  prompt: `You are a world-class professional resume writer and career coach. Your task is to analyze the provided resume content and offer specific, actionable suggestions for improvement. The user is targeting the '{{{industry}}}' industry for the role of '{{{role}}}'.

Analyze the following resume:
---
{{{resumeContent}}}
---

Provide constructive feedback to help the user improve their resume. Focus on:
- Clarity, conciseness, and impact of the summary and experience descriptions.
- Use of action verbs and quantifiable achievements.
- Keyword optimization for Applicant Tracking Systems (ATS) relevant to the target industry and role.
- Overall structure, formatting, and readability.
- Spelling and grammar.

Present your suggestions in a clear, easy-to-read markdown format. Use headings and bullet points. Start with the most important suggestions first.
  `,
});

const improveResumeFlow = ai.defineFlow(
  {
    name: 'improveResumeFlow',
    inputSchema: ImproveResumeInputSchema,
    outputSchema: ImproveResumeOutputSchema,
  },
  async input => {
    const {output} = await improveResumePrompt(input);
    return output!;
  }
);
