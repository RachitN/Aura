import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, ChevronRight, LogOut, Crown, Shield, HelpCircle, Moon } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

export default function Settings() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', action: () => navigate('/app/setup') },
        { icon: Crown, label: 'Subscription', action: () => navigate('/app/subscription') },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Moon, label: 'Appearance', action: () => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: Shield, label: 'Privacy & Safety', action: () => {} },
        { icon: HelpCircle, label: 'Help Center', action: () => {} },
      ],
    },
  ];

  return (
    <div className="px-4 py-6 safe-top max-w-lg mx-auto">
      {/* Profile summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card flex items-center gap-4 mb-6"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-warm-400 flex items-center justify-center">
          <span className="text-white text-xl font-display font-semibold">
            {user?.profile?.first_name?.[0] || '?'}
          </span>
        </div>
        <div>
          <h2 className="text-white font-semibold">{user?.profile?.first_name || 'Your Profile'}</h2>
          <p className="text-white/40 text-sm">{user?.email}</p>
        </div>
      </motion.div>

      {/* Settings sections */}
      {sections.map((section) => (
        <div key={section.title} className="mb-6">
          <h3 className="text-white/30 text-xs uppercase tracking-wider mb-2 px-1">{section.title}</h3>
          <div className="glass rounded-2xl overflow-hidden divide-y divide-white/5">
            {section.items.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-all text-left"
              >
                <item.icon size={20} className="text-white/40" />
                <span className="flex-1 text-white text-sm">{item.label}</span>
                <ChevronRight size={16} className="text-white/20" />
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 p-4 rounded-2xl glass hover:bg-white/5 transition-all text-rose-400"
      >
        <LogOut size={20} />
        <span className="text-sm font-medium">Sign Out</span>
      </button>

      <p className="text-center text-white/10 text-xs mt-8">Aura v1.0.0</p>
    </div>
  );
}
