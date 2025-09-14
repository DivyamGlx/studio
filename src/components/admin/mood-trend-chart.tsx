'use client';

import { TrendingUp } from 'lucide-react';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

export const chartData = [
  { day: 'Monday', happy: 50, calm: 120, neutral: 30, sad: 20 },
  { day: 'Tuesday', happy: 60, calm: 110, neutral: 35, sad: 25 },
  { day: 'Wednesday', happy: 55, calm: 130, neutral: 40, sad: 15 },
  { day: 'Thursday', happy: 70, calm: 100, neutral: 25, sad: 10 },
  { day: 'Friday', happy: 80, calm: 140, neutral: 30, sad: 5 },
  { day: 'Saturday', happy: 90, calm: 150, neutral: 20, sad: 8 },
  { day: 'Sunday', happy: 85, calm: 160, neutral: 25, sad: 12 },
];

const chartConfig = {
  happy: {
    label: 'Happy',
    color: 'hsl(var(--chart-2))',
  },
  calm: {
    label: 'Calm',
    color: 'hsl(var(--chart-1))',
  },
  neutral: {
    label: 'Neutral',
    color: 'hsl(var(--chart-4))',
  },
  sad: {
    label: 'Sad',
    color: 'hsl(var(--chart-5))',
  },
} satisfies ChartConfig;

export function MoodTrendChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 5,
          right: 10,
          left: 10,
          bottom: 5,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="calm"
          type="monotone"
          stroke="var(--color-calm)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="happy"
          type="monotone"
          stroke="var(--color-happy)"
          strokeWidth={2}
          dot={false}
        />
         <Line
          dataKey="neutral"
          type="monotone"
          stroke="var(--color-neutral)"
          strokeWidth={2}
          dot={false}
        />
         <Line
          dataKey="sad"
          type="monotone"
          stroke="var(--color-sad)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
