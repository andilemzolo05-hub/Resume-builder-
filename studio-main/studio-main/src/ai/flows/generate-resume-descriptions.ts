'use server';

/**
 * @fileOverview A flow for generating professional-sounding descriptions for resume sections.
 *
 * - generateResumeDescriptions - A function that generates resume descriptions based on user input.
 * - GenerateResumeDescriptionsInput - The input type for the generateResumeDescriptions function.
 * - GenerateResumeDescriptionsOutput - The return type for the generateResumeDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeDescriptionsInputSchema = z.object({
  role: z.string().describe('The job role to generate descriptions for.'),
  industry: z.string().describe('The industry the job role is in.'),
  experience: z
    .string()
    .describe(
      "The user's current summary or work experience description that needs to be improved."
    ),
  skills: z.string().describe('A list of the user\'s skills.'),
});
export type GenerateResumeDescriptionsInput = z.infer<
  typeof GenerateResumeDescriptionsInputSchema
>;

const GenerateResumeDescriptionsOutputSchema = z.object({
  experienceDescription: z
    .string()
    .describe(
      'A professionally rewritten, compelling description for the user\'s experience or summary.'
    ),
});
export type GenerateResumeDescriptionsOutput = z.infer<
  typeof GenerateResumeDescriptionsOutputSchema
>;

export async function generateResumeDescriptions(
  input: GenerateResumeDescriptionsInput
): Promise<GenerateResumeDescriptionsOutput> {
  return generateResumeDescriptionsFlow(input);
}

const generateResumeDescriptionsPrompt = ai.definePrompt({
  name: 'generateResumeDescriptionsPrompt',
  input: {schema: GenerateResumeDescriptionsInputSchema},
  output: {schema: GenerateResumeDescriptionsOutputSchema},
  prompt: `You are an expert resume writer and career coach. Your task is to rewrite and improve the provided resume section description to make it more professional, impactful, and tailored for the user's target role and industry.

**Target Role:** {{{role}}}
**Industry:** {{{industry}}}
**User's Skills:** {{{skills}}}

**Current Description to Improve:**
---
{{{experience}}}
---

Rewrite the above description to be more professional, impactful, and compelling. Use strong action verbs, quantify achievements where possible (even if you have to invent plausible numbers), and align the tone with the target role and industry. The output should be a ready-to-use description for a resume. Do not act as a chatbot; only provide the rewritten description in the 'experienceDescription' field.`,
});

const generateResumeDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateResumeDescriptionsFlow',
    inputSchema: GenerateResumeDescriptionsInputSchema,
    outputSchema: GenerateResumeDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await generateResumeDescriptionsPrompt(input);
    return output!;
  }
);
