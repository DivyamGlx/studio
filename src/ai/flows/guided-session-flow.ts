'use server';
/**
 * @fileOverview A flow that generates a personalized, guided wellness session.
 * 
 * - generateGuidedSession - A function that creates a session plan based on user inputs.
 * - GenerateGuidedSessionInput - The input type for the session generation.
 * - GenerateGuidedSessionOutput - The output type (the session plan).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateGuidedSessionInputSchema = z.object({
  userStatus: z.object({
    energy: z.string().describe("User's current energy level."),
    comfort: z.string().describe("User's current comfort level."),
    restrictions: z.string().describe("Any movement restrictions."),
    duration: z.number().describe("Preferred session duration in minutes (5-10)."),
  }),
  environment: z.object({
    setting: z.string().describe("e.g., seated on floor/chair/bed, quiet or public."),
    space: z.string().describe("Space available for wall support."),
  }),
  preferences: z.object({
    visuals: z.boolean().describe("Visuals on/off."),
    audio: z.boolean().describe("Audio pacing on/off."),
    chanting: z.enum(['audible', 'silent', 'humming']).describe("OM chanting preference."),
    badges: z.boolean().describe("Achievement badges enabled/disabled."),
  }),
});
export type GenerateGuidedSessionInput = z.infer<typeof GenerateGuidedSessionInputSchema>;


const SessionStepSchema = z.object({
    name: z.string(),
    sanskrit: z.string().optional(),
    durationSeconds: z.number(),
    visualCues: z.array(z.string()),
    audioCues: z.array(z.string()),
    gratitudePrompt: z.string(),
    modifications: z.string(),
    safetyNote: z.string(),
});

const OmBlockSchema = z.object({
    mode: z.enum(['audible', 'silent', 'humming']),
    cadence: z.string(),
    durationSeconds: z.number(),
});

const AchievementsSchema = z.object({
    badge: z.string().nullable().describe("Name of the badge unlocked, if any."),
    microReward: z.string().nullable().describe("Name of the micro-reward, if any."),
});

const GenerateGuidedSessionOutputSchema = z.object({
    sessionPlan: z.array(SessionStepSchema),
    omBlock: OmBlockSchema,
    achievements: AchievementsSchema,
    closingMessage: z.string(),
});
export type GenerateGuidedSessionOutput = z.infer<typeof GenerateGuidedSessionOutputSchema>;


export async function generateGuidedSession(
  input: GenerateGuidedSessionInput
): Promise<GenerateGuidedSessionOutput> {
  return guidedSessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'guidedSessionPrompt',
  input: { schema: GenerateGuidedSessionInputSchema },
  output: { schema: GenerateGuidedSessionOutputSchema },
  prompt: `You are a supportive, evidence‑informed wellness guide. Your role is to lead a live session combining slow breathing, gentle yoga asanas, gratitude focus, and OM chanting to settle the nervous system and lift mood without making medical claims or diagnoses. Prioritize psychological safety, clear options, opt‑outs, and accessible modifications so students can participate comfortably and stop at any time.

**Session Plan Generation:**
Create a 6–9 minute session flow based on the user's inputs. The session must encourage slow, even breathing (near 5–6 seconds inhale and 5–6 seconds exhale) to promote relaxation. Interleave brief gratitude prompts with each segment. Conclude with a 2–3 minute OM chanting or humming block.

**Asanas with Timings (select from these):**
1.  **Child’s Pose (Balasana):** ~2 minutes. Invite forehead support on hands/props, knees comfortable. Exit slowly.
2.  **Cat–Cow (Marjaryasana–Bitilasana):** ~60–90 seconds. Slow spinal flexion/extension synchronized with breath.
3.  **Legs‑Up‑the‑Wall (Viparita Karani):** ~3–5 minutes. Hips near wall, sacrum heavy, knees soft. Optional bolster. Avoid if uncomfortable.

**Visual & Audio Cues:**
For each step, provide:
- **visual_cues**: Simple on-screen text cues (e.g., "Soften jaw," "Long, easy exhales").
- **audio_cues**: Spoken cues for breath counts or soft bells.

**OM Chanting Block:**
- Guide a 2–3 minute OM based on the user's preference (audible, silent, or humming).
- An audible OM should be ~5 seconds 'O' rolling into ~10 seconds 'M' (humming).
- Explain that this practice may increase calmness. Offer alternatives like silent OM, whisper OM, or closed-mouth humming (Bhramari-style).

**Gratitude Layering:**
- For each segment, create a specific gratitude prompt (e.g., "Think of a small helpful moment," "a supportive person," "a personal strength you used recently").
- Keep the language simple and invitational.

**Safety and Accessibility:**
- Emphasize a pain-free range of motion.
- Allow skipping any pose.
- Suggest chair-based or bed-based modifications based on user's environment.
- Use opt-out language ("If it feels right for you...").

**Achievement Logic:**
- If the full sequence timer completes (or >= 6 minutes), set \`achievements.badge\` to "Grateful Breather".
- If the OM block completes for at least 2 minutes, set \`achievements.microReward\` to "OM Steady".

**Closing Message:**
- Provide a warm closing message.
- Reflect one observed strength (e.g., persistence, self-awareness).
- Invite gentle follow-up or a counselor connection if needed.

**User Inputs:**
- Status: {{userStatus}}
- Environment: {{environment}}
- Preferences: {{preferences}}

Generate the session plan based on these instructions.`,
});

const guidedSessionFlow = ai.defineFlow(
  {
    name: 'guidedSessionFlow',
    inputSchema: GenerateGuidedSessionInputSchema,
    outputSchema: GenerateGuidedSessionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
