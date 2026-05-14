import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Sparkles, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { path: '/app', icon: Sparkles, label: 'Picks' },
  { path: '/app/matches', icon: Heart, label: 'Matches' },
  { path: '/app/chat', icon: MessageCircle, label: 'Chat' },
  { path: '/app/notifications', icon: Bell, label: 'Alerts' },
  { path: '/app/settings', icon: User, label: 'Profile' },
];

export default function AppLayout() {
  const location = useLocation();
  // Hide tab bar in chat detail
  const hideTabBar = location.pathname.match(/\/app\/chat\/.+/);

  return (
    <div className="flex flex-col h-[100dvh] bg-surface-950">
      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom tab navigation */}
      {!hideTabBar && (
        <nav className="flex-shrink-0 glass border-t border-white/5 safe-bottom">
          <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                end={tab.path === '/app'}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all duration-200 relative',
                    isActive ? 'text-primary-400' : 'text-white/40 hover:text-white/60'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <tab.icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
                    <span className="text-[10px] font-medium">{tab.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="tab-indicator"
                        className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-primary-400"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
