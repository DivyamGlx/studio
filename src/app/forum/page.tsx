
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
import { MessageSquare, PlusCircle, ThumbsUp } from 'lucide-react';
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

      <div className="space-y-6">
        {forumPosts.map((post) => (
          <Card key={post.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={post.avatarUrl} alt="Anonymous User" data-ai-hint={post.avatarHint}/>
                    <AvatarFallback>
                      A
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Anonymous</p>
                    <p className="text-xs text-muted-foreground">
                      {post.timestamp}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    {post.upvotes}
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    {post.comments}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Link href="#" className="group">
                <h2 className="font-headline text-xl font-medium group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {post.content}
                </p>
              </Link>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

    