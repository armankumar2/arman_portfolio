'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LayoutDashboard, Briefcase, Award, MessageSquare, Settings, LogOut, User } from 'lucide-react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { SessionProvider } from 'next-auth/react';

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center premium-gradient-bg text-white">Loading...</div>;
  }

  if (!session) return null;

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} />, href: '/admin/dashboard' },
    { name: 'Projects', icon: <Briefcase size={20} />, href: '/admin/dashboard/projects' },
    { name: 'Skills', icon: <Award size={20} />, href: '/admin/dashboard/skills' },
    { name: 'Messages', icon: <MessageSquare size={20} />, href: '/admin/dashboard/messages' },
    { name: 'Profile', icon: <User size={20} />, href: '/admin/dashboard/profile' },
  ];

  return (
    <div className="min-h-screen bg-navy-black flex">
      {/* Sidebar */}
      <aside className="w-64 glass-navbar border-r border-white/5 p-6 flex flex-col">
        <Link href="/" className="text-xl font-black text-white mb-12 px-4">
          ARMAN<span className="text-neon-blue">.K</span>
        </Link>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {item.icon}
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          ))}
        </nav>

        <button 
          onClick={() => signOut()}
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-all mt-auto"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, Arman</h1>
            <p className="text-slate-500 text-sm">Here's what's happening with your portfolio.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue"></div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <DashboardContent>{children}</DashboardContent>
    </SessionProvider>
  );
}
