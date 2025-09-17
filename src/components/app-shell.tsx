
'use client';
import {
  Bot,
  Calendar,
  Home,
  Library,
  LogIn,
  Users,
  Wind,
  BookOpen,
  ShieldAlert,
  Trophy,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { MainNav } from '@/components/main-nav';
import { type NavItem } from '@/lib/types';
import { UserNav } from './user-nav';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { Button } from './ui/button';

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: Home,
  },
  {
    title: 'AI Chatbot',
    href: '/chatbot',
    icon: Bot,
  },
  {
    title: 'Journal',
    href: '/journal',
    icon: BookOpen,
    protected: true,
  },
  {
    title: 'Resources',
    href: '/resources',
    icon: Library,
  },
  {
    title: 'Appointments',
    href: '/appointments',
    icon: Calendar,
  },
  {
    title: 'Community Forum',
    href: '/forum',
    icon: Users,
  },
  {
    title: 'AR & Breathing',
    href: '/ar-therapy',
    icon: Wind,
  },
  {
    title: 'Gamification',
    href: '/gamification',
    icon: Trophy,
    protected: true
  }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  
  const getPageTitle = () => {
    const item = navItems.find(item => item.href === pathname);
    // Special case for root
    if (pathname === '/') return 'Dashboard';
    return item ? item.title : 'MindCare';
  }

  const visibleNavItems = navItems.filter(item => !item.protected || !!user);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Icons.Logo />
        </SidebarHeader>
        <SidebarContent>
          <MainNav items={visibleNavItems} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="font-headline text-xl font-semibold">{getPageTitle()}</h1>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="destructive" size="sm" asChild>
                <Link href="/crisis-support">
                    <ShieldAlert className="mr-2"/> SOS
                </Link>
            </Button>
            {loading ? null : user ? <UserNav /> : (
              <div className='flex items-center gap-2'>
                  <Button variant="ghost" asChild>
                      <Link href="/login"><LogIn className="mr-2"/> Login</Link>
                  </Button>
                  <Button asChild>
                      <Link href="/register">Register</Link>
                  </Button>
              </div>
            )}
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

    