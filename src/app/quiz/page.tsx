'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Check, MessageSquare, RotateCw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const quizQuestions = [
  {
    id: 'q1',
    text: 'Have you been feeling nervous, anxious, or on edge more than usual in the past two weeks?',
  },
  {
    id: 'q2',
    text: 'Have you been unable to stop or control worrying?',
  },
  {
    id: 'q3',
    text: 'Have you had trouble relaxing?',
  },
  {
    id: 'q4',
    text: 'Have you felt so restless that it is hard to sit still?',
  },
  {
    id: 'q5',
    text: 'Have you been feeling down, depressed, or hopeless?',
  },
  {
    id: 'q6',
    text: 'Have you had little interest or pleasure in doing things you normally enjoy?',
  },
   {
    id: 'q7',
    text: 'Have you had trouble falling or staying asleep, or sleeping too much?',
  },
  {
    id: 'q8',
    text: 'Have you been feeling tired or having little energy?',
  }
];

type Answers = {
  [key: string]: 'yes' | 'no';
};

export default function QuizPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerChange = (questionId: string, value: 'yes' | 'no') => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length !== quizQuestions.length) {
      // Or show a toast message
      alert('Please answer all questions.');
      return;
    }
    setShowResults(true);
  };
  
  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
  }

  const yesCount = Object.values(answers).filter(a => a === 'yes').length;
  
  const getFeedback = () => {
    if (yesCount <= 2) {
      return {
        title: "Things seem to be going well.",
        message: "Based on your responses, you're managing well. Keep up the positive habits and remember to check in with yourself regularly."
      };
    } else if (yesCount <= 5) {
      return {
        title: "You may be experiencing some challenges.",
        message: "Your answers suggest you might be going through a tough time. It could be helpful to explore some resources on stress management or talk to someone you trust."
      };
    } else {
      return {
        title: "It sounds like things are very difficult right now.",
        message: "We're sorry to hear you're struggling. It's brave of you to acknowledge it. We strongly recommend talking to a professional. You're not alone, and help is available."
      };
    }
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-[#483d8b] min-h-screen">
      <style jsx>{`
        .yes-option {
          background-color: #2e8b57;
          border-color: #2e8b57;
          color: white;
        }
        .no-option {
          background-color: #ff69b4;
          border-color: #ff69b4;
          color: white;
        }
      `}</style>
      <Card className="mx-auto max-w-2xl bg-white/90">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">
            Wellness Check-in
          </CardTitle>
          <CardDescription>
            This is not a diagnosis, but a tool for self-reflection. Answer "Yes" or "No" based on how you've felt over the last two weeks.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {!showResults ? (
            <div className="space-y-6">
              {quizQuestions.map((q, index) => (
                <div key={q.id}>
                    <p className="font-medium mb-3">{index + 1}. {q.text}</p>
                    <RadioGroup
                        onValueChange={(value: 'yes' | 'no') => handleAnswerChange(q.id, value)}
                        value={answers[q.id]}
                        className="flex gap-6"
                    >
                        <Label className={`flex items-center gap-2 cursor-pointer rounded-md border p-3 flex-1 has-[input:checked]:ring-2 has-[input:checked]:ring-offset-2 ${answers[q.id] === 'yes' ? 'yes-option' : ''}`}>
                            <RadioGroupItem value="yes" id={`${q.id}-yes`} className="border-white text-white"/>
                            Yes
                        </Label>
                        <Label className={`flex items-center gap-2 cursor-pointer rounded-md border p-3 flex-1 has-[input:checked]:ring-2 has-[input:checked]:ring-offset-2 ${answers[q.id] === 'no' ? 'no-option' : ''}`}>
                            <RadioGroupItem value="no" id={`${q.id}-no`} className="border-white text-white"/>
                            No
                        </Label>
                    </RadioGroup>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-8 bg-yellow-200 rounded-lg">
                <Check className="mx-auto size-12 bg-green-500 text-white rounded-full p-2" />
                <h3 className="text-xl font-headline mt-4">{getFeedback().title}</h3>
                <p className="text-muted-foreground mt-2">{getFeedback().message}</p>

                <Separator className="my-6" />
                
                <h4 className="font-semibold">Your Results</h4>
                <p className="text-muted-foreground"><span className="font-bold text-primary">{yesCount}</span> "Yes" answers out of {quizQuestions.length}</p>
                 <div className="mt-4 flex gap-4 justify-center">
                    <Button>Let's try it</Button>
                    <Button variant="outline">Maybe later</Button>
                </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex-col gap-4">
            {showResults ? (
                 <Button onClick={handleReset} variant="outline" className="w-full">
                    <RotateCw className="mr-2"/> Take Quiz Again
                </Button>
            ) : (
                <Button onClick={handleSubmit} className="w-full" disabled={Object.keys(answers).length !== quizQuestions.length}>
                    I'm done, see my results!
                </Button>
            )}
             <Button variant="link">Connect with a counselor</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
