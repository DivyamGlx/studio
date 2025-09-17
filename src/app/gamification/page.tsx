
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Award, Bot, Calendar, CheckCircle, Trophy, Users } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';

const quests = [
    { id: 1, name: 'First Chat', description: 'Engage with the AI chatbot.', points: 10, completed: true },
    { id: 2, name: 'Journal Entry', description: 'Write your first journal entry.', points: 20, completed: true },
    { id: 3, name: 'Community Post', description: 'Share a thought in the community forum.', points: 30, completed: false },
    { id: 4, name: 'Book a Session', description: 'Schedule an appointment with a counselor.', points: 50, completed: false },
    { id: 5, name: '7-Day Streak', description: 'Log in for 7 consecutive days.', points: 100, completed: false },
];

const badges = [
    { name: 'Mindful Master', icon: Award, description: 'Complete 10 breathing exercises.', acquired: true },
    { name: 'Chatterbox', icon: Bot, description: 'Have 5 conversations with the AI.', acquired: true },
    { name: 'Community Star', icon: Users, description: 'Receive 20 upvotes on your posts.', acquired: true },
    { name: 'Planner', icon: Calendar, description: 'Book your first appointment.', acquired: false },
    { name: 'Visionary', icon: Trophy, description: 'Reach Level 10.', acquired: false },
];

export default function GamificationPage() {
    return (
        <div className="p-4 sm:p-6 md:p-8 space-y-8">
             <header>
                <h1 className="font-headline text-3xl font-semibold">
                Your Progress
                </h1>
                <p className="text-muted-foreground">
                Track your achievements and stay motivated on your wellness journey.
                </p>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle>Level Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-end">
                        <p className="text-lg font-bold">Level 5</p>
                        <p className="text-muted-foreground text-sm">1250 / 1550 Points</p>
                        <p className="text-lg font-bold text-primary">Level 6</p>
                    </div>
                    <Progress value={(1250/1550) * 100} />
                    <p className="text-center text-sm text-muted-foreground">You're doing great! Only 300 points to the next level.</p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Quests</CardTitle>
                        <CardDescription>Complete quests to earn points and level up.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Task</TableHead>
                                    <TableHead className="text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {quests.map(quest => (
                                    <TableRow key={quest.id} className={quest.completed ? 'bg-secondary/50' : ''}>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className={quest.completed ? 'text-green-500' : 'text-muted-foreground/30'}/>
                                                <div>
                                                    <p className="font-medium">{quest.name}</p>
                                                    <p className="text-xs text-muted-foreground">{quest.description}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right font-bold text-primary">
                                            {quest.completed ? 'Done' : `+${quest.points}`}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Badges</CardTitle>
                        <CardDescription>Collect unique badges for your achievements.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {badges.map(badge => (
                            <div key={badge.name} className={`flex flex-col items-center text-center p-4 rounded-lg border ${badge.acquired ? 'border-amber-500 bg-amber-500/10' : 'bg-muted/50'}`}>
                                <badge.icon className={`size-10 mb-2 ${badge.acquired ? 'text-amber-500' : 'text-muted-foreground/50'}`} />
                                <p className={`font-semibold text-sm ${badge.acquired ? '' : 'text-muted-foreground'}`}>{badge.name}</p>
                                <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

    