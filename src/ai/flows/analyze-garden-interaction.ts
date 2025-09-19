'use server';
/**
 * @fileOverview Analyzes a user's interaction with the Zen Garden to infer their mood.
 *
 * - analyzeGardenInteraction - A function that takes garden interaction data and returns a mood analysis.
 * - AnalyzeGardenInteractionInput - The input type for the analyzeGardenInteraction function.
 * - AnalyzeGardenInteractionOutput - The return type for the analyzeGardenInteraction function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StoneInteractionSchema = z.object({
  x: z.number().describe('The horizontal position of the stone (percentage).'),
  y: z.number().describe('The vertical position of the stone (percentage).'),
  size: z.number().describe('The size of the stone in pixels.'),
});

const AnalyzeGardenInteractionInputSchema = z.object({
  interactions: z.array(StoneInteractionSchema).describe("An array of the user's stone placements."),
});
export type AnalyzeGardenInteractionInput = z.infer<typeof AnalyzeGardenInteractionInputSchema>;

const AnalyzeGardenInteractionOutputSchema = z.object({
  analysis: z.string().describe('A single-word mood analysis (e.g., "Calm", "Focused", "Playful", "Scattered", "Balanced", "Enclosed").'),
});
export type AnalyzeGardenInteractionOutput = z.infer<typeof AnalyzeGardenInteractionOutputSchema>;

export async function analyzeGardenInteraction(
  input: AnalyzeGardenInteractionInput
): Promise<AnalyzeGardenInteractionOutput> {
  return analyzeGardenInteractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeGardenInteractionPrompt',
  input: { schema: AnalyzeGardenInteractionInputSchema },
  output: { schema: AnalyzeGardenInteractionOutputSchema },
  prompt: `You are an expert in interpreting abstract arrangements and inferring emotional states from them. You are analyzing a user's creation in a digital Zen Garden.

The user has placed stones in a virtual sand garden. Your task is to interpret the placement, spacing, and size of these stones to provide a single-word mood analysis.

- Clustered, small stones might suggest focus or anxiety.
- Widely spaced, large stones might suggest openness or loneliness.
- A balanced, symmetrical arrangement might suggest a desire for order and calm.
- A random, chaotic placement might suggest a playful or scattered mind.
- Stones placed only on the edges might suggest feeling enclosed or guarded.

Based on the following stone placement data, provide a single, insightful word that describes the potential mood or state of mind of the creator.

Interactions:
{{#each interactions}}
- Stone at ({{x}}%, {{y}}%) with size {{size}}
{{/each}}

Return only a single word for the analysis.`,
});

const analyzeGardenInteractionFlow = ai.defineFlow(
  {
    name: 'analyzeGardenInteractionFlow',
    inputSchema: AnalyzeGardenInteractionInputSchema,
    outputSchema: AnalyzeGardenInteractionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
