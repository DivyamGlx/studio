
'use client';
import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Phone, Send, ShieldAlert, Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { chatbotFirstAidSupport } from '@/ai/flows/chatbot-first-aid-support';
import { analyzeSentimentAndRecommend } from '@/ai/flows/chatbot-sentiment-analysis';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import Link from 'next/link';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  sentiment?: string;
  recommendation?: string;
}

export function ChatLayout() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCrisis, setIsCrisis] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Add initial greeting message from AI
    setMessages([
      {
        id: 'init',
        text: "Hello! I'm your MindCare assistant. How can I support you today? \n\nIf you are in a crisis, please call a helpline immediately.",
        sender: 'ai',
      },
    ]);
  }, []);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        // A bit of a hack to get the viewport
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Run both AI flows in parallel
      const [supportResponse, sentimentAnalysis] = await Promise.all([
        chatbotFirstAidSupport({ query: input }),
        analyzeSentimentAndRecommend({ message: input })
      ]);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: supportResponse.response,
        sender: 'ai',
        sentiment: sentimentAnalysis.sentiment,
        recommendation: sentimentAnalysis.recommendation,
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (supportResponse.isCrisis) {
        setIsCrisis(true);
      }
      
      // Award points
      toast({
        title: 'Points Awarded!',
        description: 'You earned 10 points for chatting.',
      });

    } catch (error) {
      console.error('AI Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now. Please try again in a moment.",
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-background/60 backdrop-blur-sm">
       <AlertDialog open={isCrisis} onOpenChange={setIsCrisis}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <ShieldAlert className="size-6 text-destructive" />
              Crisis Alert Detected
            </AlertDialogTitle>
            <AlertDialogDescription>
              It sounds like you are going through a difficult time. Please reach out for immediate help. You are not alone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex sm:justify-between gap-2">
            <Button variant="outline" onClick={() => setIsCrisis(false)}>
              I'm Okay
            </Button>
            <AlertDialogAction asChild className="bg-destructive hover:bg-destructive/90">
              <Link href="/crisis-support">
                <Phone className="mr-2" /> Get Help Now
              </Link>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex items-start gap-3',
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {msg.sender === 'ai' && (
                <Avatar className="h-9 w-9 border">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-xl px-4 py-3 text-sm shadow-sm',
                  msg.sender === 'user'
                    ? 'rounded-br-none bg-primary text-primary-foreground'
                    : 'rounded-bl-none bg-card'
                )}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.sentiment && msg.recommendation && (
                  <div className="mt-2 border-t border-border/50 pt-2 text-xs text-muted-foreground">
                    <p>
                      <strong>Mood analysis:</strong> {msg.sentiment}
                    </p>
                    <p>
                      <strong>Suggestion:</strong> {msg.recommendation}
                    </p>
                  </div>
                )}
              </div>
              {msg.sender === 'user' && (
                <Avatar className="h-9 w-9 border">
                    <AvatarFallback>
                        <User />
                    </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
               <Avatar className="h-9 w-9 border">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-xl rounded-bl-none bg-card px-4 py-3 text-sm shadow-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground"></div>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:0.2s]"></div>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:0.4s]"></div>
                    </div>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-background/0 p-4">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
