
'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  Award,
  BookOpen,
  Bot,
  HeartPulse,
  ShieldAlert,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const activityData = [
  { date: 'Mon', points: 20 },
  { date: 'Tue', points: 35 },
  { date: 'Wed', points: 30 },
  { date: 'Thu', points: 50 },
  { date: 'Fri', points: 45 },
  { date: 'Sat', points: 60 },
  { date: 'Sun', points: 75 },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">
                    Welcome Back, Anonymous User!
                </h1>
                <p className="text-muted-foreground">Here’s a snapshot of your wellness journey.</p>
            </div>
            <Button size="lg" asChild className="bg-destructive hover:bg-destructive/90">
                <Link href="/crisis-support">
                    <ShieldAlert className="mr-2" /> SOS - Get Help Now
                </Link>
            </Button>
        </div>

        {/* Gamification and Biometrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Gamification Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Your Progress</CardTitle>
              <CardDescription>
                You are on a 5-day streak! Keep it up.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-lg bg-primary/10 p-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-primary">Total Points</p>
                  <p className="text-4xl font-bold text-primary">1,250</p>
                </div>
                <div className="text-right">
                    <p className="text-sm font-medium">Level 5</p>
                    <Progress value={60} className="w-40 my-1" />
                    <p className="text-xs text-muted-foreground">300 points to Level 6</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Your Badges</h3>
                <div className="flex gap-4">
                  <Badge variant="default" className="text-base py-1 px-3 bg-amber-500 hover:bg-amber-600"><Award className="mr-2"/>Mindful Master</Badge>
                  <Badge variant="secondary" className="text-base py-1 px-3"><Bot className="mr-2"/>Chatterbox</Badge>
                  <Badge variant="secondary" className="text-base py-1 px-3"><Users className="mr-2"/>Community Star</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Biometric Sync Card */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <HeartPulse /> Biometric Sync
              </CardTitle>
              <CardDescription>
                Connect your smartwatch for deeper insights.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center items-center gap-4">
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">Heart Rate</p>
                    <p className="text-3xl font-bold">72 <span className="text-lg font-normal">bpm</span></p>
                </div>
                <div className="text-center">
                    <p className="text-sm text-muted-foreground">Sleep</p>
                    <p className="text-3xl font-bold">7<span className="text-lg font-normal">h</span> 30<span className="text-lg font-normal">m</span></p>
                </div>
                <Button variant="outline" className="w-full">
                    Sync Smartwatch
                </Button>
            </CardContent>
            <CardContent>
                <p className="text-xs text-center text-muted-foreground">Last synced: 15 mins ago</p>
            </CardContent>
          </Card>
        </div>

        {/* Activity Chart */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Weekly Activity</CardTitle>
                <CardDescription>Points earned this week.</CardDescription>
            </CardHeader>
            <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} width={30}/>
                        <Tooltip
                            contentStyle={{
                                borderRadius: "var(--radius)",
                                border: "1px solid hsl(var(--border))",
                                background: "hsl(var(--card))",
                            }}
                        />
                        <Line type="monotone" dataKey="points" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }}/>
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Quick Links */}
        <div>
            <h2 className="text-xl font-headline font-semibold mb-4 text-center">Start a New Activity</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/chatbot" passHref>
                    <Card className="h-full text-center hover:bg-card/80 hover:shadow-lg transition-shadow p-4 flex flex-col items-center justify-center bg-card/60 backdrop-blur-sm">
                        <Bot className="size-8 mb-2 text-primary"/>
                        <p className="font-semibold">AI Chat</p>
                    </Card>
                </Link>
                <Link href="/journal" passHref>
                    <Card className="h-full text-center hover:bg-card/80 hover:shadow-lg transition-shadow p-4 flex flex-col items-center justify-center bg-card/60 backdrop-blur-sm">
                        <BookOpen className="size-8 mb-2 text-primary"/>
                        <p className="font-semibold">Private Journal</p>
                    </Card>
                </Link>
                 <Link href="/ar-therapy" passHref>
                    <Card className="h-full text-center hover:bg-card/80 hover:shadow-lg transition-shadow p-4 flex flex-col items-center justify-center bg-card/60 backdrop-blur-sm">
                        <Activity className="size-8 mb-2 text-primary"/>
                        <p className="font-semibold">Exercises</p>
                    </Card>
                </Link>
                 <Link href="/forum" passHref>
                    <Card className="h-full text-center hover:bg-card/80 hover:shadow-lg transition-shadow p-4 flex flex-col items-center justify-center bg-card/60 backdrop-blur-sm">
                        <Users className="size-8 mb-2 text-primary"/>
                        <p className="font-semibold">Community</p>
                    </Card>
                </Link>
            </div>
        </div>
      </main>
    </div>
  );
}
