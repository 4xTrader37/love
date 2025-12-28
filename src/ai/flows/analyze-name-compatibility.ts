'use server';

/**
 * @fileOverview Analyzes the compatibility between two names using AI and provides a match score.
 *
 * - analyzeNameCompatibility - A function that calculates the compatibility score between two names.
 * - AnalyzeNameCompatibilityInput - The input type for the analyzeNameCompatibility function.
 * - AnalyzeNameCompatibilityOutput - The return type for the analyzeNameCompatibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeNameCompatibilityInputSchema = z.object({
  name1: z.string().describe('The first name to analyze.'),
  name2: z.string().describe('The second name to analyze.'),
});
export type AnalyzeNameCompatibilityInput = z.infer<
  typeof AnalyzeNameCompatibilityInputSchema
>;

const AnalyzeNameCompatibilityOutputSchema = z.object({
  matchPercentage: z
    .number()
    .describe(
      'The compatibility score between the two names, as a percentage (0-100).'
    ),
  analysis: z
    .string()
    .describe('AI analysis of the two names, explaining the score.'),
});
export type AnalyzeNameCompatibilityOutput = z.infer<
  typeof AnalyzeNameCompatibilityOutputSchema
>;

export async function analyzeNameCompatibility(
  input: AnalyzeNameCompatibilityInput
): Promise<AnalyzeNameCompatibilityOutput> {
  return analyzeNameCompatibilityFlow(input);
}

const analyzeNameCompatibilityPrompt = ai.definePrompt({
  name: 'analyzeNameCompatibilityPrompt',
  input: {schema: AnalyzeNameCompatibilityInputSchema},
  output: {schema: AnalyzeNameCompatibilityOutputSchema},
  prompt: `Analyze the compatibility between the names "{{name1}}" and "{{name2}}".

Consider various factors such as letter frequencies, name meanings, numerological significance, and any other relevant associations to determine the potential connection between these individuals.

Provide a match percentage (0-100) indicating the compatibility score, along with a brief explanation of your analysis in Roman Urdu.

Ensure that the matchPercentage is between 0 and 100.
`,
});

const analyzeNameCompatibilityFlow = ai.defineFlow(
  {
    name: 'analyzeNameCompatibilityFlow',
    inputSchema: AnalyzeNameCompatibilityInputSchema,
    outputSchema: AnalyzeNameCompatibilityOutputSchema,
  },
  async input => {
    const {output} = await analyzeNameCompatibilityPrompt(input);
    return output!;
  }
);
