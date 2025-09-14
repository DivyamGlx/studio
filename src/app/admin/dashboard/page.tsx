import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  AlertTriangle,
  Smile,
  Users,
} from 'lucide-react';
import { MoodTrendChart } from '@/components/admin/mood-trend-chart';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const alerts = [
    { id: 1, type: "Sentiment Spike", details: "Negative sentiment spike in forum.", timestamp: "2m ago", level: "High" },
    { id: 2, type: "User Report", details: "User #1234 reported a post.", timestamp: "15m ago", level: "Medium" },
    { id: 3, type: "System", details: "AI service latency > 500ms", timestamp: "1h ago", level: "Low" },
]

export default function AdminDashboardPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
      <header>
        <h1 className="font-headline text-3xl font-semibold">
          Admin Analytics
        </h1>
        <p className="text-muted-foreground">
          Aggregated insights and trends from user behavior.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,823</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Engagements</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,452</div>
            <p className="text-xs text-muted-foreground">+15% from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Mood</CardTitle>
            <Smile className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Calm</div>
            <p className="text-xs text-muted-foreground">Slightly down from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">3</div>
            <p className="text-xs text-muted-foreground">2 high priority</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">User Mood Trends</CardTitle>
            <CardDescription>Daily mood check-ins over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <MoodTrendChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Recent Alerts</CardTitle>
                <CardDescription>System and user-generated alerts that may require attention.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Type</TableHead>
                            <TableHead>Level</TableHead>
                            <TableHead className="text-right">Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {alerts.map(alert => (
                            <TableRow key={alert.id}>
                                <TableCell className="font-medium">{alert.type}</TableCell>
                                <TableCell>
                                    <Badge variant={alert.level === 'High' ? 'destructive' : alert.level === 'Medium' ? 'default' : 'secondary'} className={alert.level === 'Medium' ? 'bg-amber-500' : ''}>
                                        {alert.level}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right text-muted-foreground">{alert.timestamp}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
