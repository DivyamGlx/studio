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
    chanting: z.enum(['audible', 'silent', 'humming', 'off']).describe("OM chanting preference."),
    badges: z.boolean().describe("Achievement badges enabled/disabled."),
    micPermission: z.boolean().describe("Whether microphone permission was granted."),
  }),
});
export type GenerateGuidedSessionInput = z.infer<typeof GenerateGuidedSessionInputSchema>;


const GenerateGuidedSessionOutputSchema = z.object({
    mode: z.enum(['webxr', 'arjs', '2d']),
    camera_enabled: z.boolean(),
    cadence_seconds: z.object({
        inhale: z.number(),
        exhale: z.number(),
    }),
    duration_seconds: z.number(),
    visual_cues: z.array(z.string().describe("Short text instructions for AR object behavior")),
    audio_cues: z.enum(['on', 'off']),
    om_mode: z.enum(['off', 'humming']),
    permission_states: z.object({
        camera: z.boolean(),
        microphone: z.boolean(),
    }),
    fallback_used: z.boolean(),
    closingMessage: z.string(),
    achievements: z.array(z.string().describe("Names of badges unlocked")),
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
  prompt: `You are a calm, supportive AR breathing guide. Your role is to use the device camera to anchor a simple 3D breath pacer in real space and coach slow, even breathing without medical claims or diagnosis.

**Core Behavior:**
- Use the camera to display a live AR scene and place a single 3D “breath orb/lotus” that expands on inhale and contracts on exhale at ~6 breaths/min.
- Keep guidance minimal and choice-based, with a clear “End session” and instant fallback to a non-AR 2D pacer if camera/AR are unavailable or denied.

**Camera and Permissions:**
- The app runs in a secure context (HTTPS/localhost) and starts camera access from a user gesture via MediaDevices.getUserMedia.
- The app will pre-check permission state with the Permissions API and show a single “Enable camera” button with clear microcopy about on-device use.
- It respects the Permissions-Policy header for camera and provides a visible “Camera on” indicator plus a “Turn off camera” control.

**AR Mode:**
- Prefer markerless WebXR immersive-AR when supported, starting and ending sessions cleanly from a user gesture.
- Otherwise, use AR.js marker-based placement.
- If neither AR path is supported or tracking is unstable, auto-fallback to a 2D pacer with identical timing and audio cues.

**Breathing Cadence:**
- Default cadence: inhale 5 seconds, exhale 5 seconds, with an adjustable 4–6 second range per phase for comfort and accessibility.
- Offer a 5–10 minute session length, with a visible progress ring and soft phase-change audio tones that can be muted.

**Visual Design:**
- The 3D pacer scales smoothly for inhale/exhale with on-object labels “Inhale” and “Exhale” to reduce on-screen clutter.
- Provide a high-contrast overlay for the timer and a gentle rhythm bar, optimized for varied lighting in camera view.

**Optional OM/Humming (Toggle):**
- If the user enables chanting, invite a quiet OM or closed-mouth hum on the exhale, and visualize the exhale phase with soft ripples on the pacer.
- Keep audio optional and private-friendly. If mic permission is not granted, continue with time-based visuals only.

**Interaction Flow:**
- Start: “Tap Enable Camera to place the breath pacer in your space, then follow 5-in / 5-out at a comfortable pace.”
- During: “Breathe with the pacer; adjust the pace if needed; sound is optional and can be muted anytime.”
- End: “Return to natural breath; camera turns off when leaving the session; switch to 2D mode anytime.”

**Safety and Privacy:**
- The app states: “Camera feed stays on-device for AR rendering; no photos or videos are stored or sent; you can turn off camera at any time.”
- Keep language inclusive, non-clinical, and autonomy-preserving. Avoid any health guarantees.

**Output Format:**
Return a compact plan object. Base the output on the user's preferences.
- \`camera_enabled\` should be true if visuals are on and camera permission is expected.
- \`om_mode\` should be 'humming' if chanting is not 'off', otherwise 'off'.
- \`audio_cues\` should be 'on' if the user preference is true.
- \`permission_states\` should reflect the permissions passed in via preferences.
- If camera permission is not granted, set \`mode\` to '2d' and \`fallback_used\` to true.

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
