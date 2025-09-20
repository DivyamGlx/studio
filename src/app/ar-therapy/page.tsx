
'use client';
import { useState, useEffect, useRef } from 'react';
import { SessionSetup } from '@/components/guided-session/session-setup';
import { SessionPlayer } from '@/components/guided-session/session-player';
import type {
  GenerateGuidedSessionInput,
  GenerateGuidedSessionOutput,
} from '@/ai/flows/guided-session-flow';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Mic } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function GuidedSessionPage() {
  const [sessionState, setSessionState] = useState<'setup' | 'playing' | 'complete'>('setup');
  const [sessionPlan, setSessionPlan] = useState<GenerateGuidedSessionOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Pre-flight check for permissions
    const checkPermissions = async () => {
      try {
        if (navigator.permissions) {
          const cameraStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
          setHasCameraPermission(cameraStatus.state === 'granted');
          cameraStatus.onchange = () => setHasCameraPermission(cameraStatus.state === 'granted');

          const micStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
          setHasMicPermission(micStatus.state === 'granted');
          micStatus.onchange = () => setHasMicPermission(micStatus.state === 'granted');
        }
      } catch (e) {
        console.warn("Permissions API not supported, will ask on-demand.");
      }
    };
    checkPermissions();
  }, []);

  const requestCameraAndStart = async (plan: GenerateGuidedSessionOutput) => {
    setIsLoading(true);
    // If we want AR, we must have camera permission.
    if (plan.mode !== '2d') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        setHasCameraPermission(true);
        plan.permission_states.camera = 'granted';
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'AR mode disabled. Continuing in 2D mode.',
        });
        // Fallback to 2D mode
        plan.mode = '2d';
        plan.camera_enabled = false;
        plan.fallback_used = true;
        plan.permission_states.camera = 'denied';
      }
    }
    
    // Optional mic permission
    if (plan.audio_cues === 'on') { // Simplified logic for mic
        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });
            setHasMicPermission(true);
        } catch (error) {
            console.error('Mic access denied:', error);
            setHasMicPermission(false);
        }
    }

    handleSessionStart(plan);
    setIsLoading(false);
  };


  const handleSessionStart = (plan: GenerateGuidedSessionOutput) => {
    setSessionPlan(plan);
    setIsLoading(false);
    setSessionState('playing');
  };
  
  const handleSessionFinish = () => {
    setSessionState('complete');
    // Stop camera stream
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    // Here you would typically award points/badges based on sessionPlan.achievements
  }

  const handleReset = () => {
    setSessionPlan(null);
    setSessionState('setup');
    setError(null);
    setIsLoading(false);
  }

  useEffect(() => {
    if (sessionState === 'playing' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [sessionState]);

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-semibold">
          AR Breathing & Gratitude
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          A personalized AR session of yoga, breathing, and gratitude just for you.
        </p>
      </header>

      {sessionState === 'setup' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <SessionSetup 
            onSessionStart={requestCameraAndStart}
            onError={setError}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </div>
      )}
      
      {sessionState === 'playing' && sessionPlan && (
        <SessionPlayer 
            sessionPlan={sessionPlan}
            onFinish={handleSessionFinish}
            videoRef={videoRef}
        />
      )}

      {sessionState === 'complete' && sessionPlan && (
         <div className="text-center max-w-md mx-auto">
            <h2 className="text-2xl font-headline font-semibold">Session Complete!</h2>
            <p className="text-muted-foreground mt-2">{sessionPlan.closingMessage}</p>
            {/* Display achievements here */}
            <div className="mt-8">
                <Button onClick={handleReset} variant="outline">Start a new session</Button>
            </div>
         </div>
      )}
      
      {error && (
        <div className="text-center text-destructive">
            <p>Could not generate session: {error}</p>
            <Button onClick={handleReset} variant="link">Try again</Button>
        </div>
      )}

      {sessionState === 'setup' && hasCameraPermission === false && (
         <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertTitle>Camera Access Recommended</AlertTitle>
            <AlertDescription>
                Camera access is denied. The AR experience will be disabled. You can still use the 2D session or change permissions in your browser settings.
            </AlertDescription>
        </Alert>
      )}

    </div>
  );
}
