
'use client';

import { useState, useCallback } from 'react';
import type { MoodResponse, MindCareState } from '@/lib/types';


export const useMindCareAI = () => {
  const [state, setState] = useState<MindCareState>({
    step: 1,
    mood: null,
    responses: [],
    currentQuestions: [],
    isComplete: false,
    needsCrisisIntervention: false,
  });

  const startConversation = useCallback(() => {
    setState(prev => ({
      ...prev,
      step: 1,
      currentQuestions: ["Hey, I'm here to listen. How are you feeling today?"]
    }));
  }, []);

  const processMoodInput = useCallback((input: string) => {
    const normalizedInput = input.toLowerCase().trim();
    let detectedMood: MindCareState['mood'] = null;
    let questions: string[] = [];

    if (normalizedInput.includes('fine') || normalizedInput.includes('okay')) {
      detectedMood = 'neutral';
      questions = [
        "Got it. On a scale of 1–10, how's your energy today?",
        "What's something that's been on your mind lately?"
      ];
    } else if (normalizedInput.includes('sad') || normalizedInput.includes('down') || normalizedInput.includes('low')) {
      detectedMood = 'sad';
      questions = [
        "I'm sorry you're feeling low. Do you know what triggered this feeling?",
        "How have your sleep and appetite been recently?",
        "Do you feel like talking with friends or are you withdrawing socially?"
      ];
    } else if (normalizedInput.includes('stressed') || normalizedInput.includes('anxious')) {
      detectedMood = 'stressed';
      questions = [
        "That sounds tough. Is your stress more about academics, relationships, or something else?",
        "Have you noticed any physical signs like racing heart or restlessness?",
        "How are you coping when stress hits—do you try to distract yourself, or does it overwhelm you?"
      ];
    } else if (normalizedInput.includes('happy') || normalizedInput.includes('good')) {
      detectedMood = 'positive';
      questions = [
        "That's great! What's something recently that made you feel good?",
        "Do you want to share any goal you're excited about right now?"
      ];
    } else {
      questions = ["Thank you for sharing. Could you describe your mood as Fine, Sad, Stressed, or Happy?"];
    }

    setState(prev => ({
      ...prev,
      mood: detectedMood,
      step: detectedMood ? 2 : 1,
      currentQuestions: questions,
      responses: [...prev.responses, { question: "How are you feeling today?", answer: input }]
    }));
  }, []);

  const processResponse = useCallback((question: string, answer: string) => {
    setState(prev => {
      const newResponses = [...prev.responses, { question, answer }];
      
      // Check if we've completed mood-specific questions
      const moodQuestionCounts = {
        neutral: 2,
        positive: 2,
        sad: 3,
        stressed: 3
      };

      const expectedCount = prev.mood ? moodQuestionCounts[prev.mood] : 0;
      const moodResponses = newResponses.filter(r => r.question !== "How are you feeling today?");

      if (moodResponses.length >= expectedCount && prev.step === 2) {
        // Move to universal check-ins
        return {
          ...prev,
          responses: newResponses,
          step: 3,
          currentQuestions: [
            "How have you been sleeping the past few days?",
            "Have you been feeling motivated to do daily tasks, or is it hard to start things?",
            "Do you feel supported by friends/family, or mostly on your own?"
          ]
        };
      } else if (prev.step === 3 && moodResponses.length >= expectedCount + 3) {
        // Calculate final score and provide response
        const score = calculateMoodScore(prev.mood, newResponses);
        const finalMessage = getFinalMessage(score);
        
        return {
          ...prev,
          responses: newResponses,
          step: 4,
          isComplete: true,
          needsCrisisIntervention: score >= 8,
          currentQuestions: [finalMessage]
        };
      }

      return {
        ...prev,
        responses: newResponses
      };
    });
  }, []);

  const calculateMoodScore = (mood: MindCareState['mood'], responses: MoodResponse[]): number => {
    let baseScore = 5;
    
    switch (mood) {
      case 'positive':
        baseScore = 2;
        break;
      case 'neutral':
        baseScore = 4;
        break;
      case 'sad':
      case 'stressed':
        baseScore = 7;
        break;
    }

    // Analyze responses for severity indicators
    const responseText = responses.map(r => r.answer.toLowerCase()).join(' ');
    
    if (responseText.includes('terrible') || responseText.includes('hopeless') || 
        responseText.includes('suicide') || responseText.includes('harm')) {
      baseScore = Math.max(baseScore, 9);
    } else if (responseText.includes('overwhelming') || responseText.includes('can\'t cope')) {
      baseScore = Math.max(baseScore, 8);
    } else if (responseText.includes('struggling') || responseText.includes('difficult')) {
      baseScore = Math.max(baseScore, 6);
    }

    return Math.min(baseScore, 10);
  };

  const getFinalMessage = (score: number): string => {
    if (score <= 3) {
      return "Thanks for sharing. If you'd like, journaling or reflecting on your positive experiences could be helpful.";
    } else if (score >= 4 && score <= 7) {
      return "It can help to try some stress-coping or mindfulness techniques. Would you like some grounding exercises or self-care tips?";
    } else {
      return "I really appreciate you opening up. From what you've shared, it sounds like things feel very heavy right now. I think it could really help to talk to a professional. Don't worry—it's completely anonymous. I'll connect you with a counselor right away.";
    }
  };

  const resetConversation = useCallback(() => {
    setState({
      step: 1,
      mood: null,
      responses: [],
      currentQuestions: [],
      isComplete: false,
      needsCrisisIntervention: false,
    });
  }, []);

  return {
    state,
    startConversation,
    processMoodInput,
    processResponse,
    resetConversation,
  };
};
