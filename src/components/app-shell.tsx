'use client';
import {
  Bot,
  Calendar,
  Camera,
  HeartPulse,
  LayoutDashboard,
  Library,
  Settings,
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

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'AI Chatbot',
    href: '/chatbot',
    icon: Bot,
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
  },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const getPageTitle = () => {
    const allItems = [...mainNavItems, ...adminNavItems];
    const item = allItems.find(item => item.href === pathname);
    return item ? item.title : 'Dashboard';
  }

  return (
    <SidebarProvider>
      <Sidebar variant='sidebar' collapsible='icon'>
        <SidebarHeader>
          <Icons.Logo />
        </SidebarHeader>
        <SidebarContent>
          <MainNav items={mainNavItems} />
          <SidebarSeparator className="my-4"/>
          <MainNav items={adminNavItems} />
        </SidebarContent>
        <SidebarFooter>
          <MainNav items={[{ title: 'Settings', href: '#', icon: Settings }]} />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold">{getPageTitle()}</h1>
          </div>
          <UserNav />
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
