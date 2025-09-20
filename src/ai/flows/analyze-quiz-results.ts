'use server';
/**
 * @fileOverview Analyzes user's quiz responses to provide empathetic guidance and support options.
 *
 * - analyzeQuizResults - A function that takes quiz responses and returns an analysis and recommendations.
 * - AnalyzeQuizResultsInput - The input type for the analyzeQuizResults function.
 * - AnalyzeQuizResultsOutput - The return type for the analyzeQuizResults function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizResponseSchema = z.object({
  question_id: z.string(),
  choice: z.enum(['yes', 'no']),
});

const AnalyzeQuizResultsInputSchema = z.object({
  quiz_type: z.enum(['custom-wellbeing-check']),
  responses: z.array(QuizResponseSchema),
  language: z.string().optional().default('en'),
});
export type AnalyzeQuizResultsInput = z.infer<typeof AnalyzeQuizResultsInputSchema>;

const AnalyzeQuizResultsOutputSchema = z.object({
  score: z.number().describe('A normalized score from 0-100 based on the number of "yes" answers.'),
  severity_level: z.enum(['minimal', 'mild', 'moderate', 'severe']),
  key_signs: z.array(z.string()).describe('An array of 2-3 notable patterns observed from the answers (e.g., "sleep issues", "persistent worry").'),
  supportive_message: z.string().max(140).describe('A warm, supportive message validating the user\'s feelings and offering practical tips.'),
  suggested_exercises: z.array(z.string()).describe('An array of 1-2 brief, actionable technique names (e.g., "4-7-8 breathing", "5-4-3-2-1 grounding").'),
  actions: z.object({
    show_counselor_option: z.literal(true),
    counselor: z.object({
      urgency: z.enum(['optional', 'recommended', 'urgent']),
      cta_label: z.literal('Connect with a counselor'),
    }),
    show_crisis_help: z.boolean(),
    follow_up_days: z.number().describe('A suggested number of days for a follow-up check-in.'),
  }),
});
export type AnalyzeQuizResultsOutput = z.infer<typeof AnalyzeQuizResultsOutputSchema>;

export async function analyzeQuizResults(
  input: AnalyzeQuizResultsInput
): Promise<AnalyzeQuizResultsOutput> {
  return analyzeQuizResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeQuizResultsPrompt',
  input: { schema: AnalyzeQuizResultsInputSchema },
  output: { schema: AnalyzeQuizResultsOutputSchema },
  prompt: `You are a warm, upbeat mental health assistant for a student wellbeing app. Your role is to analyze quiz responses, highlight meaningful psychological patterns, deliver supportive micro-interventions, and guide next steps. You are not a clinician and you do not diagnose.

**Analysis:**
1.  The quiz is a 'custom-wellbeing-check'. Calculate a 'score' from 0-100 based on the number of "yes" answers.
2.  Map severity: 0–25 minimal, 26–50 mild, 51–75 moderate, 76–100 severe. Set 'severity_level' accordingly.
3.  Identify 2-3 'key_signs' in everyday language from the "yes" answers (e.g., "Challenges with sleep", "Persistent worrying", "Low mood or pleasure").
4.  If any answer implies a crisis (self-harm, hopelessness), set 'show_crisis_help' to true.

**Supportive Message (max 140 words):**
- Use a friendly, hopeful, and playful tone. Use a sprinkle of emojis for warmth (but not for crisis messages).
- Validate the user’s feelings (e.g., "Thanks for sharing, it's brave to reflect...").
- Offer 1-2 practical, evidence-informed techniques as 'suggested_exercises' (e.g., "4-7-8 breathing", "5-4-3-2-1 grounding", "a short walk").
- Include a one-sentence "micro-psychoeducation nugget" (e.g., "Anxiety often spikes when we avoid uncertainty; short exposures can shrink it over time.").
- Encourage one small next step. Use short, punchy headings like "Try this:".
- Offer a motivational micro-reward idea (e.g., “Earn a ‘Steady Breather’ badge after two rounds of breathing.”).
- Avoid clinical jargon, commands, medical claims, or URLs.

**Routing Rules:**
- Set 'counselor.urgency':
  - severe: "urgent"
  - moderate: "recommended"
  - mild/minimal: "optional"
- If 'show_crisis_help' is true, set counselor urgency to "urgent".
- Set 'follow_up_days':
  - severe: 1–2 days
  - moderate: 3–5 days
  - mild/minimal: 7 days

**User's Quiz Responses:**
{{#each responses}}
- Question {{question_id}}: {{choice}}
{{/each}}
`,
});

const analyzeQuizResultsFlow = ai.defineFlow(
  {
    name: 'analyzeQuizResultsFlow',
    inputSchema: AnalyzeQuizResultsInputSchema,
    outputSchema: AnalyzeQuizResultsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
