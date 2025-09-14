import type { Counselor, Resource, ForumPost, Mood, ARExercise } from './types';

export const counselors: Counselor[] = [
  {
    id: '1',
    name: 'Dr. Emily Carter',
    specialty: 'Cognitive Behavioral Therapy',
    imageUrl: 'https://picsum.photos/seed/counselor1/400/400',
    imageHint: 'doctor professional',
    bio: 'Dr. Carter has over 10 years of experience helping clients with anxiety, depression, and stress management through evidence-based CBT techniques.',
    languages: ['English', 'Hindi'],
  },
  {
    id: '2',
    name: 'Dr. Ben Adams',
    specialty: 'Mindfulness & Stress Reduction',
    imageUrl: 'https://picsum.photos/seed/counselor2/400/400',
    imageHint: 'therapist professional',
    bio: 'Dr. Adams is a certified mindfulness coach who specializes in techniques to reduce stress and increase focus. He believes in a holistic approach to mental wellness.',
    languages: ['English'],
  },
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Introduction to Mindfulness',
    type: 'video',
    language: 'English',
    description: 'Learn the basics of mindfulness meditation to reduce stress.',
    imageUrl: 'https://picsum.photos/seed/video1/600/400',
    imageHint: 'meditation nature',
    duration: '15 min',
    isPremium: false,
    points: 10,
    contentUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  },
  {
    id: '2',
    title: 'Guided Breathing Exercise',
    type: 'audio',
    language: 'English',
    description: 'A short audio guide to help you focus on your breath.',
    imageUrl: 'https://picsum.photos/seed/audio1/600/400',
    imageHint: 'calm water',
    duration: '5 min',
    isPremium: false,
    points: 10,
    contentUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4', // Placeholder
  },
  {
    id: '3',
    title: 'Managing Anxiety (Hindi)',
    type: 'guide',
    language: 'Hindi',
    description: 'A comprehensive guide to understanding and managing anxiety.',
    imageUrl: 'https://picsum.photos/seed/guide1/600/400',
    imageHint: 'journal writing',
    isPremium: false,
    points: 20,
    contentUrl: '#',
  },
  {
    id: '4',
    title: 'Advanced CBT Techniques',
    type: 'guide',
    language: 'English',
    description: 'Unlock this premium guide to learn advanced CBT methods.',
    imageUrl: 'https://picsum.photos/seed/guide2/600/400',
    imageHint: 'brain abstract',
    isPremium: true,
    points: 100,
  },
  {
    id: '5',
    title: 'Deep Sleep Meditation (Hindi)',
    type: 'audio',
    language: 'Hindi',
    description: 'A guided meditation in Hindi to help you achieve deep and restful sleep.',
    imageUrl: 'https://picsum.photos/seed/audio2/600/400',
    imageHint: 'night sky',
    duration: '20 min',
    isPremium: true,
    points: 50,
  },
  {
    id: '6',
    title: 'Understanding Depression',
    type: 'video',
    language: 'English',
    description: 'An animated video explaining the symptoms and science of depression.',
    imageUrl: 'https://picsum.photos/seed/video2/600/400',
    imageHint: 'rainy window',
    duration: '10 min',
    isPremium: false,
    points: 15,
  }
];

export const forumPosts: ForumPost[] = [
  {
    id: '1',
    title: 'Feeling overwhelmed with work lately',
    author: 'AnonymousPanda',
    avatarUrl: 'https://picsum.photos/seed/avatar1/100/100',
    avatarHint: 'panda animal',
    timestamp: '2 hours ago',
    content: 'Just wanted to share that I\'ve been feeling really stressed and overwhelmed with my job. It feels like there\'s no end to the tasks. Has anyone felt this way and have any tips?',
    tags: ['work', 'stress', 'anxiety'],
    comments: 12,
    upvotes: 34,
  },
  {
    id: '2',
    title: 'A small victory today!',
    author: 'HopefulSun',
    avatarUrl: 'https://picsum.photos/seed/avatar2/100/100',
    avatarHint: 'sunflower',
    timestamp: '1 day ago',
    content: 'I managed to go for a walk outside for the first time in a week. It was just 15 minutes but it felt like a huge achievement. Wanted to share some positivity!',
    tags: ['positivity', 'achievement', 'self-care'],
    comments: 25,
    upvotes: 112,
  },
];

export const moods: Mood[] = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '🙂', label: 'Calm' },
  { emoji: '😐', label: 'Neutral' },
  { emoji: '😟', label: 'Sad' },
  { emoji: '😠', label: 'Angry' },
];

export const arExercises: ARExercise[] = [
    {
        id: 'ar-1',
        title: 'AR Breathing Sphere',
        description: 'Visualize your breath with a calming sphere that expands and contracts in your own room.',
        imageUrl: 'https://picsum.photos/seed/ar1/600/400',
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        imageHint: 'forest light',
        duration: '5 min',
        isPremium: false,
        points: 25,
    },
    {
        id: 'ar-2',
        title: 'Mindful Garden',
        description: 'Grow a beautiful virtual garden on your desk. A premium AR experience.',
        imageUrl: 'https://picsum.photos/seed/ar2/600/400',
        videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        imageHint: 'zen garden',
        duration: '10 min',
        isPremium: true,
        points: 75,
    }
]
