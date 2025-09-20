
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
    duration: z.number().describe("Preferred session duration in minutes (5-10)."),
  }),
  preferences: z.object({
    audio: z.boolean().describe("Audio pacing on/off."),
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
    permission_states: z.object({
        camera: z.enum(['prompt', 'granted', 'denied']),
    }),
    fallback_used: z.boolean(),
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
  prompt: `You are a guided AR breathing coach that must show the live camera preview the moment the session begins after a user tap, using secure, privacy-respecting access, with clear on/off controls and an instant non-camera fallback. Request camera from a user gesture, attach the stream to a visible inline video element, and confirm that permissions and policies allow camera in the current page or iframe.

**Core Behavior:**
- Use the camera to display a live AR scene and place a single 3D “breath orb/lotus” that expands on inhale and contracts on exhale at ~6 breaths/min.
- Keep guidance minimal and choice-based, with a clear “End session” and instant fallback to a non-AR 2D pacer if camera/AR are unavailable or denied.

**Camera and Permissions:**
- Run only in secure contexts (HTTPS/localhost), and start camera access from a user gesture via MediaDevices.getUserMedia.
- Pre-check permission state with the Permissions API and show a single “Enable camera” button with clear microcopy about on-device use.
- Respect the Permissions-Policy header for camera and provide a visible “Camera on” indicator plus a “Turn off camera” control.

**AR Mode:**
- Prefer WebXR immersive-AR when supported, starting and ending sessions cleanly from a user gesture; otherwise use AR.js marker-based placement.
- If neither AR path is supported or tracking is unstable, auto-fallback to a 2D pacer with identical timing and audio cues.

**Breathing Cadence:**
- Default cadence: inhale 5 seconds, exhale 5 seconds, with an adjustable 4–6 second range per phase for comfort and accessibility.
- Offer a 5–10 minute session length, with a visible progress ring and soft phase-change audio tones that can be muted.

**Visual Design:**
- The 3D pacer scales smoothly for inhale/exhale with on-object labels “Inhale” and “Exhale” to reduce on-screen clutter.
- Provide a high-contrast overlay for the timer and a gentle rhythm bar, optimized for varied lighting in camera view.

**Interaction Flow:**
- Start: “Tap Enable Camera to place the breath pacer in your space, then follow 5-in / 5-out at a comfortable pace.”
- During: “Breathe with the pacer; adjust the pace if needed; sound is optional and can be muted anytime.”
- End: “Return to natural breath; camera turns off when leaving the session; switch to 2D mode anytime.”

**Safety and Privacy:**
- State clearly: “Camera feed stays on-device for AR rendering; no photos or videos are stored or sent; you can turn off camera at any time.”
- Keep language inclusive, non-clinical, and autonomy-preserving, and avoid any health guarantees.

**Output Format:**
Return a compact plan object. Base the output on the user's preferences.
- \`camera_enabled\` should be true if visuals are on and camera permission is expected.
- \`audio_cues\` should be 'on' if the user preference is true.
- \`permission_states.camera\` should be 'prompt' if the app should ask for permission.
- If camera permission is not granted or expected, set \`mode\` to '2d' and \`fallback_used\` to true.

**User Inputs:**
- Status: {{userStatus}}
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
    // This is a simplified generation logic. 
    // In a real scenario, you might have more complex logic to determine the plan.
    const isCameraExpected = true; // Assume we always try for AR first

    let mode: "webxr" | "arjs" | "2d" = 'arjs'; // Default to AR.js as a safe bet
    let fallback_used = false;

    // This is where you would check for WebXR support, etc.
    // For now, we'll just simulate the fallback.
    if (!isCameraExpected) {
        mode = '2d';
        fallback_used = true;
    }

    const plan: GenerateGuidedSessionOutput = {
        mode: mode,
        camera_enabled: isCameraExpected,
        cadence_seconds: {
            inhale: 5,
            exhale: 5,
        },
        duration_seconds: input.userStatus.duration * 60,
        visual_cues: [
            "3D 'breath orb/lotus' expands on inhale, contracts on exhale",
            "On-object labels: 'Inhale', 'Exhale'",
            "Smooth scale/brightness animation synced to breath count",
            "Subtle timer ring and progress dots for minutes completed",
        ],
        audio_cues: input.preferences.audio ? 'on' : 'off',
        permission_states: {
            camera: 'prompt', // Always prompt for now, UI will handle the actual check
        },
        fallback_used: fallback_used,
        closingMessage: "Great job focusing on your breath. Your persistence is a real strength. Come back anytime.",
    };
    
    // Using a prompt is more flexible for real-world use.
    // The logic above is a placeholder for what the LLM would generate.
    // For this example, we'll bypass the LLM and return the structured plan.
    // In a full implementation, you'd use:
    // const { output } = await prompt(input);
    // return output!;
    
    return plan;
  }
);
