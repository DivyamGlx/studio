
'use client';

import { useState, useEffect } from 'react';
import type { JournalEntry } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, PlusCircle, Sparkles, Trash2, BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { analyzeJournalEntry, AnalyzeJournalEntryOutput } from '@/ai/flows/analyze-journal-entry';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';


const formSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
});

const LOCAL_STORAGE_KEY = 'mindcare-journal-entries';

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedEntries) {
        setEntries(JSON.parse(storedEntries));
      }
    } catch (error) {
      console.error("Could not load journal entries from local storage.", error);
    }
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', content: '' },
  });

  const runAnalysis = async (entryId: string, content: string) => {
    setIsAnalysisLoading(entryId);
    try {
        const analysis = await analyzeJournalEntry({ content });
        const updatedEntries = entries.map(entry => 
            entry.id === entryId ? { ...entry, analysis } : entry
        );
        // This won't work perfectly because state update is async, so we'll update local storage with the new analysis directly
        const storedEntries = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
        const finalEntries = storedEntries.map((e: JournalEntry) => e.id === entryId ? {...e, analysis} : e);

        setEntries(finalEntries);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(finalEntries));

    } catch (error) {
        console.error("Analysis failed", error);
        toast({
            title: "Analysis Failed",
            description: "Could not get an analysis for this entry.",
            variant: "destructive",
        });
    } finally {
        setIsAnalysisLoading(null);
    }
  }

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      title: values.title,
      content: values.content,
      analysis: null,
    };
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedEntries));
    toast({
      title: 'Entry Saved!',
      description: 'Your journal entry has been saved locally.',
    });
    form.reset();
    setIsDialogOpen(false);

    await runAnalysis(newEntry.id, newEntry.content);
  };
  
  const deleteEntry = (id: string) => {
    const updatedEntries = entries.filter(entry => entry.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedEntries));
    toast({
      title: 'Entry Deleted',
      description: 'Your journal entry has been removed.',
      variant: 'destructive',
    })
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-headline text-3xl font-semibold">
            Your Private Journal
          </h1>
          <p className="text-muted-foreground">
            A safe space for your thoughts. Entries are stored only on your device.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2" /> New Entry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Journal Entry</DialogTitle>
              <DialogDescription>
                What's on your mind today? After you save, our AI will offer some gentle feedback.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="A thought, a feeling, a moment..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Let it all out..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="ghost">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save Entry</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </header>

      <div className="space-y-6">
        {entries.length > 0 ? (
          entries.slice().reverse().map((entry) => (
            <Card key={entry.id}>
              <CardHeader className="flex flex-row justify-between items-start">
                <div>
                  <CardTitle className="font-headline text-xl">{entry.title}</CardTitle>
                  <CardDescription>{entry.date}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    {entry.analysis ? (
                       <Dialog>
                        <DialogTrigger asChild>
                           <Button variant="outline" size="sm"><Sparkles className="mr-2" /> View Analysis</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-2"><BrainCircuit /> AI Journal Companion</DialogTitle>
                                <DialogDescription>Here are some gentle reflections on your entry.</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                                {entry.analysis.actions.show_crisis_help && (
                                    <Alert variant="destructive">
                                        <AlertTitle>Immediate Support Recommended</AlertTitle>
                                        <AlertDescription>
                                            It sounds like things are very difficult right now. Please consider reaching out for immediate help.
                                        </AlertDescription>
                                    </Alert>
                                )}
                                <p className="text-sm text-muted-foreground italic">"{entry.analysis.supportive_message}"</p>
                                
                                <div>
                                    <h4 className="font-semibold text-sm mb-2">Suggested Exercises:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {entry.analysis.suggested_exercises.map(ex => <Badge variant="secondary" key={ex}>{ex}</Badge>)}
                                    </div>
                                </div>
                                 <div>
                                    <h4 className="font-semibold text-sm mb-2">Key Themes:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {entry.analysis.key_themes.map(theme => <Badge variant="outline" key={theme}>{theme}</Badge>)}
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button variant="ghost">Close</Button></DialogClose>
                                {entry.analysis.actions.show_counselor_option && (
                                    <Button asChild>
                                        <Link href="/appointments">{entry.analysis.actions.counselor.cta_label}</Link>
                                    </Button>
                                )}
                            </DialogFooter>
                        </DialogContent>
                       </Dialog>
                    ) : (
                        <Button variant="outline" size="sm" onClick={() => runAnalysis(entry.id, entry.content)} disabled={isAnalysisLoading === entry.id}>
                            {isAnalysisLoading === entry.id ? <Loader2 className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                            {isAnalysisLoading === entry.id ? 'Analyzing...' : 'Analyze'}
                        </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => deleteEntry(entry.id)}>
                        <Trash2 className="size-4 text-muted-foreground hover:text-destructive"/>
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {entry.content}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-medium text-muted-foreground">No entries yet.</h3>
            <p className="text-muted-foreground">Click "New Entry" to start your journal.</p>
          </div>
        )}
      </div>
    </div>
  );
}
