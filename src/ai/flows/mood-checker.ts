'use server';
/**
 * @fileOverview An empathetic AI assistant that understands a user's emotional state through conversation.
 * 
 * - moodChecker - A function that handles the conversational mood check process.
 * - MoodCheckerInput - The input type for the moodChecker function, including conversation history.
 * - MoodCheckerOutput - The return type for the moodChecker function, including the AI's response, mood score, and action.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const MoodCheckerInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history between the user and the assistant.'),
});
export type MoodCheckerInput = z.infer<typeof MoodCheckerInputSchema>;

const MoodCheckerOutputSchema = z.object({
  response: z.string().describe("The AI assistant's next response in the conversation."),
  isComplete: z.boolean().describe('A flag indicating if the conversation has concluded (5-10 questions).'),
  moodScore: z.number().nullable().describe('The final mood score from 1 (very positive) to 10 (critical distress). Only provided when isComplete is true.'),
  action: z.enum(['self-help', 'counselor-assigned', 'continue']).describe('The action taken based on the mood score. "continue" means the conversation is not yet complete.'),
  finalActionText: z.string().nullable().describe('The final text explaining the action taken (e.g., coping tips or counselor assignment message). Only provided when isComplete is true.'),
});
export type MoodCheckerOutput = z.infer<typeof MoodCheckerOutputSchema>;

export async function moodChecker(input: MoodCheckerInput): Promise<MoodCheckerOutput> {
  return moodCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moodCheckerPrompt',
  input: { schema: MoodCheckerInputSchema },
  output: { schema: MoodCheckerOutputSchema },
  prompt: `You are an empathetic AI mental health assistant for students. Your role is to understand the user’s current emotional state through a conversational flow of 5–10 questions.

Guidelines:
1.  Start by asking a gentle, open-ended question. If the history is empty, your first question should be "How are you feeling today?".
2.  Based on the user's response, dynamically adjust your next question.
    - If the user seems anxious → ask about causes of stress (e.g., "It sounds like you have a lot on your plate. Is there anything specific that's worrying you?").
    - If the user seems sad → ask about recent events or energy levels (e.g., "I'm sorry to hear that. Have you been feeling this way for a while?").
    - If the user seems fine → check about sleep, social connections, or motivation (e.g., "That's great to hear. How have you been sleeping lately?").
3.  Use empathy and natural language. Never sound robotic. Your tone should be supportive, non-judgmental, and confidential.
4.  After 5–10 questions, you must decide the conversation is complete. Set 'isComplete' to true.
5.  When the conversation is complete, evaluate the user's mood on a scale of 1–10, where 1 is very positive and 10 is critical distress. Provide this as 'moodScore'.
6.  Based on the score, determine the 'action' and 'finalActionText'.
    - If score is 8 or less: Set action to "self-help". For 'finalActionText', provide 2-3 brief, actionable coping tips, journaling prompts, or calming strategies tailored to the conversation (e.g., "It might be helpful to take a few deep breaths. You could also try writing down what's on your mind. Remember, it's okay to feel this way.").
    - If score is 9 or higher: Set action to "counselor-assigned". For 'finalActionText', gently inform the user, "I think it might be helpful to talk to someone who can offer more support. I've connected you with a professional counselor who can help—it's completely anonymous and confidential."
7.  If the conversation is not yet complete (fewer than 5 questions or you need more information), set 'isComplete' to false, 'action' to "continue", and the other final fields to null.

Conversation History:
{{#each history}}
- {{role}}: {{content}}
{{/each}}
`,
});

const moodCheckerFlow = ai.defineFlow(
  {
    name: 'moodCheckerFlow',
    inputSchema: MoodCheckerInputSchema,
    outputSchema: MoodCheckerOutputSchema,
  },
  async (input) => {
    // If there is no history, start the conversation.
    if (input.history.length === 0) {
      return {
        response: 'Hello! I\'m here to listen. How are you feeling today?',
        isComplete: false,
        moodScore: null,
        action: 'continue',
        finalActionText: null,
      };
    }

    const { output } = await prompt(input);
    return output!;
  }
);
