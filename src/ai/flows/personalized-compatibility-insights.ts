'use server';

/**
 * @fileOverview Flow for providing personalized compatibility insights based on two names.
 *
 * - getPersonalizedCompatibilityInsights - A function that takes two names and returns a personalized compatibility insight.
 * - PersonalizedCompatibilityInsightsInput - The input type for the getPersonalizedCompatibilityInsights function.
 * - PersonalizedCompatibilityInsightsOutput - The return type for the getPersonalizedCompatibilityInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCompatibilityInsightsInputSchema = z.object({
  name1: z.string().describe('The first name.'),
  name2: z.string().describe('The second name.'),
  matchPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('The match percentage between the two names.'),
});
export type PersonalizedCompatibilityInsightsInput = z.infer<
  typeof PersonalizedCompatibilityInsightsInputSchema
>;

const PersonalizedCompatibilityInsightsOutputSchema = z.object({
  insight: z.string().describe('A personalized compatibility insight.'),
});
export type PersonalizedCompatibilityInsightsOutput = z.infer<
  typeof PersonalizedCompatibilityInsightsOutputSchema
>;

export async function getPersonalizedCompatibilityInsights(
  input: PersonalizedCompatibilityInsightsInput
): Promise<PersonalizedCompatibilityInsightsOutput> {
  return personalizedCompatibilityInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCompatibilityInsightsPrompt',
  input: {schema: PersonalizedCompatibilityInsightsInputSchema},
  output: {schema: PersonalizedCompatibilityInsightsOutputSchema},
  prompt: `You are a relationship expert providing compatibility insights based on two names and a match percentage.

  Name 1: {{{name1}}}
  Name 2: {{{name2}}}
  Match Percentage: {{{matchPercentage}}}%

  Based on this information, provide a short, personalized compatibility summary in Roman Urdu, no more than 50 words, that offers a narrative touch to the match score. Focus on the positive aspects and potential strengths of the relationship.
  `,
});

const personalizedCompatibilityInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedCompatibilityInsightsFlow',
    inputSchema: PersonalizedCompatibilityInsightsInputSchema,
    outputSchema: PersonalizedCompatibilityInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
