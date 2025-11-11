'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized learning analysis for users.
 *
 * The flow takes user-specific data like video views and test results as input
 * and returns insights into their learning progress, key metrics, and achievements.
 *
 * @interface PersonalizedLearningAnalysisInput - Defines the input schema for the flow.
 * @interface PersonalizedLearningAnalysisOutput - Defines the output schema for the flow.
 * @function generatePersonalizedAnalysis - The main function to trigger the personalized learning analysis flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningAnalysisInputSchema = z.object({
  userId: z.string().describe('The ID of the user for whom to generate the analysis.'),
  videoViews: z.number().describe('The number of videos the user has viewed.'),
  testScore: z.number().describe('The user test score.'),
});
export type PersonalizedLearningAnalysisInput = z.infer<typeof PersonalizedLearningAnalysisInputSchema>;

const PersonalizedLearningAnalysisOutputSchema = z.object({
  progressSummary: z.string().describe('A summary of the user learning progress.'),
  keyMetrics: z.string().describe('Key metrics and achievements of the user.'),
  areasToImprove: z.string().describe('Areas the user needs to focus on for improvement.'),
});
export type PersonalizedLearningAnalysisOutput = z.infer<typeof PersonalizedLearningAnalysisOutputSchema>;

export async function generatePersonalizedAnalysis(input: PersonalizedLearningAnalysisInput): Promise<PersonalizedLearningAnalysisOutput> {
  return personalizedLearningAnalysisFlow(input);
}

const personalizedLearningAnalysisPrompt = ai.definePrompt({
  name: 'personalizedLearningAnalysisPrompt',
  input: {schema: PersonalizedLearningAnalysisInputSchema},
  output: {schema: PersonalizedLearningAnalysisOutputSchema},
  prompt: `Analyze the learning progress of user {{userId}} based on the following data:

Video Views: {{videoViews}}
Test Score: {{testScore}}

Provide a summary of their progress, highlight key metrics and achievements, and identify areas where they need to improve.
`,
});

const personalizedLearningAnalysisFlow = ai.defineFlow(
  {
    name: 'personalizedLearningAnalysisFlow',
    inputSchema: PersonalizedLearningAnalysisInputSchema,
    outputSchema: PersonalizedLearningAnalysisOutputSchema,
  },
  async input => {
    const {output} = await personalizedLearningAnalysisPrompt(input);
    return output!;
  }
);
