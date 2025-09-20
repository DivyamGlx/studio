'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { analyzeGardenInteraction } from '@/ai/flows/analyze-garden-interaction';
import { useToast } from '@/hooks/use-toast';
import { Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Stone {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
}

const stoneColors = [
    'hsl(210 30% 70%)',
    'hsl(30 20% 65%)',
    'hsl(190 25% 68%)',
    'hsl(0 0% 55%)',
    'hsl(20 15% 60%)',
];

function Butterfly() {
    const animationDuration = Math.random() * 10 + 10; // 10-20 seconds
    const animationDelay = Math.random() * 5;
    const size = Math.random() * 20 + 10; // 10-30px
    const startY = Math.random() * 80 + 10;
    const startX = Math.random() > 0.5 ? -5 : 105;
    const endX = startX > 100 ? -5 : 105;

    return (
        <div 
            className="absolute butterfly"
            style={{
                top: `${startY}%`,
                left: `${startX}%`,
                width: `${size}px`,
                height: `${size}px`,
                animation: `fly ${animationDuration}s linear ${animationDelay}s infinite`,
                '--end-x': `${endX}%`,
            } as React.CSSProperties}
        >
            <div className="wing wing-left"></div>
            <div className="wing wing-right"></div>
        </div>
    )
}

export default function ZenGardenPage() {
  const [stones, setStones] = useState<Stone[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const gardenRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleGardenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gardenRef.current) {
      const rect = gardenRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newStone: Stone = {
        id: Date.now(),
        x: (x / rect.width) * 100,
        y: (y / rect.height) * 100,
        size: Math.random() * 30 + 15,
        rotation: Math.random() * 360,
        color: stoneColors[Math.floor(Math.random() * stoneColors.length)],
      };

      setStones([...stones, newStone]);
    }
  };

  const handleAnalyze = async () => {
    if (stones.length < 3) {
      toast({
        variant: 'destructive',
        title: 'Not enough stones',
        description: 'Please place at least 3 stones to get an analysis.',
      });
      return;
    }
    setIsLoading(true);
    setAnalysis(null);
    try {
      const stoneData = stones.map(s => ({ x: s.x, y: s.y, size: s.size }));
      const result = await analyzeGardenInteraction({ interactions: stoneData });
      setAnalysis(result.analysis);
      toast({
        title: 'Analysis Complete',
        description: 'Your Zen Garden has been analyzed.',
      });
    } catch (error) {
      console.error('Error analyzing garden:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not get an analysis. Please try again.',
      });
    }
    setIsLoading(false);
  };
  
  const handleReset = () => {
    setStones([]);
    setAnalysis(null);
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
       <style jsx>{`
        .zen-garden {
            background: linear-gradient(to bottom, #a8e063, #56ab2f);
            overflow: hidden;
            position: relative;
        }
        .tree {
            position: absolute;
            bottom: 0;
            width: 100px;
            height: 150px;
        }
        .tree.tree-1 {
            left: 5%;
            width: 120px;
            height: 180px;
            background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"><rect x="45" y="100" width="10" height="50" fill="%238B4513"/><path d="M50 0 L100 100 L0 100 Z" fill="%23228B22"/><path d="M50 20 L80 100 L20 100 Z" fill="%2332CD32"/></svg>') no-repeat center center / contain;
        }
        .tree.tree-2 {
            right: 10%;
            width: 80px;
            height: 130px;
             background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"><rect x="45" y="100" width="10" height="50" fill="%238B4513"/><path d="M50 0 L100 100 L0 100 Z" fill="%232E8B57"/><path d="M50 20 L80 100 L20 100 Z" fill="%233CB371"/></svg>') no-repeat center center / contain;
        }

        .stone {
          position: absolute;
          border-radius: 50%;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2), inset 0 2px 3px rgba(255,255,255,0.2), inset 0 -2px 3px rgba(0,0,0,0.3);
          transition: transform 0.2s ease-out;
        }
        .stone:hover {
            transform: scale(1.05);
        }

        .butterfly {
            position: absolute;
            transform-style: preserve-3d;
        }
        .wing {
            position: absolute;
            width: 50%;
            height: 100%;
            background-color: #ffcc00;
            border-radius: 50% 0;
            animation: flap 0.5s infinite alternate ease-in-out;
        }
        .wing-left {
            left: 0;
            transform-origin: 100% 50%;
        }
        .wing-right {
            right: 0;
            transform-origin: 0% 50%;
        }
        @keyframes flap {
            from { transform: rotateY(0deg); }
            to { transform: rotateY(60deg); }
        }
        @keyframes fly {
            from { transform: translateX(0) translateY(0) rotateZ(0deg); }
            50% { transform: translateX(calc(var(--end-x) / 2)) translateY(-40px) rotateZ(10deg); }
            to { transform: translateX(var(--end-x)) translateY(0) rotateZ(0deg); }
        }
      `}</style>
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-semibold">
          Interactive Zen Garden
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          Create a tranquil space by placing stones. When you're ready, our AI will analyze your creation to offer a moment of reflection.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardContent className="p-0">
               <div
                ref={gardenRef}
                className="relative w-full aspect-[4/3] rounded-t-lg cursor-pointer overflow-hidden zen-garden"
                onClick={handleGardenClick}
              >
                <div className="tree tree-1"></div>
                <div className="tree tree-2"></div>
                <Butterfly />
                <Butterfly />
                <Butterfly />
                
                {stones.map(stone => (
                  <div
                    key={stone.id}
                    className="stone"
                    style={{
                      left: `${stone.x}%`,
                      top: `${stone.y}%`,
                      width: `${stone.size}px`,
                      height: `${stone.size * (Math.random() * 0.4 + 0.8)}px`, // oval shape
                      transform: `translate(-50%, -50%) rotate(${stone.rotation}deg)`,
                      backgroundColor: stone.color,
                      zIndex: Math.round(stone.y) // basic z-indexing
                    }}
                  />
                ))}
              </div>
            </CardContent>
            <CardFooter className="p-4 flex items-center justify-between bg-muted/50 rounded-b-lg">
                <Button onClick={handleReset} variant="ghost">
                    <RefreshCw className="mr-2"/>
                    Reset Garden
                </Button>
                <p className="text-sm text-muted-foreground">{stones.length} {stones.length === 1 ? 'stone' : 'stones'} placed</p>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Mood Analysis</CardTitle>
              <CardDescription>Based on the arrangement of your garden.</CardDescription>
            </CardHeader>
            <CardContent className="min-h-[150px] flex items-center justify-center">
              {isLoading ? (
                <Loader2 className="animate-spin text-primary" size={32} />
              ) : analysis ? (
                 <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">The AI perceives:</p>
                    <p className="text-2xl font-medium font-headline text-primary">{analysis}</p>
                 </div>
              ) : (
                <p className="text-center text-muted-foreground">Place at least 3 stones and click "Analyze" to reveal your garden's mood.</p>
              )}
            </CardContent>
            <CardFooter>
              <Button onClick={handleAnalyze} className="w-full" disabled={isLoading || stones.length < 3}>
                {isLoading ? 'Analyzing...' : <><Sparkles className="mr-2"/>Analyze My Garden</>}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
