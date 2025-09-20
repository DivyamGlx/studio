'use client';
import { useState } from 'react';
import { SessionSetup } from '@/components/guided-session/session-setup';
import { SessionPlayer } from '@/components/guided-session/session-player';
import type {
  GenerateGuidedSessionInput,
  GenerateGuidedSessionOutput,
} from '@/ai/flows/guided-session-flow';

export default function GuidedSessionPage() {
  const [sessionState, setSessionState] = useState<'setup' | 'playing' | 'complete'>('setup');
  const [sessionPlan, setSessionPlan] = useState<GenerateGuidedSessionOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
        <SessionSetup 
          onSessionStart={handleSessionStart} 
          onError={setError}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      )}
      
      {sessionState === 'playing' && sessionPlan && (
        <SessionPlayer 
            sessionPlan={sessionPlan as any}
            onFinish={handleSessionFinish}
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
            <button onClick={handleReset}>Start a new session</button>
         </div>
      )}
    </div>
  );
}
