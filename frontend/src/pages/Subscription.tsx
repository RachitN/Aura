import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Crown, Check } from 'lucide-react';
import { subscriptionsApi } from '@/lib/services';
import type { Plan } from '@/types';

export default function Subscription() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    subscriptionsApi.getPlans().then(({ data }) => {
      setPlans(data);
      if (data.length > 1) setSelected(data[1].id);
    });
  }, []);

  return (
    <div className="min-h-[100dvh] bg-surface-950 px-4 py-8 safe-top">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center mx-auto mb-4">
            <Crown size={28} className="text-white" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-white mb-2">Upgrade your experience</h1>
          <p className="text-white/40 text-sm">Get more from every connection</p>
        </div>

        <div className="space-y-3 mb-8">
          {plans.map((plan) => (
            <motion.button
              key={plan.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setSelected(plan.id)}
              className={`w-full glass-card text-left transition-all ${
                selected === plan.id ? 'border-primary-500/50 ring-1 ring-primary-500/20' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-semibold">{plan.name}</h3>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  selected === plan.id ? 'border-primary-500 bg-primary-500' : 'border-white/20'
                }`}>
                  {selected === plan.id && <Check size={12} className="text-white" />}
                </div>
              </div>
              <p className="text-white/40 text-sm mb-3">{plan.description}</p>
              <p className="text-white font-semibold text-lg">
                ${plan.price_monthly}<span className="text-white/30 text-sm font-normal">/month</span>
              </p>
              <div className="mt-3 space-y-1.5">
                {plan.features.map((feature: string) => (
                  <div key={feature} className="flex items-center gap-2 text-white/50 text-sm">
                    <Check size={14} className="text-primary-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.button>
          ))}
        </div>

        <button className="btn-primary w-full text-center">
          Continue
        </button>
        <p className="text-center text-white/20 text-xs mt-4">
          Payment integration coming soon
        </p>
      </div>
    </div>
  );
}
