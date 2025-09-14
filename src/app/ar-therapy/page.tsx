'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Play,
  Pause,
  Settings,
  Wind,
  Fullscreen,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { arExercises } from '@/lib/data';
import type { ARExercise } from '@/lib/types';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

const breathingPatterns = {
  '4-4-4': { name: 'Balanced Breathing', intervals: { inhale: 4, hold: 4, exhale: 4 }, total: 12 },
  '4-7-8': { name: '4-7-8 Breathing', intervals: { inhale: 4, hold: 7, exhale: 8 }, total: 19 },
  'box': { name: 'Box Breathing', intervals: { inhale: 4, hold: 4, exhale: 4, hold2: 4 }, total: 16 },
};

type PatternKey = keyof typeof breathingPatterns;

function BreathingExercisePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [pattern, setPattern] = useState<PatternKey>('4-4-4');
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'hold2'>('inhale');
  const [countdown, setCountdown] = useState(0);
  const timerRef = useRef<NodeJS.Timeout>();
  const phaseRef = useRef(phase);

  useEffect(() => {
    if (isPlaying) {
      const currentPattern = breathingPatterns[pattern];
      const intervals = currentPattern.intervals;
      
      const sequence: { phase: 'inhale' | 'hold' | 'exhale' | 'hold2', duration: number }[] = [
        { phase: 'inhale', duration: intervals.inhale },
        { phase: 'hold', duration: intervals.hold },
        { phase: 'exhale', duration: intervals.exhale },
      ];

      if (pattern === 'box' && 'hold2' in intervals) {
        sequence.push({ phase: 'hold2', duration: intervals.hold2 });
      }

      let sequenceIndex = 0;

      const runTimer = () => {
        const currentPhase = sequence[sequenceIndex];
        phaseRef.current = currentPhase.phase;
        setPhase(currentPhase.phase);
        setCountdown(currentPhase.duration);

        timerRef.current = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              sequenceIndex = (sequenceIndex + 1) % sequence.length;
              const nextPhase = sequence[sequenceIndex];
              phaseRef.current = nextPhase.phase;
              setPhase(nextPhase.phase);
              return nextPhase.duration;
            }
            return prev - 1;
          });
        }, 1000);
      };

      runTimer();
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isPlaying, pattern]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const getPhaseText = () => {
    switch(phase) {
      case 'inhale': return 'Breathe In...';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out...';
      case 'hold2': return 'Hold';
      default: return '';
    }
  }

  const getSphereClass = () => {
    if (!isPlaying) return '';
    const durationMap = {
      'inhale': breathingPatterns[pattern].intervals.inhale,
      'hold': 0.5,
      'hold2': 0.5,
      'exhale': breathingPatterns[pattern].intervals.exhale,
    }
    const duration = durationMap[phaseRef.current];

    switch(phaseRef.current) {
        case 'inhale': return 'animate-inhale';
        case 'exhale': return 'animate-exhale';
        default: return 'animate-hold';
    }
  }
  
  const getSphereStyle = () => {
    if (!isPlaying) return {};
    const durationMap = {
      'inhale': `${breathingPatterns[pattern].intervals.inhale}s`,
      'exhale': `${breathingPatterns[pattern].intervals.exhale}s`,
      'hold': '0.5s',
      'hold2': '0.5s',
    };
    return { animationDuration: durationMap[phaseRef.current] };
  };

  return (
    <Card className="max-w-2xl mx-auto overflow-hidden">
        <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Wind/> Interactive Breathing</CardTitle>
            <CardDescription>Follow the visual guide to find your calm.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-8 p-8 md:p-12">
            <div className="relative flex items-center justify-center w-64 h-64">
                <div 
                    className={cn("breathing-sphere shadow-2xl", getSphereClass())}
                    style={getSphereStyle()}
                    key={phase} // Re-trigger animation on phase change
                />
                <div className="absolute flex flex-col items-center justify-center text-center">
                    <p className="text-xl font-medium text-white mix-blend-difference">{getPhaseText()}</p>
                    <p className="text-6xl font-bold text-white mix-blend-difference">{countdown}</p>
                </div>
            </div>

            <div className="text-center">
                <p className="font-medium">{breathingPatterns[pattern].name}</p>
                <p className="text-muted-foreground text-sm">Follow the sphere as it expands and contracts.</p>
            </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <Settings className="text-muted-foreground" />
                <Select value={pattern} onValueChange={(value) => setPattern(value as PatternKey)} disabled={isPlaying}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select a pattern" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="4-4-4">{breathingPatterns['4-4-4'].name}</SelectItem>
                        <SelectItem value="4-7-8">{breathingPatterns['4-7-8'].name}</SelectItem>
                        <SelectItem value="box">{breathingPatterns['box'].name}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button onClick={handleTogglePlay} size="lg">
                {isPlaying ? <Pause className="mr-2" /> : <Play className="mr-2" />}
                {isPlaying ? 'Pause' : 'Play'}
            </Button>
        </CardFooter>
      </Card>
  )
}

function ARExerciseCard({ exercise }: { exercise: ARExercise }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showControls, setShowControls] = useState(false);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current && videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };
  
  return (
      <Card 
        className="overflow-hidden"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
          <div className="relative aspect-video">
              <Image
                  src={exercise.imageUrl}
                  alt={exercise.title}
                  layout="fill"
                  objectFit="cover"
                  className={cn("transition-opacity", isPlaying ? 'opacity-0' : 'opacity-100')}
              />
              <video 
                  ref={videoRef} 
                  className="absolute inset-0 w-full h-full"
                  src={exercise.videoUrl} 
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
              />
              {showControls && isPlaying && (
                  <div className="absolute bottom-2 right-2 flex items-center gap-2">
                      <Button size="icon" variant="ghost" onClick={handlePlayPause}>
                          {isPlaying ? <Pause className="text-white"/> : <Play className="text-white"/>}
                      </Button>
                      <Button size="icon" variant="ghost" onClick={handleMute}>
                          {isMuted ? <VolumeX className="text-white"/> : <Volume2 className="text-white"/>}
                      </Button>
                      <Button size="icon" variant="ghost" onClick={handleFullscreen}>
                          <Fullscreen className="text-white"/>
                      </Button>
                  </div>
              )}
          </div>
          <CardHeader>
              <CardTitle>{exercise.title}</CardTitle>
              <CardDescription>{exercise.description}</CardDescription>
          </CardHeader>
          <CardContent>
              <p className="text-sm text-muted-foreground">{exercise.duration}</p>
          </CardContent>
          <CardFooter>
            {!isPlaying && (
              <Button onClick={handlePlayPause} className="w-full">
                  <Play className="mr-2" /> Start Session
              </Button>
            )}
          </CardFooter>
      </Card>
  );
}

export default function ARTherapyPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
  }, []);
  

  return (
    <div className="p-4 sm:p-6 md:p-8">
       <style jsx>{`
        .breathing-sphere {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            background: radial-gradient(circle, hsl(var(--primary)), hsl(var(--accent)));
            transition: transform 1s ease-in-out;
            will-change: transform;
        }
        @keyframes inhale {
            from { transform: scale(1); }
            to { transform: scale(1.5); }
        }
        @keyframes exhale {
            from { transform: scale(1.5); }
            to { transform: scale(1); }
        }
        @keyframes hold {
            /* No change in scale */
        }
        .animate-inhale {
            animation-name: inhale;
            animation-timing-function: ease-out;
            animation-fill-mode: forwards;
        }
        .animate-exhale {
            animation-name: exhale;
            animation-timing-function: ease-in;
            animation-fill-mode: forwards;
        }
        .animate-hold {
            animation-name: hold;
            animation-timing-function: linear;
            animation-fill-mode: forwards;
        }
      `}</style>
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-semibold">
          AR & Breathing Exercises
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Immerse yourself in augmented reality experiences or center yourself with guided breathing.
        </p>
      </header>

      <div className="space-y-12">
        <BreathingExercisePlayer />

        <div>
          <h2 className="text-2xl font-headline font-semibold mb-6 text-center">Augmented Reality Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Live AR Preview</CardTitle>
                    <CardDescription>Your camera feed for AR experiences.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video bg-muted rounded-md overflow-hidden relative">
                      <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                      {hasCameraPermission === false && (
                          <div className="absolute inset-0 flex items-center justify-center p-4">
                              <Alert variant="destructive">
                                  <AlertTitle>Camera Access Required</AlertTitle>
                                  <AlertDescription>
                                      Please allow camera access in your browser settings to use AR features.
                                  </AlertDescription>
                              </Alert>
                          </div>
                      )}
                    </div>
                </CardContent>
            </Card>

            {arExercises.map((exercise) => (
              <ARExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
