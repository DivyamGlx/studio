'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of user messages and providing mood recommendations.
 *
 * It exports:
 * - `analyzeSentimentAndRecommend` - An async function that takes user input and returns sentiment analysis and mood recommendations.
 * - `ChatbotSentimentAnalysisInput` - The input type for the analyzeSentimentAndRecommend function.
 * - `ChatbotSentimentAnalysisOutput` - The output type for the analyzeSentimentAndRecommend function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotSentimentAnalysisInputSchema = z.object({
  message: z.string().describe('The user message to analyze.'),
});
export type ChatbotSentimentAnalysisInput = z.infer<typeof ChatbotSentimentAnalysisInputSchema>;

const ChatbotSentimentAnalysisOutputSchema = z.object({
  sentiment: z.string().describe('The sentiment of the message (positive, negative, neutral).'),
  recommendation: z.string().describe('A mood recommendation based on the sentiment.'),
});
export type ChatbotSentimentAnalysisOutput = z.infer<typeof ChatbotSentimentAnalysisOutputSchema>;

export async function analyzeSentimentAndRecommend(
  input: ChatbotSentimentAnalysisInput
): Promise<ChatbotSentimentAnalysisOutput> {
  return chatbotSentimentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotSentimentAnalysisPrompt',
  input: {schema: ChatbotSentimentAnalysisInputSchema},
  output: {schema: ChatbotSentimentAnalysisOutputSchema},
  prompt: `You are a helpful AI chatbot that analyzes the sentiment of user messages and provides mood recommendations.

Analyze the following message and determine its sentiment (positive, negative, or neutral).
Based on the sentiment, provide a brief mood recommendation.

Message: {{{message}}}

Respond in JSON format:
{
  "sentiment": "[sentiment]",
  "recommendation": "[recommendation]"
}
`,
});

const chatbotSentimentAnalysisFlow = ai.defineFlow(
  {
    name: 'chatbotSentimentAnalysisFlow',
    inputSchema: ChatbotSentimentAnalysisInputSchema,
    outputSchema: ChatbotSentimentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
