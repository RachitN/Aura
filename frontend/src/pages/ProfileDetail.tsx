import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Ruler } from 'lucide-react';

export default function ProfileDetail() {
  const navigate = useNavigate();

  // In a real app, fetch profile by ID from route params
  // For now, show a beautiful profile layout template
  return (
    <div className="min-h-[100dvh] bg-surface-950">
      {/* Back button */}
      <div className="absolute top-4 left-4 z-20 safe-top">
        <button onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full glass flex items-center justify-center">
          <ArrowLeft size={20} className="text-white" />
        </button>
      </div>

      {/* Hero photo */}
      <div className="aspect-[3/4] max-h-[70vh] bg-white/5 relative">
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-6xl text-white/5 font-display">A</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/20 to-transparent" />
      </div>

      {/* Profile info */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative -mt-20 px-6 pb-32"
      >
        <h1 className="font-display text-4xl font-semibold text-white mb-1">Emma, 29</h1>
        
        <div className="flex items-center gap-4 text-white/50 text-sm mb-6">
          <span className="flex items-center gap-1"><MapPin size={14} /> San Francisco</span>
          <span className="flex items-center gap-1"><Briefcase size={14} /> Product Designer</span>
        </div>

        <div className="space-y-6">
          {/* About */}
          <div className="glass-card">
            <h3 className="text-white/60 text-xs uppercase tracking-wider mb-2">About</h3>
            <p className="text-white/80 leading-relaxed">
              I believe good design makes life better. Looking for someone who values
              deep conversations and quiet mornings.
            </p>
          </div>

          {/* Details */}
          <div className="glass-card">
            <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3">Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <GraduationCap size={16} /> <span>Stanford University</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Ruler size={16} /> <span>168 cm</span>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="glass-card">
            <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {['Photography', 'Hiking', 'Coffee', 'Art Museums'].map((interest) => (
                <span key={interest} className="text-sm bg-primary-600/10 text-primary-300 py-1.5 px-3 rounded-full">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Prompts */}
          <div className="glass-card">
            <h3 className="text-white/60 text-xs uppercase tracking-wider mb-2">
              A perfect Sunday looks like...
            </h3>
            <p className="text-white/80 leading-relaxed">
              Farmers market in the morning, a long walk with coffee, then reading at a café
              while it rains outside.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
