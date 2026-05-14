import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-surface-950 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-warm-400 mx-auto mb-4 animate-pulse-soft" />
        <p className="text-white/40 text-sm font-light tracking-widest uppercase">Aura</p>
      </motion.div>
    </div>
  );
}
