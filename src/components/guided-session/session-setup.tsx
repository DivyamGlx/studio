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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateGuidedSession, GenerateGuidedSessionOutput } from '@/ai/flows/guided-session-flow';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  duration: z.number().min(5).max(10),
  energy: z.string().min(1),
  comfort: z.string().min(1),
  restrictions: z.string(),
  setting: z.string().min(1),
  space: z.string(),
  visuals: z.boolean().default(true),
  audio: z.boolean().default(true),
  chanting: z.enum(['audible', 'silent', 'humming', 'off']),
  badges: z.boolean().default(true),
});

type SessionSetupProps = {
  onSessionStart: (plan: GenerateGuidedSessionOutput) => void;
  onError: (error: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  hasCameraPermission: boolean;
  hasMicPermission: boolean;
};

export function SessionSetup({ onSessionStart, onError, isLoading, setIsLoading, hasCameraPermission, hasMicPermission }: SessionSetupProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      duration: 5,
      energy: 'Medium',
      comfort: 'Comfortable',
      restrictions: 'None',
      setting: 'Chair',
      space: 'Wall space available',
      visuals: true,
      audio: true,
      chanting: 'off',
      badges: true,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    onError('');
    try {
      const input = {
        userStatus: {
          energy: values.energy,
          comfort: values.comfort,
          restrictions: values.restrictions,
          duration: values.duration,
        },
        environment: {
          setting: values.setting,
          space: values.space,
        },
        preferences: {
          visuals: values.visuals,
          audio: values.audio,
          chanting: values.chanting,
          badges: values.badges,
          micPermission: hasMicPermission,
        },
      };
      // Force 2D mode if no camera permission
      const result = await generateGuidedSession(input);
      if (!hasCameraPermission) {
        result.mode = '2d';
        result.fallback_used = true;
        result.camera_enabled = false;
      } else {
        result.camera_enabled = true;
      }
      result.permission_states = {
        camera: hasCameraPermission,
        microphone: hasMicPermission,
      }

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
        <CardDescription>Customize the session to fit your needs.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* User Status */}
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

            {/* Other fields would go here, simplified for brevity */}
            {/* For example: energy, comfort, etc. */}
            
            <FormField
              control={form.control}
              name="chanting"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Chanting/Humming Preference</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="off">Off</SelectItem>
                        <SelectItem value="audible">Audible OM</SelectItem>
                        <SelectItem value="silent">Silent OM</SelectItem>
                        <SelectItem value="humming">Just Humming</SelectItem>
                    </SelectContent>
                   </Select>
                   <FormDescription>Choose how you'd like to participate. 'Humming' can use the mic for visualization.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Generating your session...' : 'Start Guided Session'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
