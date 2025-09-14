'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { moods } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Smile } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MoodCheckCard() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (selectedMood) {
      setSubmitted(true);
      toast({
        title: 'Mood logged!',
        description: 'You earned 5 points for checking in today.',
      });
    }
  };

  if (submitted) {
    return (
      <Card className="flex flex-col items-center justify-center bg-accent/50 text-center">
        <CardHeader>
          <CardTitle className="font-headline">Thanks for checking in!</CardTitle>
          <CardDescription>Your mood has been logged for today.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl">{selectedMood}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Smile className="size-5" />
          Daily Mood Check
        </CardTitle>
        <CardDescription>How are you feeling today?</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-around">
        {moods.map((mood) => (
          <button
            key={mood.label}
            onClick={() => setSelectedMood(mood.emoji)}
            className={cn(
              'flex flex-col items-center gap-2 rounded-lg p-2 transition-all',
              selectedMood === mood.emoji
                ? 'bg-primary/20'
                : 'hover:bg-secondary'
            )}
          >
            <span className="text-3xl">{mood.emoji}</span>
            <span className="text-xs text-muted-foreground">{mood.label}</span>
          </button>
        ))}
      </CardContent>
      <CardFooter>
        <Button
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={handleSubmit}
          disabled={!selectedMood}
        >
          Submit (+5 Points)
        </Button>
      </CardFooter>
    </Card>
  );
}
