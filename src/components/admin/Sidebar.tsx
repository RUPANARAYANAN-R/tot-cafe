'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  UtensilsCrossed,
  LogOut,
  X,
  ExternalLink,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Live Orders', href: '/admin', icon: <LayoutDashboard size={20} /> },
  { label: 'Analytics', href: '/admin/analytics', icon: <BarChart3 size={20} /> },
  { label: 'Menu Management', href: '/admin/menu', icon: <UtensilsCrossed size={20} /> },
];

const bottomNavItems: NavItem[] = [
  { label: 'View Cafe', href: '/order?t=1', icon: <ExternalLink size={20} />, external: true },
  { label: 'Settings', href: '/admin/settings', icon: <Settings size={20} /> },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem('tot_admin_auth');
    window.location.href = '/admin/login';
  };

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={cn(
          'fixed top-0 left-0 z-50 flex h-full w-72 shrink-0 flex-col bg-[#1E1E1E] border-r border-white/5',
          'transition-transform duration-300 ease-in-out',
          'lg:translate-x-0 lg:static lg:z-auto',
          !isOpen && '-translate-x-full'
        )}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-white/5">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0">
              <Image
                src="/images/logo.jpeg"
                alt="TOT Cafe"
                width={40}
                height={40}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">{APP_NAME}</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-medium">
                Admin Panel
              </p>
            </div>
          </Link>
          {/* Close button — mobile only */}
          <button
            onClick={onToggle}
            className="lg:hidden p-1.5 rounded-lg text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-7 space-y-2 overflow-y-auto">
          <p className="px-3 mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#BDBDBD]/50">
            Navigation
          </p>
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  // Close sidebar on mobile after navigation
                  if (window.innerWidth < 1024) onToggle();
                }}
                className={cn(
                  'group relative flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                  active
                    ? 'text-[#D4A373] bg-[#D4A373]/10'
                    : 'text-[#BDBDBD] hover:text-white hover:bg-white/5'
                )}
              >
                {/* Active indicator bar */}
                {active && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-[#D4A373]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={cn(active ? 'text-[#D4A373]' : 'text-[#BDBDBD] group-hover:text-white')}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Quick Links */}
          <div className="mt-10 space-y-2">
            <p className="px-3 mb-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#BDBDBD]/50">
              Quick Links
            </p>
            {bottomNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => {
                  if (window.innerWidth < 1024) onToggle();
                }}
                className="group flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                <span className="text-[#BDBDBD] group-hover:text-white">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.external && (
                  <ExternalLink size={12} className="ml-auto text-[#BDBDBD]/30" />
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* Bottom Logout */}
        <div className="px-4 py-5 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-sm font-medium text-[#BDBDBD] hover:text-[#E63946] hover:bg-[#E63946]/10 transition-all duration-200"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}
