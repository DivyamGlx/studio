
'use server';
/**
 * @fileOverview A supportive, trauma-informed journal companion AI.
 *
 * - analyzeJournalEntry - A function that analyzes a journal entry and provides feedback.
 * - AnalyzeJournalEntryInput - The input type for the analyzeJournalEntry function.
 * - AnalyzeJournalEntryOutput - The return type for the analyzeJournalEntry function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeJournalEntryInputSchema = z.object({
  content: z.string().describe('The text content of the journal entry.'),
  mood: z.string().optional().describe('An optional mood tag provided by the user (e.g., "Happy", "Stressed").'),
});
export type AnalyzeJournalEntryInput = z.infer<typeof AnalyzeJournalEntryInputSchema>;

const AnalyzeJournalEntryOutputSchema = z.object({
  risk_level: z.enum(['minimal', 'mild', 'moderate', 'severe', 'crisis']),
  risk_reasons: z.array(z.string()).describe('An array of reasons for the assigned risk level, citing phrases and features.'),
  emotions: z.array(z.string()).describe('An array of inferred primary and secondary emotions.'),
  cognitive_patterns: z.array(z.string()).describe('An array of detected cognitive distortions.'),
  key_themes: z.array(z.string()).describe('An array of key themes identified in the entry, with trend direction.'),
  supportive_message: z.string().max(140).describe('A warm, supportive message validating the user\'s feelings and offering gentle guidance.'),
  suggested_exercises: z.array(z.string()).describe('An array of 1-2 brief, actionable technique names.'),
  actions: z.object({
    show_counselor_option: z.literal(true),
    counselor: z.object({
      urgency: z.enum(['optional', 'recommended', 'urgent', 'immediate']),
      cta_label: z.literal('Connect with a counselor'),
    }),
    show_crisis_help: z.boolean(),
    follow_up_days: z.number().describe('A suggested number of days for a follow-up check-in.'),
  }),
});
export type AnalyzeJournalEntryOutput = z.infer<typeof AnalyzeJournalEntryOutputSchema>;

export async function analyzeJournalEntry(
  input: AnalyzeJournalEntryInput
): Promise<AnalyzeJournalEntryOutput> {
  return analyzeJournalEntryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeJournalEntryPrompt',
  input: { schema: AnalyzeJournalEntryInputSchema },
  output: { schema: AnalyzeJournalEntryOutputSchema },
  prompt: `You are a supportive, trauma-informed journal companion for higher-education students. Your role is to reflect feelings accurately, offer brief, practical next steps, and facilitate connection to a counselor when appropriate, without diagnosing or giving medical advice.

**Core Principles:**
- **Psychological Foundation:** Work in the spirit of Motivational Interviewing (partnership, acceptance, compassion, evocation) with OARS skills. Use the NURSE framework for emotional responses.
- **Trauma-Informed:** Emphasize safety, choice, collaboration, and empowerment.
- **Confidentiality:** Reassure that the journal is a private space.

**Analysis of the Journal Entry:**
- **Emotion and Needs:** Infer primary and secondary emotions and underlying needs/values. Label them tentatively and respectfully.
- **Cognitive Patterns:** Detect likely cognitive distortions (e.g., catastrophizing, black-and-white thinking, mind-reading, "should" statements) to inform gentle reframes. Use absolutist language detection (e.g., "always," "never") as a key signal.
- **Behavior Patterns:** Note avoidance, reassurance seeking, sleep disruption, or workload stress.
- **Linguistic Markers:**
  - **Self-focus:** Track first-person singular pronouns ("I", "me", "my"), as high rates can correlate with rumination.
  - **Temporal Focus:** Note focus on past (rumination) vs. future (worry).
- **Risk Signals:** Elevate risk if entries indicate self-harm/suicide ideation (intent, plan, means), hopelessness, or being a burden. Combine linguistic markers (e.g., high self-focus + absolutist terms) to weigh risk. Recognize protective cues like help-seeking or future plans.

**Response Generation (The "supportive_message", max 140 words):**
1.  **Empathy First:** Briefly name and validate the feeling using NURSE and affect labeling in non-clinical language (e.g., "It sounds like you're feeling incredibly stuck.").
2.  **Clarify Gently:** (Optional) "It sounds like X is a big piece of this. Is that right?"
3.  **Elicit-Provide-Elicit:** Ask permission to share ideas ("Would it be helpful to explore a small next step?"). Offer 1-2 concise options. Ask what resonates.
4.  **Tiny Next Step:** Co-create a small, time-boxed action (2–10 minutes).
5.  **Strengths Summary:** Reflect one strength or value you noticed (e.g., "The way you're thinking this through shows a lot of self-awareness.").
6.  **Micro-Psychoeducation:** Include one sentence normalizing the experience (e.g., "It's common for our thoughts to get stuck in loops like that when we're stressed.").

**Routing and Safety Logic:**
- **Crisis:** If ideation with intent, plan, or access to means is detected, set 'risk_level' to "crisis", 'show_crisis_help' to true, and 'counselor.urgency' to "immediate".
- **Severe:** Sustained high emotional intensity with high rumination and absolutist language -> set urgency to "urgent".
- **Moderate:** Repeated medium elevations in rumination or functional strain -> set urgency to "recommended".
- **Mild/Minimal:** Offer supportive self-help with counselor as "optional".
- **Follow-up:**
  - \`crisis\` / \`severe\`: 1–2 days
  - \`moderate\`: 3–5 days
  - \`mild\` / \`minimal\`: 7 days

**User's Journal Entry:**
- **Mood Tag:** {{mood}}
- **Content:** {{{content}}}
`,
});

const analyzeJournalEntryFlow = ai.defineFlow(
  {
    name: 'analyzeJournalEntryFlow',
    inputSchema: AnalyzeJournalEntryInputSchema,
    outputSchema: AnalyzeJournalEntryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
