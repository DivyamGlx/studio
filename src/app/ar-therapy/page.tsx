import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { arExercises } from '@/lib/data';

export default function ARTherapyPage() {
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
            <div className="relative">
              <Image
                src={exercise.imageUrl}
                alt={exercise.title}
                width={600}
                height={400}
                className="aspect-video w-full object-cover"
                data-ai-hint={exercise.imageHint}
              />
              {exercise.isPremium && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white">
                  <Lock className="size-8" />
                  <span className="mt-2 font-bold">Unlock with {exercise.points} points</span>
                </div>
              )}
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
            <CardFooter>
              <Button className="w-full" disabled={exercise.isPremium}>
                <PlayCircle className="mr-2 h-4 w-4" />
                Start Session
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
