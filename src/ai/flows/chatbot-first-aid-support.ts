'use server';
/**
 * @fileOverview Provides first-aid mental health support through an AI chatbot.
 *
 * - chatbotFirstAidSupport - A function that provides immediate guidance and resources for mental health.
 * - ChatbotFirstAidSupportInput - The input type for the chatbotFirstAidSupport function.
 * - ChatbotFirstAidSupportOutput - The return type for the chatbotFirstAidSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotFirstAidSupportInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query or request for mental health first aid."),
});
export type ChatbotFirstAidSupportInput = z.infer<
  typeof ChatbotFirstAidSupportInputSchema
>;

const ChatbotFirstAidSupportOutputSchema = z.object({
  response: z.string().describe('The chatbot response with guidance and resources.'),
});
export type ChatbotFirstAidSupportOutput = z.infer<
  typeof ChatbotFirstAidSupportOutputSchema
>;

export async function chatbotFirstAidSupport(
  input: ChatbotFirstAidSupportInput
): Promise<ChatbotFirstAidSupportOutput> {
  return chatbotFirstAidSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotFirstAidSupportPrompt',
  input: {schema: ChatbotFirstAidSupportInputSchema},
  output: {schema: ChatbotFirstAidSupportOutputSchema},
  prompt: `You are a mental health first-aid chatbot. A user will ask you a question, and you should respond with helpful advice, resources, and guidance.

User Query: {{{query}}}`,
});

const chatbotFirstAidSupportFlow = ai.defineFlow(
  {
    name: 'chatbotFirstAidSupportFlow',
    inputSchema: ChatbotFirstAidSupportInputSchema,
    outputSchema: ChatbotFirstAidSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
