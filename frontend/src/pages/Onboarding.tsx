import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Shield, Sparkles, ArrowRight } from 'lucide-react';

const slides = [
  {
    icon: Sparkles,
    title: 'Thoughtful Matches',
    description: 'Receive a small curated set of profiles chosen with care — not an endless feed.',
    gradient: 'from-primary-500 to-primary-700',
  },
  {
    icon: Heart,
    title: 'Meaningful Connections',
    description: 'Every interaction is intentional. No mindless swiping, no decision fatigue.',
    gradient: 'from-warm-500 to-warm-700',
  },
  {
    icon: Shield,
    title: 'Safe & Respectful',
    description: 'A calm, mature space designed for people who value genuine relationships.',
    gradient: 'from-rose-400 to-rose-500',
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else navigate('/register');
  };

  return (
    <div className="min-h-[100dvh] bg-surface-950 flex flex-col items-center justify-center px-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="text-center max-w-sm"
        >
          <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${slides[current].gradient} flex items-center justify-center mx-auto mb-10 shadow-elevated`}>
            {(() => { const Icon = slides[current].icon; return <Icon className="text-white" size={36} />; })()}
          </div>
          <h2 className="font-display text-3xl font-semibold text-white mb-4">{slides[current].title}</h2>
          <p className="text-white/50 text-base leading-relaxed">{slides[current].description}</p>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex gap-2 mt-12 mb-10">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-primary-500' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>

      <button onClick={next} className="btn-primary flex items-center gap-2">
        {current < slides.length - 1 ? 'Continue' : 'Get Started'}
        <ArrowRight size={18} />
      </button>

      {current < slides.length - 1 && (
        <button onClick={() => navigate('/register')} className="mt-4 text-white/30 text-sm">
          Skip
        </button>
      )}
    </div>
  );
}
