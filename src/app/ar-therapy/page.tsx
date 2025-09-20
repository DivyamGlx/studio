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
  const { toast } = useToast();

  useEffect(() => {
    // Pre-flight check for permissions
    const checkPermissions = async () => {
      try {
        const cameraStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
        if (cameraStatus.state === 'granted') setHasCameraPermission(true);
        if (cameraStatus.state === 'denied') setHasCameraPermission(false);
        
        const micStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        if (micStatus.state === 'granted') setHasMicPermission(true);
        if (micStatus.state === 'denied') setHasMicPermission(false);
      } catch (e) {
        console.warn("Permissions API not supported, will ask on-demand.");
      }
    };
    checkPermissions();
  }, []);

  const requestCameraPermission = async () => {
      if (hasCameraPermission) return;
      setIsLoading(true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        toast({ title: "Camera Access Granted" });
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setError("Camera access is required for the AR experience. You can still use the 2D version.");
      }
      setIsLoading(false);
  }

  const requestMicPermission = async () => {
    if (hasMicPermission) return;
    try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setHasMicPermission(true);
        toast({ title: "Microphone Access Granted" });
      } catch (error) {
        console.error('Error accessing microphone:', error);
        setHasMicPermission(false);
        toast({ variant: 'destructive', title: "Microphone access denied", description: "OM visualization will be disabled."});
      }
  }


  const handleSessionStart = (plan: GenerateGuidedSessionOutput) => {
    setSessionPlan(plan);
    setIsLoading(false);
    setSessionState('playing');
  };
  
  const handleSessionFinish = () => {
    setSessionState('complete');
    // Here you would typically award points/badges based on sessionPlan.achievements
  }

  const handleReset = () => {
    setSessionPlan(null);
    setSessionState('setup');
    setError(null);
    setIsLoading(false);
  }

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
            onSessionStart={handleSessionStart} 
            onError={setError}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            hasCameraPermission={!!hasCameraPermission}
            hasMicPermission={!!hasMicPermission}
          />
          <div className="p-4 border rounded-lg space-y-4">
              <h3 className="font-semibold">Permissions</h3>
              <p className="text-sm text-muted-foreground">
                Enable your camera for the full AR experience and your microphone to visualize your OM chanting. This is optional. Camera and mic data are processed on-device and never stored.
              </p>
               <div className="flex flex-col sm:flex-row gap-4">
                 <Button onClick={requestCameraPermission} disabled={hasCameraPermission === true} className="w-full">
                    <Camera className="mr-2"/> {hasCameraPermission ? 'Camera Enabled' : 'Enable Camera'}
                 </Button>
                 <Button onClick={requestMicPermission} disabled={hasMicPermission === true} variant="outline" className="w-full">
                     <Mic className="mr-2"/> {hasMicPermission ? 'Mic Enabled' : 'Enable Mic (Optional)'}
                 </Button>
               </div>
               {hasCameraPermission === false && (
                   <Alert variant="destructive">
                       <AlertTitle>Camera Access Denied</AlertTitle>
                       <AlertDescription>
                           You have denied camera access. The AR experience will be disabled. You can change this in your browser settings.
                       </AlertDescription>
                   </Alert>
               )}
          </div>
        </div>
      )}
      
      {sessionState === 'playing' && sessionPlan && (
        <SessionPlayer 
            sessionPlan={sessionPlan as any}
            onFinish={handleSessionFinish}
            videoRef={videoRef}
        />
      )}

      {sessionState === 'complete' && sessionPlan && (
         <div className="text-center max-w-md mx-auto">
            <h2 className="text-2xl font-headline font-semibold">Session Complete!</h2>
            <p className="text-muted-foreground mt-2">{sessionPlan.closingMessage}</p>
            {/* Display achievements here */}
         </div>
      )}
      
      {error && (
        <div className="text-center text-destructive">
            <p>Could not generate session: {error}</p>
        </div>
      )}

      {(sessionState !== 'setup' && sessionState !== 'playing') && (
         <div className="text-center mt-8">
            <Button onClick={handleReset} variant="outline">Start a new session</Button>
         </div>
      )}
    </div>
  );
}
