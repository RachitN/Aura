import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Camera } from 'lucide-react';
import { usersApi } from '@/lib/services';

const steps = ['basics', 'about', 'interests', 'photos'] as const;

const interestOptions = [
  'Photography', 'Travel', 'Cooking', 'Reading', 'Music', 'Yoga',
  'Hiking', 'Art', 'Film', 'Writing', 'Coffee', 'Wine',
  'Dancing', 'Meditation', 'Gardening', 'Technology', 'Fashion', 'Nature',
  'Fitness', 'Philosophy', 'Architecture', 'Poetry', 'Gaming', 'Volunteering',
];

export default function ProfileSetup() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    gender: '', date_of_birth: '', location_city: '',
    profession: '', education: '', about: '',
    interests: [] as string[], height_cm: '',
  });
  const navigate = useNavigate();

  const update = (field: string, value: string | string[]) =>
    setForm((f) => ({ ...f, [field]: value }));

  const toggleInterest = (interest: string) => {
    const current = form.interests;
    update('interests', current.includes(interest)
      ? current.filter((i) => i !== interest)
      : [...current, interest].slice(0, 8));
  };

  const handleFinish = async () => {
    await usersApi.updateProfile({
      ...form,
      height_cm: form.height_cm ? parseInt(form.height_cm) : null,
      is_profile_complete: true,
    });
    navigate('/app');
  };

  return (
    <div className="min-h-[100dvh] bg-surface-950 flex flex-col px-6 py-8">
      {/* Progress */}
      <div className="flex gap-1.5 mb-8">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full flex-1 transition-all duration-300 ${
              i <= step ? 'bg-primary-500' : 'bg-white/10'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="flex-1"
        >
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-white">The basics</h2>
              <p className="text-white/40 text-sm">Tell us a little about yourself</p>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">Gender</label>
                <div className="flex gap-2">
                  {['Male', 'Female', 'Non-binary', 'Other'].map((g) => (
                    <button
                      key={g}
                      onClick={() => update('gender', g.toLowerCase().replace('-', '_'))}
                      className={`flex-1 py-2.5 rounded-xl text-sm transition-all ${
                        form.gender === g.toLowerCase().replace('-', '_')
                          ? 'bg-primary-600 text-white' : 'bg-white/5 text-white/50 border border-white/10'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">Date of Birth</label>
                <input type="date" value={form.date_of_birth} onChange={(e) => update('date_of_birth', e.target.value)}
                  className="input-field" />
              </div>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">City</label>
                <input type="text" value={form.location_city} onChange={(e) => update('location_city', e.target.value)}
                  className="input-field" placeholder="San Francisco" />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-white">About you</h2>
              <p className="text-white/40 text-sm">What makes you, you?</p>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">Profession</label>
                <input type="text" value={form.profession} onChange={(e) => update('profession', e.target.value)}
                  className="input-field" placeholder="Product Designer" />
              </div>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">Education</label>
                <input type="text" value={form.education} onChange={(e) => update('education', e.target.value)}
                  className="input-field" placeholder="Stanford University" />
              </div>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">About</label>
                <textarea value={form.about} onChange={(e) => update('about', e.target.value)}
                  className="input-field min-h-[120px] resize-none" placeholder="Share what matters to you..."
                  maxLength={500} />
                <p className="text-white/20 text-xs mt-1 text-right">{form.about.length}/500</p>
              </div>
              <div>
                <label className="text-white/60 text-sm mb-1.5 block">Height (cm)</label>
                <input type="number" value={form.height_cm} onChange={(e) => update('height_cm', e.target.value)}
                  className="input-field" placeholder="170" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-white">Your interests</h2>
              <p className="text-white/40 text-sm">Choose up to 8 things you love</p>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest.toLowerCase())}
                    className={`py-2 px-4 rounded-full text-sm transition-all ${
                      form.interests.includes(interest.toLowerCase())
                        ? 'bg-primary-600 text-white' : 'bg-white/5 text-white/50 border border-white/10'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
              <p className="text-white/20 text-xs">{form.interests.length}/8 selected</p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-white">Add photos</h2>
              <p className="text-white/40 text-sm">Show your authentic self</p>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] rounded-2xl bg-white/5 border border-white/10 border-dashed flex items-center justify-center cursor-pointer hover:bg-white/10 transition-all"
                  >
                    <Camera size={24} className="text-white/20" />
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs text-center">Photo upload available after setup. You can add photos from settings.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-3 mt-8">
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="btn-secondary flex items-center gap-2">
            <ArrowLeft size={18} /> Back
          </button>
        )}
        <button
          onClick={() => step < steps.length - 1 ? setStep(step + 1) : handleFinish()}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          {step < steps.length - 1 ? 'Continue' : 'Complete Profile'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
