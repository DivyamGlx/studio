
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

export function SessionPlayer({ sessionPlan, onFinish }: SessionPlayerProps) {
  const allSteps = [...sessionPlan.sessionPlan, {
      name: 'OM Chanting',
      ...sessionPlan.omBlock,
      durationSeconds: sessionPlan.omBlock.durationSeconds,
      visualCues: [`Mode: ${sessionPlan.omBlock.mode}`],
      audioCues: [sessionPlan.omBlock.cadence],
      gratitudePrompt: "Final gratitude for this moment of calm.",
      modifications: "",
      safetyNote: ""
  }];

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(allSteps[0].durationSeconds);
  const [isPlaying, setIsPlaying] = useState(true);

  const totalDuration = allSteps.reduce((acc, step) => acc + step.durationSeconds, 0);
  const [totalTimeElapsed, setTotalTimeElapsed] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
        setTotalTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  useEffect(() => {
    if (timeRemaining <= 0) {
      if (currentStepIndex < allSteps.length - 1) {
        handleSkip();
      } else {
        setIsPlaying(false);
        onFinish();
      }
    }
  }, [timeRemaining]);

  const handleSkip = () => {
    const nextStepIndex = currentStepIndex + 1;
    if (nextStepIndex < allSteps.length) {
        setCurrentStepIndex(nextStepIndex);
        setTimeRemaining(allSteps[nextStepIndex].durationSeconds);
    } else {
        setIsPlaying(false);
        onFinish();
    }
  };

  const currentStep = allSteps[currentStepIndex];

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <Progress value={(totalTimeElapsed / totalDuration) * 100} />
        <div className="flex justify-between items-baseline mt-2">
            <CardTitle className="font-headline text-xl">{currentStep.name} {currentStep.sanskrit && `(${currentStep.sanskrit})`}</CardTitle>
            <p className="text-2xl font-bold font-mono">{Math.floor(timeRemaining/60)}:{String(timeRemaining%60).padStart(2,'0')}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center bg-muted/50 rounded-lg p-8 aspect-video flex flex-col justify-center items-center">
            <p className="text-8xl">{yogaPoseVisuals[currentStep.name as keyof typeof yogaPoseVisuals] || '🧘'}</p>
        </div>
        <div className="space-y-4">
            <div>
                <h3 className="font-semibold text-primary">Gratitude Focus</h3>
                <p className="text-muted-foreground italic">"{currentStep.gratitudePrompt}"</p>
            </div>
             <div>
                <h3 className="font-semibold">Cues</h3>
                <ul className="list-disc list-inside text-muted-foreground text-sm">
                    {currentStep.visualCues.map((cue, i) => <li key={i}>{cue}</li>)}
                    {currentStep.audioCues.map((cue, i) => <li key={i}>{cue}</li>)}
                </ul>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button onClick={() => setIsPlaying(!isPlaying)} size="lg">
            {isPlaying ? <Pause /> : <Play />}
            <span className="ml-2">{isPlaying ? 'Pause' : 'Play'}</span>
        </Button>
        <Button onClick={handleSkip} variant="outline" size="lg">
            <SkipForward />
            <span className="ml-2">Skip</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
