'use client';
import {
  Bot,
  Calendar,
  Camera,
  HeartPulse,
  LayoutDashboard,
  Library,
  LogIn,
  LogOut,
  Settings,
  User,
  Users,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { MainNav } from '@/components/main-nav';
import { type NavItem } from '@/lib/types';
import { UserNav } from './user-nav';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { Button } from './ui/button';

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    protected: true,
  },
  {
    title: 'AI Chatbot',
    href: '/chatbot',
    icon: Bot,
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
    protected: true,
  },
  {
    title: 'AR Therapy',
    href: '/ar-therapy',
    icon: Camera,
  },
];

const adminNavItems: NavItem[] = [
  {
    title: 'Admin Dashboard',
    href: '/admin/dashboard',
    icon: HeartPulse,
    protected: true,
  },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  
  const getPageTitle = () => {
    const allItems = [...mainNavItems, ...adminNavItems, {title: 'Profile', href: '/profile', icon: User}];
    const item = allItems.find(item => pathname.startsWith(item.href) && item.href !== '/');
    if(pathname === '/') return 'Dashboard';
    if(item) return item.title;
    if(pathname === '/login') return 'Login';
    if(pathname === '/register') return 'Register';
    return 'MindCare';
  }

  const visibleNavItems = mainNavItems.filter(item => !item.protected || user);
  const visibleAdminItems = adminNavItems.filter(item => !item.protected || user);


  return (
    <SidebarProvider>
      <Sidebar variant='sidebar' collapsible='icon'>
        <SidebarHeader>
          <Icons.Logo />
        </SidebarHeader>
        <SidebarContent>
          <MainNav items={visibleNavItems} />
          {user && (
            <>
              <SidebarSeparator className="my-4"/>
              <MainNav items={visibleAdminItems} />
            </>
          )}
        </SidebarContent>
        <SidebarFooter>
          {user && <MainNav items={[{ title: 'Settings', href: '/profile', icon: Settings, protected: true }]} />}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold">{getPageTitle()}</h1>
          </div>
          {loading ? null : user ? <UserNav /> : (
            <Button asChild>
                <Link href="/login"><LogIn className="mr-2"/> Login</Link>
            </Button>
          )}
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
