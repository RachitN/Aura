import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Heart, MessageCircle, Sparkles, Info } from 'lucide-react';
import { notificationsApi } from '@/lib/services';
import { timeAgo } from '@/lib/utils';
import type { Notification } from '@/types';
import { useState } from 'react';

const iconMap = {
  match: Heart,
  message: MessageCircle,
  like: Heart,
  picks: Sparkles,
  system: Info,
};

const colorMap = {
  match: 'text-rose-400 bg-rose-500/10',
  message: 'text-primary-400 bg-primary-500/10',
  like: 'text-warm-400 bg-warm-500/10',
  picks: 'text-primary-400 bg-primary-500/10',
  system: 'text-white/40 bg-white/5',
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationsApi.getAll().then(({ data }) => {
      setNotifications(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="px-4 py-6 safe-top max-w-lg mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Bell size={20} className="text-primary-400" />
          <h1 className="font-display text-2xl font-semibold text-white">Notifications</h1>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-3 items-center">
              <div className="w-10 h-10 skeleton rounded-full" />
              <div className="flex-1">
                <div className="h-4 w-32 skeleton mb-1" />
                <div className="h-3 w-48 skeleton" />
              </div>
            </div>
          ))}
        </div>
      ) : notifications.length > 0 ? (
        <div className="space-y-2">
          {notifications.map((n) => {
            const Icon = iconMap[n.type] || Info;
            const color = colorMap[n.type] || colorMap.system;
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex gap-3 items-start p-3 rounded-2xl transition-all ${
                  n.is_read ? 'opacity-60' : 'bg-white/[0.02]'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">{n.title}</p>
                  {n.body && <p className="text-white/40 text-sm mt-0.5">{n.body}</p>}
                  <p className="text-white/20 text-xs mt-1">{timeAgo(n.created_at)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
            <Bell size={32} className="text-white/20" />
          </div>
          <h2 className="font-display text-xl font-semibold text-white mb-2">All quiet</h2>
          <p className="text-white/40 text-sm">You're all caught up. We'll let you know when something happens.</p>
        </motion.div>
      )}
    </div>
  );
}
