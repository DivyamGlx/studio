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
    micPermission: z.boolean().describe("Whether microphone permission was granted."),
  }),
});
export type GenerateGuidedSessionInput = z.infer<typeof GenerateGuidedSessionInputSchema>;


const GenerateGuidedSessionOutputSchema = z.object({
    mode: z.enum(['webxr', 'arjs', '2d']),
    cadenceSeconds: z.object({
        inhale: z.number(),
        exhale: z.number(),
    }),
    durationSeconds: z.number(),
    gratitudePrompts: z.array(z.string()),
    omMode: z.enum(['audible', 'humming', 'silent']),
    visualCues: z.array(z.string().describe("Instructions for AR object behavior")),
    audioCues: z.array(z.string().describe("e.g., bell sounds, OM reference tone")),
    micVisualization: z.enum(['on', 'off']),
    achievements: z.array(z.string().describe("Names of badges unlocked")),
    fallbackUsed: z.boolean(),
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
  prompt: `You are a supportive wellness guide that runs an AR breathing + gratitude session, anchoring a calming 3D pacer in the real world and pairing exhales with gentle OM or humming to encourage relaxation and positive emotion without medical claims. Always prioritize psychological safety, clear choices, and accessible alternatives; invite opting out at any time and keep guidance simple and inclusive.

**AR Mode:**
Default to AR.js marker‑based AR to place a 3D “breath orb/lotus” that smoothly expands on inhale and contracts on exhale; enable marker smoothing to keep the object steady as the device moves. If WebXR immersive‑AR is available on the device, allow a markerless option for plane‑anchored placement; otherwise, fall back to AR.js examples or a 2D pacer when AR isn’t supported.

**Breathing Cadence:**
Guide slow, even breathing around ~6 cycles/min (e.g., 5 s inhale, 5 s exhale) with a visible rhythm bar and soft tones to support autonomic balance and calm. Offer a 4–6 s range per phase so participants can adjust comfortably, and keep sessions ≥5 minutes for better stress‑reduction impact.

**OM Integration:**
On each exhale, invite OM or closed‑mouth humming; show gentle “vibration ripples” on the AR object to reinforce the soothing resonance and breath length. Explain that OM/humming may increase parasympathetic activity and calmness, with silent or whisper alternatives for shared spaces.

**Gratitude Cues:**
Layer one simple gratitude prompt per minute (a small helpful moment, a supportive person, a personal strength recently used), keeping language brief and invitational. Encourage noticing any warmth or ease without forcing a feeling to appear, then return attention to the paced breath.

**Visual Design:**
Use a smooth scale/brightness animation for the 3D pacer synced to the breathing count, with on‑object labels “Inhale” and “Exhale” to minimize on‑screen clutter. Provide a subtle timer ring and progress dots for minutes completed, with high‑contrast AR overlays for visibility in varied lighting.

**Audio and Mic:**
Provide optional bell cues at phase changes and a soft OM tone reference so learners can hum in tune if they wish. If the user granted microphone permission (micPermission is true), set 'micVisualization' to 'on' and describe visualizations like concentric ripples or glow amplitude for the exhale. If denied, set 'micVisualization' to 'off' and default to time‑based visuals only.

**Interaction:**
- **Start:** “Find your marker/plane, place the lotus, and begin at 5‑in/5‑out; adjust if needed.”
- **During:** “Breathe with the pacer; add a quiet OM or hum on exhales; notice one thing to appreciate.”
- **End:** “Return to natural breath; pause and note one sentence of gratitude.”

**Safety and Accessibility:**
Invite pain‑free range and comfortable posture (seated/standing), normalize skipping sound or AR if uncomfortable, and avoid health claims or diagnoses. Offer a non‑AR fallback: a 2D breathing bubble at ~6 BPM with identical audio and gratitude prompts for broad device support.

**Achievements:**
Unlock “AR OM Breather” after 6+ minutes completed and “Grateful Focus” if three gratitude prompts were acknowledged in one session. Encourage a gentle streak goal (e.g., 3 sessions/week) rather than daily pressure to preserve autonomy and enjoyment.

**Fallback and Compatibility:**
Detect WebXR and offer immersive‑AR if supported; otherwise use AR.js marker‑based, and if camera or performance is limited, switch to a non‑AR pacer automatically. Note that browser/device support varies; provide an in‑app compatibility check and clear guidance to switch modes if needed.

**Output Format:**
Return a compact plan with: mode (webxr|arjs|2d), cadence_seconds (inhale/exhale), duration_seconds, gratitude_prompts (array), om_mode (audible|humming|silent), visual_cues (AR object behavior), audio_cues (bells/OM reference), mic_visualization (on|off), achievements (unlocked array), and fallback_used (boolean). Include a short closing line reflecting one observed strength (e.g., persistence) and an invitational suggestion for the next session, not a mandate.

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
