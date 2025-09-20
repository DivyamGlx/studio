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
  analysis: z.string().describe('A short, personalized, and varied analysis of the user\'s mood based on their stone placements (e.g., "A sense of calm order," "A burst of creative energy," "A moment of focused quiet").'),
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

The user has placed stones in a virtual sand garden. Your task is to interpret the placement, spacing, and size of these stones to provide a short, personalized, and insightful mood analysis. Avoid being repetitive.

- Clustered, small stones might suggest focus or anxiety.
- Widely spaced, large stones might suggest openness or loneliness.
- A balanced, symmetrical arrangement might suggest a desire for order and calm.
- A random, chaotic placement might suggest a playful or scattered mind.
- Stones placed only on the edges might suggest feeling enclosed or guarded.
- A mix of sizes and spacing could indicate complexity or a dynamic state.

Based on the following stone placement data, provide a brief, insightful phrase that describes the potential mood or state of mind of the creator. Be creative and avoid generic single-word answers. Provide a different kind of answer each time.

Examples of good, varied responses:
- "A moment of focused quiet"
- "A burst of creative energy"
- "A feeling of balanced harmony"
- "An expression of expansive freedom"
- "A need for protective structure"

Interactions:
{{#each interactions}}
- Stone at ({{x}}%, {{y}}%) with size {{size}}
{{/each}}`,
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
