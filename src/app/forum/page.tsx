

import { forumPosts } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageSquare, PlusCircle, ThumbsUp, Heart, Smile } from 'lucide-react';
import Link from 'next/link';

export default function ForumPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-headline text-3xl font-semibold">
            Anonymous Community Forum
          </h1>
          <p className="text-muted-foreground">
            Connect with peers, share experiences, and find support. All posts are anonymous.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create a Post
        </Button>
      </header>

      <div className="space-y-4">
        {forumPosts.map((post) => (
          <Card key={post.id} className="transition-shadow hover:shadow-md">
            <CardContent className="p-4">
               <div className="flex items-start gap-4">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={post.avatarUrl} alt="Anonymous User" data-ai-hint={post.avatarHint}/>
                    <AvatarFallback>
                      A
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                     <div className="flex items-center justify-between text-xs text-muted-foreground">
                         <p className="font-semibold text-foreground">Anonymous</p>
                         <p>{post.timestamp}</p>
                     </div>
                      <Link href="#" className="group">
                        <h2 className="font-headline text-lg font-medium group-hover:text-primary mt-1">
                          {post.title}
                        </h2>
                        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                          {post.content}
                        </p>
                      </Link>
                      <div className="mt-3 flex items-center gap-2">
                        {post.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                            </Badge>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center gap-4 border-t pt-3 text-sm text-muted-foreground">
                          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-xs">
                            <ThumbsUp className="h-4 w-4" />
                            {post.upvotes}
                          </Button>
                          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-xs">
                            <Heart className="h-4 w-4" />
                            {post.hearts}
                          </Button>
                          <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-xs">
                            <Smile className="h-4 w-4" />
                            {post.laughs}
                          </Button>
                           <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-xs">
                            <MessageSquare className="h-4 w-4" />
                            {post.comments}
                          </Button>
                        </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
