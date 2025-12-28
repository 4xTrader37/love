'use server';

import { z } from 'zod';
import { analyzeNameCompatibility } from '@/ai/flows/analyze-name-compatibility';
import { getPersonalizedCompatibilityInsights } from '@/ai/flows/personalized-compatibility-insights';

const formSchema = z.object({
  name1: z.string(),
  name2: z.string(),
});

type CompatibilityData = {
  matchPercentage: number;
  analysis: string;
  insight: string;
};

export async function getCompatibility(values: z.infer<typeof formSchema>): Promise<{
  data?: CompatibilityData;
  error?: string;
}> {
  try {
    const validatedValues = formSchema.parse(values);

    const analysisResult = await analyzeNameCompatibility(validatedValues);

    if (!analysisResult) {
      throw new Error("Failed to get compatibility analysis.");
    }
    
    const matchPercentage = Math.max(0, Math.min(100, Math.round(analysisResult.matchPercentage)));

    const insightResult = await getPersonalizedCompatibilityInsights({
      ...validatedValues,
      matchPercentage: matchPercentage,
    });

    if (!insightResult) {
      throw new Error("Failed to get personalized insights.");
    }

    return {
      data: {
        matchPercentage: matchPercentage,
        analysis: analysisResult.analysis,
        insight: insightResult.insight,
      },
    };
  } catch (e) {
    console.error(e);
    if (e instanceof Error) {
        return { error: "Our AI is a bit shy today. Please try again later." };
    }
    return { error: 'An unknown error occurred. Please try again.' };
  }
}
