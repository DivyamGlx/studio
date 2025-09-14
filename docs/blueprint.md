# **App Name**: MindCare

## Core Features:

- AI Chatbot Support: Interactive chatbot providing first-aid support, sentiment analysis, mood recommendations, and referral tool options using Google Gemini AI. Gamification elements include points for chatting and custom chatbot avatars.
- Confidential Appointment Booking: Anonymous appointment booking system with counselors, featuring encrypted forms and calendar integration. Points are awarded for booking appointments.
- Psychoeducational Resources: A multilingual (English, Hindi) library of videos, audios, and guides available for offline download. Points are awarded for accessing resources; premium resources can be unlocked via the points system.
- Peer Support Forum: Moderated anonymous forums for peer support with real-time chat functionality. Daily quests include sharing anonymous posts; points and badges are awarded for participation.
- AR Therapy Exercises: Augmented reality (AR) relaxation exercises for mindfulness and stress reduction via phone camera integration, employing AR.js and Three.js. Points are awarded for completing AR sessions. AR themes can be unlocked as rewards.
- Admin Analytics Dashboard: Admin dashboard providing aggregated analytics and trends from user behavior, designed to trigger alerts.
- User Authentication: Firebase-backed authentication allowing for anonymous access to services.
- Gamification System: Points system, badges/achievements, progress levels, daily quests, and a leaderboard to increase engagement and encourage consistent use.
- Daily Mood Checks: Daily mood checks for awarding points.

## Style Guidelines:

- Primary color: Soft blue (#77B5FE) for a sense of calmness and trust.
- Background color: Very light blue (#F0F8FF), almost white, to provide a serene and clean backdrop.
- Accent color: Light green (#90EE90) to promote healing and balance, used sparingly for interactive elements.
- Font pairing: 'Poppins' (sans-serif) for headlines to give a modern, fashionable feel; 'PT Sans' (sans-serif) for body text, offering a modern, accessible, and clean reading experience.
- Use minimalist, calming icons in shades of blue and green to represent different features and categories.
- Responsive layout adapting to different screen sizes, prioritizing ease of navigation and content accessibility. Gamification dashboard section included.
- Subtle transitions and animations using Framer Motion to enhance user engagement without overwhelming the user. Motivational pop-ups for gamification rewards are incorporated.
- Primary Scheme: Use Primary Blue and Green for core UI (e.g., navigation, chatbot bubbles) to maintain a soothing atmosphere.
- Gamification Accents: Apply Points Gold and Accent Orange for points, badges, and quests to create excitement and encourage daily use.
- Backgrounds: Set app-wide backgrounds to Background Light for a peaceful feel, with darker accents for cards or modals.
- Accessibility: Ensure WCAG compliance (e.g., text contrast ratio > 4.5:1). Test with tools like WAVE.
- Customization: In Tailwind, extend the theme in tailwind.config.js like extend: { colors: { 'primary-blue': '#0ea5e9', ... } }.