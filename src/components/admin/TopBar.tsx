'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Menu } from 'lucide-react';

interface TopBarProps {
  onMenuToggle: () => void;
}

const pageTitles: Record<string, string> = {
  '/admin': 'Live Orders',
  '/admin/analytics': 'Analytics',
  '/admin/menu': 'Menu Management',
};

export default function TopBar({ onMenuToggle }: TopBarProps) {
  const pathname = usePathname();
  const [currentTime, setCurrentTime] = useState('');
  const [hasNewOrders, setHasNewOrders] = useState(true);
  const [showNotif, setShowNotif] = useState(false);

  const title = pageTitles[pathname] ?? 'Admin';

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        }) +
          '  •  ' +
          now.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          })
      );
    };
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 sm:px-8 lg:px-10 h-[72px] bg-[#1E1E1E] border-b border-white/5">
      {/* Left: hamburger + title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-colors"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-xl font-semibold text-white leading-tight">{title}</h2>
          <p className="text-[13px] text-[#BDBDBD] hidden sm:block mt-0.5">{currentTime}</p>
        </div>
      </div>

      {/* Right: notification bell */}
      <div className="relative">
        <button
          onClick={() => {
            setShowNotif(!showNotif);
            setHasNewOrders(false);
          }}
          className="relative p-2 rounded-lg text-[#BDBDBD] hover:text-white hover:bg-white/5 transition-colors"
        >
          <Bell size={20} />
          {hasNewOrders && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1.5 right-1.5 flex items-center justify-center"
            >
              <span className="absolute inline-flex h-3 w-3 rounded-full bg-[#E63946] opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E63946]" />
            </motion.span>
          )}
        </button>

        {/* Notification dropdown */}
        <AnimatePresence>
          {showNotif && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-72 rounded-xl bg-[#2A2A2A] border border-white/10 shadow-2xl p-4"
            >
              <p className="text-sm font-semibold text-white mb-2">Notifications</p>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-2 rounded-lg bg-white/5">
                  <span className="mt-0.5 h-2 w-2 rounded-full bg-[#4CAF50] shrink-0" />
                  <div>
                    <p className="text-xs text-white">New order from Table 3</p>
                    <p className="text-[10px] text-[#BDBDBD]">Just now</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-2 rounded-lg bg-white/5">
                  <span className="mt-0.5 h-2 w-2 rounded-full bg-[#D4A373] shrink-0" />
                  <div>
                    <p className="text-xs text-white">Order #TOT-AB12CD is ready</p>
                    <p className="text-[10px] text-[#BDBDBD]">2 min ago</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
