
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateGuidedSession, GenerateGuidedSessionOutput } from '@/ai/flows/guided-session-flow';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  duration: z.number().min(5).max(10),
  audio: z.boolean().default(true),
  micPermission: z.boolean().default(false), // Let's simplify and not ask for mic by default
});

type SessionSetupProps = {
  onSessionStart: (plan: GenerateGuidedSessionOutput) => void;
  onError: (error: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
};

export function SessionSetup({ onSessionStart, onError, isLoading, setIsLoading }: SessionSetupProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      duration: 5,
      audio: true,
      micPermission: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    onError('');
    try {
      const input = {
        userStatus: {
          duration: values.duration,
        },
        preferences: {
          audio: values.audio,
          micPermission: values.micPermission,
        },
      };
      
      const result = await generateGuidedSession(input);
      onSessionStart(result);

    } catch (e: any) {
      console.error(e);
      onError(e.message || 'An unknown error occurred.');
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Prepare Your Session</CardTitle>
        <CardDescription>Customize the session to fit your needs. Camera is required for the AR experience.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Duration</FormLabel>
                   <Select onValueChange={(val) => field.onChange(parseInt(val))} defaultValue={String(field.value)}>
                    <FormControl>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="7">7 minutes</SelectItem>
                        <SelectItem value="10">10 minutes</SelectItem>
                    </SelectContent>
                   </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="audio"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel>Audio Cues</FormLabel>
                    <FormDescription>
                      Enable soft tones for breathing cadence.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Generating...' : <> <Sparkles className="mr-2"/> Enable Camera & Start Session</>}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
