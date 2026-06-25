'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import TopBar from '@/components/admin/TopBar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // MVP auth guard — check localStorage flag
  // TODO: Replace with proper Supabase auth / middleware guard
  useEffect(() => {
    if (pathname === '/admin/login') return;
    const isAuth = localStorage.getItem('tot_admin_auth');
    if (!isAuth) {
      router.replace('/admin/login');
    }
  }, [pathname, router]);

  // Don't render shell for login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main area */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <TopBar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-8 lg:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
