
import type { LucideIcon } from "lucide-react";
import type { AnalyzeJournalEntryOutput } from "@/ai/flows/analyze-journal-entry";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  color?: string;
  isChidren?: boolean;
  children?: NavItem[];
  protected?: boolean;
};

export type Counselor = {
  id: string;
  name: string;
  specialty: string;
  imageUrl: string;
  imageHint: string;
  bio: string;
  languages: string[];
};

export type Resource = {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'guide';
  language: 'English' | 'Hindi';
  description: string;
  imageUrl: string;
  imageHint: string;
  duration?: string; // e.g., "15 min"
  isPremium: boolean;
  points: number;
  contentUrl?: string; // for offline download
};

export type ForumPost = {
  id: string;
  title: string;
  author: string;
  avatarUrl: string;
  avatarHint: string;
  timestamp: string;
  content: string;
  tags: string[];
  comments: number;
  upvotes: number;
  hearts: number;
  laughs: number;
};

export type Mood = {
  emoji: string;
  label: string;
};

export type ARExercise = {
  id:string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  imageHint: string;
  duration: string;
  isPremium: boolean;
  points: number;
};

export type JournalEntry = {
    id: string;
    date: string;
    title: string;
    content: string;
    mood?: string;
    analysis: AnalyzeJournalEntryOutput | null;
};

export type ZenGardenInteraction = {
    x: number;
    y: number;
    size: number;
};

export interface MoodResponse {
  question: string;
  answer: string;
}

export interface MindCareState {
  step: number;
  mood: 'neutral' | 'sad' | 'stressed' | 'positive' | null;
  responses: MoodResponse[];
  currentQuestions: string[];
  isComplete: boolean;
  needsCrisisIntervention: boolean;
}
