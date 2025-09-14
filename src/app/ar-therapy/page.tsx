
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Play, Pause, Maximize, Volume2, VolumeX } from 'lucide-react';
import { arExercises } from '@/lib/data';
import { useRef, useState } from 'react';

export default function ARTherapyPage() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handlePlayPause = (exerciseId: string) => {
    const video = videoRefs.current[exerciseId];
    if (video) {
      if (playingVideo === exerciseId) {
        video.pause();
        setPlayingVideo(null);
      } else {
        // Pause currently playing video if any
        if (playingVideo && videoRefs.current[playingVideo]) {
          videoRefs.current[playingVideo]?.pause();
        }
        video.play();
        setPlayingVideo(exerciseId);
      }
    }
  };
  
  const handleStartSession = (exerciseId: string) => {
    handlePlayPause(exerciseId);
  }

  const handleMuteToggle = (exerciseId: string) => {
    const video = videoRefs.current[exerciseId];
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  const handleFullscreen = (exerciseId: string) => {
    const video = videoRefs.current[exerciseId];
    if (video && video.requestFullscreen) {
      video.requestFullscreen();
    }
  };

  const isPlaying = (id: string) => playingVideo === id;

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-semibold">
          AR Relaxation Exercises
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Immerse yourself in calming augmented reality experiences designed to
          reduce stress and promote mindfulness, right from your phone.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {arExercises.map((exercise) => (
          <Card
            key={exercise.id}
            className="overflow-hidden transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-video w-full bg-black group">
              <video
                ref={(el) => (videoRefs.current[exercise.id] = el)}
                poster={exercise.imageUrl}
                className="aspect-video w-full object-cover"
                data-ai-hint={exercise.imageHint}
                playsInline
                onEnded={() => setPlayingVideo(null)}
                muted={isMuted}
              >
                <source src={exercise.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {!isPlaying(exercise.id) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white">
                  {exercise.isPremium ? (
                    <>
                      <Lock className="size-8" />
                      <span className="mt-2 font-bold">
                        Unlock with {exercise.points} points
                      </span>
                    </>
                  ) : (
                    <Button 
                      variant="ghost" 
                      size="lg" 
                      className="text-white hover:bg-white/10 hover:text-white"
                      onClick={() => handleStartSession(exercise.id)}
                    >
                      <Play className="mr-2 size-6" />
                      Start Session
                    </Button>
                  )}
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="flex items-center justify-between text-white">
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={() => handlePlayPause(exercise.id)}>
                    {isPlaying(exercise.id) ? <Pause className="size-5" /> : <Play className="size-5" />}
                  </Button>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={() => handleMuteToggle(exercise.id)}>
                      {isMuted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={() => handleFullscreen(exercise.id)}>
                      <Maximize className="size-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="font-headline">{exercise.title}</CardTitle>
              <CardDescription>{exercise.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Duration: {exercise.duration}
              </p>
            </CardContent>
            {exercise.isPremium && (
              <CardFooter>
                <Button className="w-full" disabled>
                  Unlock with {exercise.points} points
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
