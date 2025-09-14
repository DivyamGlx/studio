'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing psychoeducational resources.
 *
 * - summarizeResource - A function that accepts resource content and returns a summary.
 * - SummarizeResourceInput - The input type for the summarizeResource function.
 * - SummarizeResourceOutput - The return type for the summarizeResource function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeResourceInputSchema = z.object({
  resourceContent: z
    .string()
    .describe('The complete content of the psychoeducational resource to summarize.'),
});
export type SummarizeResourceInput = z.infer<typeof SummarizeResourceInputSchema>;

const SummarizeResourceOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the psychoeducational resource.'),
});
export type SummarizeResourceOutput = z.infer<typeof SummarizeResourceOutputSchema>;

export async function summarizeResource(input: SummarizeResourceInput): Promise<SummarizeResourceOutput> {
  return summarizeResourceFlow(input);
}

const summarizeResourcePrompt = ai.definePrompt({
  name: 'summarizeResourcePrompt',
  input: {schema: SummarizeResourceInputSchema},
  output: {schema: SummarizeResourceOutputSchema},
  prompt: `You are an expert summarizer of psychoeducational resources.  Your goal is to provide a short summary of the resource so that a user can quickly determine if the resource is relevant to their needs.

Resource Content: {{{resourceContent}}}`,
});

const summarizeResourceFlow = ai.defineFlow(
  {
    name: 'summarizeResourceFlow',
    inputSchema: SummarizeResourceInputSchema,
    outputSchema: SummarizeResourceOutputSchema,
  },
  async input => {
    const {output} = await summarizeResourcePrompt(input);
    return output!;
  }
);
