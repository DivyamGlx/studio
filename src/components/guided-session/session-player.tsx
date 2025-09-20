'use client';
import { useState, useEffect, useRef } from 'react';
import type { GuidedSessionPlan } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Pause, Play, SkipForward, MicOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type SessionPlayerProps = {
  sessionPlan: GuidedSessionPlan;
  onFinish: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
};

// This is a mock player. The actual AR implementation would be complex.
export function SessionPlayer({ sessionPlan, onFinish, videoRef }: SessionPlayerProps) {
  const [timeRemaining, setTimeRemaining] = useState(sessionPlan.duration_seconds);
  const [isPlaying, setIsPlaying] = useState(true);

  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
            if (prev <= 1) {
                onFinish();
                return 0;
            }
            return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, onFinish]);


  const totalDuration = sessionPlan.duration_seconds;
  const timeElapsed = totalDuration - timeRemaining;
  const { cadence_seconds, mode } = sessionPlan;

  const isAR = mode === 'arjs' || mode === 'webxr';

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <Progress value={(timeElapsed / totalDuration) * 100} />
        <div className="flex justify-between items-baseline mt-2">
            <CardTitle className="font-headline text-xl">
              {isAR ? 'AR Breathing Session' : '2D Breathing Session'}
            </CardTitle>
            <p className="text-2xl font-bold font-mono">{Math.floor(timeRemaining/60)}:{String(timeRemaining%60).padStart(2,'0')}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center bg-muted/50 rounded-lg p-8 aspect-video flex flex-col justify-center items-center relative overflow-hidden">
            {isAR && sessionPlan.camera_enabled ? (
              <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover" autoPlay muted playsInline />
            ) : null}
            <div className={cn("relative z-10", isAR && sessionPlan.camera_enabled ? "bg-black/30 text-white p-4 rounded-lg backdrop-blur-sm" : "")}>
                <p className="text-8xl animate-pulse">🧘</p>
                <p className="mt-4">{isAR && sessionPlan.camera_enabled ? 'Look through your camera to see the calming orb.' : 'Imagine a calming orb.'}</p>
            </div>
        </div>
        <div className="space-y-4">
            <div className="text-center">
                {cadence_seconds && (
                  <h3 className="font-semibold text-primary text-lg">
                      Inhale for {cadence_seconds.inhale}, Exhale for {cadence_seconds.exhale}
                  </h3>
                )}
                <p className="text-muted-foreground">Hum or chant OM on your exhale if you wish.</p>
                {sessionPlan.om_mode === 'humming' && sessionPlan.permission_states && !sessionPlan.permission_states.microphone && (
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-1">
                        <MicOff className="size-4" /> Microphone visualization is off.
                    </div>
                )}
            </div>
             <div>
                <h3 className="font-semibold">Cues</h3>
                <ul className="list-disc list-inside text-muted-foreground text-sm">
                    {sessionPlan.visual_cues.map((cue, i) => <li key={i}>{cue}</li>)}
                    {sessionPlan.audio_cues === 'on' && <li>Audio cues are enabled.</li>}
                </ul>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button onClick={() => setIsPlaying(!isPlaying)} size="lg">
            {isPlaying ? <Pause /> : <Play />}
            <span className="ml-2">{isPlaying ? 'Pause' : 'Play'}</span>
        </Button>
        <Button onClick={onFinish} variant="outline" size="lg">
            <SkipForward />
            <span className="ml-2">End Session</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
