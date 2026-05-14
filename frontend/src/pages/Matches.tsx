import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { getPhotoUrl, timeAgo } from '@/lib/utils';

export default function Matches() {
  const { matches, matchesLoading, fetchMatches } = useAppStore();

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  return (
    <div className="px-4 py-6 safe-top max-w-lg mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Heart size={20} className="text-rose-400" />
          <h1 className="font-display text-2xl font-semibold text-white">Connections</h1>
        </div>
        <p className="text-white/40 text-sm">People who feel the same way</p>
      </div>

      {matchesLoading ? (
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[3/4] skeleton rounded-3xl" />
          ))}
        </div>
      ) : matches.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {matches.map((match) => {
            const photo = match.other_profile.photos?.[0];
            return (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[3/4] rounded-3xl overflow-hidden relative bg-white/5 cursor-pointer group"
              >
                {photo ? (
                  <img src={getPhotoUrl(photo)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-3xl text-white/10 font-display">{match.other_profile.first_name?.[0]}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-medium text-sm">{match.other_profile.first_name}</p>
                  <p className="text-white/40 text-xs">{timeAgo(match.created_at)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto mb-6">
            <Heart size={32} className="text-rose-400" />
          </div>
          <h2 className="font-display text-xl font-semibold text-white mb-2">No connections yet</h2>
          <p className="text-white/40 text-sm max-w-xs mx-auto">
            When someone you like feels the same way, they'll appear here.
          </p>
        </motion.div>
      )}
    </div>
  );
}
