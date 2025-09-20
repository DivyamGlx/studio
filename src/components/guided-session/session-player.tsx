
'use client';
import { useState, useEffect, useRef } from 'react';
import type { GuidedSessionPlan } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Pause, Play, SkipForward } from 'lucide-react';

const yogaPoseVisuals = {
    "Child’s Pose": "🧘‍♀️",
    "Cat–Cow": "🐈🐄",
    "Legs‑Up‑the‑Wall": "🦵🧱",
    "OM Chanting": "🕉️",
}

type SessionPlayerProps = {
  sessionPlan: GuidedSessionPlan;
  onFinish: () => void;
};

// This is a mock player. The actual AR implementation would be complex.
export function SessionPlayer({ sessionPlan, onFinish }: SessionPlayerProps) {
  const [timeRemaining, setTimeRemaining] = useState(sessionPlan.durationSeconds);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentPrompt, setCurrentPrompt] = useState(0);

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

  useEffect(() => {
      const promptInterval = Math.floor(sessionPlan.durationSeconds / sessionPlan.gratitudePrompts.length);
      const promptTimer = setInterval(() => {
          setCurrentPrompt(p => (p + 1) % sessionPlan.gratitudePrompts.length);
      }, promptInterval * 1000);
      return () => clearInterval(promptTimer);
  }, [sessionPlan.durationSeconds, sessionPlan.gratitudePrompts.length]);


  const totalDuration = sessionPlan.durationSeconds;
  const timeElapsed = totalDuration - timeRemaining;
  const { cadenceSeconds } = sessionPlan;

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <Progress value={(timeElapsed / totalDuration) * 100} />
        <div className="flex justify-between items-baseline mt-2">
            <CardTitle className="font-headline text-xl">AR Breathing Session</CardTitle>
            <p className="text-2xl font-bold font-mono">{Math.floor(timeRemaining/60)}:{String(timeRemaining%60).padStart(2,'0')}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center bg-muted/50 rounded-lg p-8 aspect-video flex flex-col justify-center items-center">
            <p className="text-8xl animate-pulse">🧘</p>
            <p className="mt-4 text-muted-foreground">Imagine a calming orb in your room.</p>
        </div>
        <div className="space-y-4">
            <div className="text-center">
                <h3 className="font-semibold text-primary text-lg">
                    Inhale for {cadenceSeconds.inhale}, Exhale for {cadenceSeconds.exhale}
                </h3>
                <p className="text-muted-foreground">Hum or chant OM on your exhale if you wish.</p>
            </div>
            <div>
                <h3 className="font-semibold text-primary">Gratitude Focus</h3>
                <p className="text-muted-foreground italic">"{sessionPlan.gratitudePrompts[currentPrompt]}"</p>
            </div>
             <div>
                <h3 className="font-semibold">Cues</h3>
                <ul className="list-disc list-inside text-muted-foreground text-sm">
                    {sessionPlan.visualCues.map((cue, i) => <li key={i}>{cue}</li>)}
                    {sessionPlan.audioCues.map((cue, i) => <li key={i}>{cue}</li>)}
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
