import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { authApi } from '@/lib/services';

export default function VerifyEmail() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string })?.email || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.verifyEmail({ email, code });
      navigate('/login', { state: { verified: true } });
    } catch {
      setError('Invalid or expired code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[100dvh] bg-surface-950 flex flex-col items-center justify-center px-6"
    >
      <div className="max-w-sm w-full text-center">
        <div className="w-16 h-16 rounded-full bg-primary-600/20 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl">✉️</span>
        </div>
        <h1 className="font-display text-2xl font-semibold text-white mb-2">Check your email</h1>
        <p className="text-white/40 text-sm mb-8">
          We sent a 6-digit code to <span className="text-white/60">{email}</span>
        </p>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-3 mb-4 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="input-field text-center text-2xl tracking-[0.5em] mb-4"
            placeholder="000000"
            maxLength={6}
            required
          />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
