import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, Check, Star } from 'lucide-react';
import Link from 'next/link';

const features = [
  '24/7 AI-powered chatbot',
  'Personalized wellness plans',
  'Guided meditation library',
  'Anonymous peer support',
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Your Mental Wellness Companion
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    MindCare offers a safe and supportive space to improve your
                    mental well-being. Anonymous, accessible, and always available.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/register">
                      Get Started <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/chatbot">Try the AI Chatbot</Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://picsum.photos/seed/hero/600/400"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="calm abstract"
              />
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  A Holistic Approach to Mental Health
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We provide a comprehensive suite of tools designed to support you on your journey to wellness.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
              <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">Personalized AI Support</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI chatbot offers guidance, coping strategies, and a listening ear whenever you need it.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">Resource Library</h3>
                <p className="text-sm text-muted-foreground">
                  Access a curated collection of articles, videos, and exercises on various mental health topics.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">Anonymous Community</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with peers in our safe and anonymous forum to share experiences and find support.
                </p>
              </div>
               <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">Professional Booking</h3>
                <p className="text-sm text-muted-foreground">
                  Schedule confidential sessions with certified counselors anonymously.
                </p>
              </div>
               <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">Gamified Journey</h3>
                <p className="text-sm text-muted-foreground">
                  Earn points and badges for engaging in self-care activities, making wellness a rewarding habit.
                </p>
              </div>
               <div className="grid gap-1">
                <h3 className="font-headline text-lg font-bold">AR & Breathing</h3>
                <p className="text-sm text-muted-foreground">
                  Use our immersive augmented reality and guided breathing exercises to find calm.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Start Your Journey?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Create a free, anonymous account to access all of our features and begin your path to mental wellness.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
               <Button asChild size="lg" className="w-full">
                <Link href="/register">
                  Sign Up for Free
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground">
                Join thousands of others on the path to a healthier mind.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 MindCare. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
