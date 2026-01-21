'use server';

/**
 * @fileOverview A flow for generating a professional cover letter.
 *
 * - generateCoverLetter - A function that generates a cover letter based on user input.
 * - GenerateCoverLetterInput - The input type for the generateCoverLetter function.
 * - GenerateCoverLetterOutput - The return type for the generateCoverLetter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoverLetterInputSchema = z.object({
  role: z.string().describe('The job role the user is applying for.'),
  company: z.string().describe('The company the user is applying to.'),
  jobDescription: z.string().describe('The job description for the role.'),
  userNotes: z
    .string()
    .describe(
      'User-provided notes about their skills, experience, and why they are a good fit for the role.'
    ),
});
export type GenerateCoverLetterInput = z.infer<
  typeof GenerateCoverLetterInputSchema
>;

const GenerateCoverLetterOutputSchema = z.object({
  coverLetter: z.string().describe('The full, professionally written cover letter.'),
});
export type GenerateCoverLetterOutput = z.infer<
  typeof GenerateCoverLetterOutputSchema
>;

export async function generateCoverLetter(
  input: GenerateCoverLetterInput
): Promise<GenerateCoverLetterOutput> {
  return generateCoverLetterFlow(input);
}

const generateCoverLetterPrompt = ai.definePrompt({
  name: 'generateCoverLetterPrompt',
  input: {schema: GenerateCoverLetterInputSchema},
  output: {schema: GenerateCoverLetterOutputSchema},
  prompt: `You are a professional career coach and expert resume writer. Your task is to write a compelling and professional cover letter for a user.

The user is applying for the role of '{{{role}}}' at '{{{company}}}'.

Here is the job description:
---
{{{jobDescription}}}
---

Here are the user's personal notes about their skills and experience:
---
{{{userNotes}}}
---

Please write a cover letter that is tailored to the job description, highlights the user's relevant skills from their notes, and has a professional and enthusiastic tone. The cover letter should be well-structured, with an introduction, body, and conclusion. Do not use placeholders; create a complete, ready-to-use letter.`,
});

const generateCoverLetterFlow = ai.defineFlow(
  {
    name: 'generateCoverLetterFlow',
    inputSchema: GenerateCoverLetterInputSchema,
    outputSchema: GenerateCoverLetterOutputSchema,
  },
  async input => {
    const {output} = await generateCoverLetterPrompt(input);
    return output!;
  }
);
