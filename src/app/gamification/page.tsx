
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    Award,
    CheckCircle,
    Coins,
    ShieldCheck,
    Star,
    Trophy,
} from 'lucide-react';

const achievements = [
    { icon: <Star className="text-yellow-500" />, title: 'First Steps', description: 'Logged in for the first time.' },
    { icon: <CheckCircle className="text-green-500" />, title: 'Mindful Start', description: 'Completed a breathing exercise.' },
    { icon: <Trophy className="text-amber-600" />, title: 'Chatterbox', description: 'Had 10 conversations with the AI.' },
    { icon: <ShieldCheck className="text-blue-500" />, title: 'Community Helper', description: 'Received 5 upvotes on a post.' },
    { icon: <Award className="text-indigo-500" />, title: 'Resourceful', description: 'Accessed 5 resources.' },
    { icon: <Star className="text-gray-400" />, title: 'Weekly Streak', description: 'Logged in 7 days in a row (Locked).', locked: true },
];

const quests = [
  {
    title: 'Start a conversation',
    description: 'Chat with the AI assistant.',
    points: 10,
    completed: true,
  },
  {
    title: 'Share your thoughts',
    description: 'Make an anonymous post in the forum.',
    points: 20,
    completed: false,
  },
  {
    title: 'Mindful Moment',
    description: 'Complete a breathing exercise.',
    points: 30,
    completed: false,
  },
];


export default function GamificationPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <header>
                <h1 className="font-headline text-3xl font-semibold">Your Progress</h1>
                <p className="text-muted-foreground">
                    Track your achievements and see how far you&apos;ve come on your wellness journey.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Coins className="text-amber-500"/> Total Points</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">1,250</p>
                        <p className="text-sm text-muted-foreground">Earn points by completing quests & activities.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Current Level</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Badge variant="secondary" className="text-lg">Level 5: Mindful Explorer</Badge>
                        <Progress value={62.5} className="mt-4" />
                        <p className="text-sm text-muted-foreground mt-2">750 points to the next level!</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Leaderboard Rank</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">#42</p>
                        <p className="text-sm text-muted-foreground">You are in the top 10% of users!</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Achievements</CardTitle>
                        <CardDescription>Badges you&apos;ve unlocked.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
                        {achievements.map((ach, index) => (
                            <div key={index} className={`flex flex-col items-center gap-2 ${ach.locked ? 'opacity-50' : ''}`}>
                                <div className="p-4 bg-secondary rounded-full">
                                    {ach.icon}
                                </div>
                                <p className="font-semibold text-sm">{ach.title}</p>
                                <p className="text-xs text-muted-foreground">{ach.description}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Daily Quests</CardTitle>
                        <CardDescription>Complete tasks to earn points and build healthy habits.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {quests.map((quest, index) => (
                            <div key={index} className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary/50">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                                    {quest.completed ? <CheckCircle className="text-primary" /> : <Star className="text-primary" />}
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

        </div>
    );
}
