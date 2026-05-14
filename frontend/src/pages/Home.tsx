import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Heart, X, Clock } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { matchesApi } from '@/lib/services';
import { getPhotoUrl } from '@/lib/utils';
import type { Profile } from '@/types';

function PickCard({ profile, onLike, onPass }: { profile: Profile; onLike: () => void; onPass: () => void }) {
  const navigate = useNavigate();
  const primaryPhoto = profile.photos?.find((p) => p.is_primary) || profile.photos?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass-card overflow-hidden cursor-pointer group"
    >
      {/* Photo */}
      <div
        className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-white/5 relative"
        onClick={() => navigate(`/app/profile/${profile.first_name}`)}
      >
        {primaryPhoto ? (
          <img src={getPhotoUrl(primaryPhoto)} alt={profile.first_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl text-white/10 font-display">{profile.first_name?.[0]}</span>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-semibold text-xl">{profile.first_name}, {profile.age}</h3>
          <p className="text-white/60 text-sm">{profile.profession}</p>
        </div>
      </div>

      {/* Info */}
      {profile.about && (
        <p className="text-white/50 text-sm mb-4 line-clamp-2">{profile.about}</p>
      )}

      {/* Interests */}
      {profile.interests?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.interests.slice(0, 4).map((interest) => (
            <span key={interest} className="text-xs bg-white/5 text-white/50 py-1 px-2.5 rounded-full">
              {interest}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={onPass}
          className="flex-1 py-3 rounded-2xl bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-[0.97]">
          <X size={18} /> Pass
        </button>
        <button onClick={onLike}
          className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-warm-500 text-white font-medium hover:shadow-elevated transition-all flex items-center justify-center gap-2 active:scale-[0.97]">
          <Heart size={18} /> Like
        </button>
      </div>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-card">
      <div className="aspect-[3/4] rounded-2xl skeleton mb-4" />
      <div className="h-4 w-32 skeleton mb-2" />
      <div className="h-3 w-48 skeleton mb-4" />
      <div className="flex gap-3">
        <div className="flex-1 h-12 skeleton" />
        <div className="flex-1 h-12 skeleton" />
      </div>
    </div>
  );
}

export default function Home() {
  const { picks, picksLoading, fetchPicks, picksExpiresAt, setNewMatch } = useAppStore();

  useEffect(() => {
    fetchPicks();
  }, [fetchPicks]);

  const handleLike = async (profile: Profile) => {
    try {
      // Note: in a real app, you'd use the user ID from a proper field
      const { data } = await matchesApi.like(profile.first_name);
      if (data.matched) {
        setNewMatch(profile);
      }
      fetchPicks(); // Refresh
    } catch { /* handled */ }
  };

  const handlePass = async (profile: Profile) => {
    try {
      await matchesApi.pass(profile.first_name);
      fetchPicks();
    } catch { /* handled */ }
  };

  return (
    <div className="px-4 py-6 safe-top max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={20} className="text-primary-400" />
            <h1 className="font-display text-2xl font-semibold text-white">Your Picks</h1>
          </div>
          <p className="text-white/40 text-sm">Thoughtfully chosen for you</p>
        </div>
        {picksExpiresAt && (
          <div className="flex items-center gap-1.5 text-white/30 text-xs bg-white/5 py-1.5 px-3 rounded-full">
            <Clock size={12} />
            <span>Refreshes soon</span>
          </div>
        )}
      </div>

      {/* Picks list */}
      {picksLoading ? (
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : picks.length > 0 ? (
        <div className="space-y-4">
          {picks.map((profile, i) => (
            <PickCard
              key={i}
              profile={profile}
              onLike={() => handleLike(profile)}
              onPass={() => handlePass(profile)}
            />
          ))}
        </div>
      ) : (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 rounded-full bg-primary-600/10 flex items-center justify-center mx-auto mb-6">
            <Sparkles size={32} className="text-primary-400" />
          </div>
          <h2 className="font-display text-xl font-semibold text-white mb-2">All caught up</h2>
          <p className="text-white/40 text-sm max-w-xs mx-auto leading-relaxed">
            You've seen all your picks for now. New introductions will arrive soon — great things take time.
          </p>
        </motion.div>
      )}
    </div>
  );
}
