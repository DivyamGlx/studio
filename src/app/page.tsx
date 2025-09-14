'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Bot,
  Calendar,
  HeartPulse,
  LayoutGrid,
  Library,
  MessageSquarePlus,
  Rocket,
  Trophy,
  Users,
  Wind,
} from 'lucide-react';
import Link from 'next/link';
import { QuickLinkCard } from '@/components/dashboard/quick-link-card';
import { MoodCheckCard } from '@/components/dashboard/mood-check-card';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const quests = [
  {
    title: 'Start a conversation',
    description: 'Chat with the AI assistant.',
    points: 10,
    icon: <Bot className="size-5 text-primary" />,
    completed: true,
  },
  {
    title: 'Share your thoughts',
    description: 'Make an anonymous post in the forum.',
    points: 20,
    icon: <MessageSquarePlus className="size-5 text-primary" />,
    completed: false,
  },
  {
    title: 'Mindful Moment',
    description: 'Complete a breathing exercise.',
    points: 30,
    icon: <Wind className="size-5 text-primary" />,
    completed: false,
  },
];

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);
  
  if (loading || !user) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col gap-8 p-4 sm:p-6 md:p-8">
      <header>
        <h1 className="font-headline text-3xl font-semibold text-foreground">
          Welcome back, {user.displayName || 'Alex'}
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s your personalized wellness dashboard.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MoodCheckCard />

            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Rocket className="size-5" />
                  Your Progress
                </CardTitle>
                <CardDescription>
                  Keep up the great work on your wellness journey!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Points</span>
                  <span className="font-bold text-primary">1,250 PTS</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Level</span>
                  <Badge variant="secondary">Level 5: Mindful Explorer</Badge>
                </div>
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Next Level
                    </span>
                    <span className="text-sm text-muted-foreground">
                      1250 / 2000
                    </span>
                  </div>
                  <Progress value={62.5} />
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/gamification" className="text-sm text-primary hover:underline">
                  View all achievements
                </Link>
              </CardFooter>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Daily Quests</CardTitle>
              <CardDescription>
                Complete tasks to earn points and build healthy habits.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {quests.map((quest, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    {quest.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{quest.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {quest.description}
                    </p>
                  </div>
                  <Badge variant={quest.completed ? 'default' : 'outline'}>
                    {quest.completed ? 'Done' : `+${quest.points} PTS`}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <LayoutGrid className="size-5" />
              Quick Links
            </CardTitle>
            <CardDescription>Access key features quickly.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <QuickLinkCard
              href="/chatbot"
              icon={<Bot />}
              title="AI Chatbot"
            />
            <QuickLinkCard
              href="/resources"
              icon={<Library />}
              title="Resources"
            />
            <QuickLinkCard
              href="/appointments"
              icon={<Calendar />}
              title="Appointments"
            />
            <QuickLinkCard
              href="/forum"
              icon={<Users />}
              title="Community"
            />
            <QuickLinkCard
              href="/ar-therapy"
              icon={<Wind />}
              title="AR & Breathing"
            />
             <QuickLinkCard
              href="/gamification"
              icon={<Trophy />}
              title="Progress"
            />
            <QuickLinkCard
              href="/admin/dashboard"
              icon={<HeartPulse />}
              title="Admin Panel"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
