import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="min-h-[100dvh] bg-surface-950 flex flex-col items-center justify-center px-8 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Gradient orb */}
      <motion.div
        className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/30 to-warm-400/30 blur-3xl absolute"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-warm-400 flex items-center justify-center mx-auto mb-8 shadow-elevated">
          <Sparkles className="text-white" size={32} />
        </div>

        <h1 className="font-display text-5xl font-semibold text-white mb-3">Aura</h1>
        <p className="text-white/50 text-lg font-light max-w-xs mx-auto leading-relaxed">
          You don't need hundreds of options to find one meaningful connection.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-16 w-full max-w-xs space-y-3 relative z-10"
      >
        <button onClick={() => navigate('/register')} className="btn-primary w-full">
          Get Started
        </button>
        <button onClick={() => navigate('/login')} className="btn-secondary w-full">
          I already have an account
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-white/20 text-xs"
      >
        Intentional dating for thoughtful people
      </motion.p>
    </motion.div>
  );
}
