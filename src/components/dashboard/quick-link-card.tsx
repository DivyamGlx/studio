import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

interface QuickLinkCardProps {
  href: string;
  icon: React.ReactNode;
  title: string;
}

export function QuickLinkCard({ href, icon, title }: QuickLinkCardProps) {
  return (
    <Link href={href} className="group">
      <Card className="h-full transition-all group-hover:bg-secondary group-hover:shadow-md">
        <CardContent className="flex flex-col items-center justify-center gap-2 p-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            {icon}
          </div>
          <span className="font-headline text-sm font-medium text-foreground">
            {title}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
