'use server';

/**
 * @fileOverview Flow to optimize resume content with industry-specific keywords.
 *
 * - optimizeResumeKeywords - A function that enhances resume content by incorporating relevant industry keywords.
 * - OptimizeResumeKeywordsInput - The input type for the optimizeResumeKeywords function.
 * - OptimizeResumeKeywordsOutput - The return type for the optimizeResumeKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeResumeKeywordsInputSchema = z.object({
  resumeContent: z.string().describe('The current content of the resume.'),
  careerInformation: z.string().describe('Information about the user\u2019s career history, skills, and goals.'),
  selectedIndustry: z.string().describe('The industry the user is targeting.'),
});
export type OptimizeResumeKeywordsInput = z.infer<
  typeof OptimizeResumeKeywordsInputSchema
>;

const OptimizeResumeKeywordsOutputSchema = z.object({
  optimizedResumeContent: z
    .string()
    .describe('The resume content enhanced with relevant industry keywords.'),
});
export type OptimizeResumeKeywordsOutput = z.infer<
  typeof OptimizeResumeKeywordsOutputSchema
>;

export async function optimizeResumeKeywords(
  input: OptimizeResumeKeywordsInput
): Promise<OptimizeResumeKeywordsOutput> {
  return optimizeResumeKeywordsFlow(input);
}

const optimizeResumeKeywordsPrompt = ai.definePrompt({
  name: 'optimizeResumeKeywordsPrompt',
  input: {schema: OptimizeResumeKeywordsInputSchema},
  output: {schema: OptimizeResumeKeywordsOutputSchema},
  prompt: `You are a resume optimization expert. Enhance the provided resume content by incorporating relevant industry-specific keywords to improve its chances of being recognized by applicant tracking systems (ATS) and recruiters.

  Resume Content: {{{resumeContent}}}
  Career Information: {{{careerInformation}}}
  Target Industry: {{{selectedIndustry}}}

  Ensure that the optimized resume content is well-written, professional, and incorporates keywords naturally without keyword stuffing. Focus on relevance and readability.
  `,
});

const optimizeResumeKeywordsFlow = ai.defineFlow(
  {
    name: 'optimizeResumeKeywordsFlow',
    inputSchema: OptimizeResumeKeywordsInputSchema,
    outputSchema: OptimizeResumeKeywordsOutputSchema,
  },
  async input => {
    const {output} = await optimizeResumeKeywordsPrompt(input);
    return output!;
  }
);

