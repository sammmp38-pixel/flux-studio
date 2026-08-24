import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sparkles, CheckCircle, ArrowRight, UserCheck, Briefcase, Globe, Wrench } from 'lucide-react';
import type { WorkType, AvailabilityOption, UserRole } from '../types';

export const OnboardingWizard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { user, updateProfile } = useAuth();
  const [step, setStep] = useState(1);

  const [role, setRole] = useState<UserRole>(user?.role || 'seeker');
  const [skills, setSkills] = useState<string>(user?.skills?.join(', ') || 'Carpentry, Furniture Assembly, Fitting');
  const [availability, setAvailability] = useState<AvailabilityOption>(user?.availability || 'Available now');
  const [city, setCity] = useState(user?.city || 'Mumbai');
  const [country, setCountry] = useState(user?.country || 'India');
  const [selectedWorkTypes, setSelectedWorkTypes] = useState<WorkType[]>(user?.preferredWorkType || ['Daily', 'Local']);

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      // Complete Onboarding
      updateProfile({
        role,
        skills: skills.split(',').map(s => s.trim()).filter(Boolean),
        availability,
        city,
        country,
        preferredWorkType: selectedWorkTypes,
        profileStrength: 85
      });
      onClose();
    }
  };

  const toggleWorkType = (wt: WorkType) => {
    setSelectedWorkTypes(prev =>
      prev.includes(wt) ? prev.filter(t => t !== wt) : [...prev, wt]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow Header */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase">
              Onboarding Wizard • Step {step} of 6
            </span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5, 6].map(s => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step ? 'w-8 bg-indigo-500' : s < step ? 'w-3 bg-indigo-900' : 'w-3 bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: WELCOME & ROLE */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to WorkBridge AI 👋</h2>
              <p className="text-slate-400">What brings you here today? Tell us how you plan to use the platform.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'seeker', title: 'I want to earn', desc: 'Find daily, hourly, freelance or full-time work', icon: Briefcase },
                { id: 'employer', title: 'I want to hire', desc: 'Post requirements and find reliable workers', icon: UserCheck },
                { id: 'both', title: 'Both', desc: 'Earn money and hire people when needed', icon: Globe }
              ].map(opt => {
                const Icon = opt.icon;
                const isSelected = role === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setRole(opt.id as UserRole)}
                    className={`p-5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/30'
                        : 'border-slate-800 bg-slate-800/40 hover:border-slate-700'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mb-3 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <div>
                      <h4 className="font-semibold text-white text-base">{opt.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: SKILLS */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What skills do you have? 🛠️</h2>
              <p className="text-slate-400">Add your top skills so our AI matching engine can recommend appropriate opportunities.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">
                Your Skills (Comma Separated)
              </label>
              <input
                type="text"
                value={skills}
                onChange={e => setSkills(e.target.value)}
                placeholder="e.g. Carpentry, Driving, React, Deep Cleaning, Plumbing"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>

            <div className="bg-indigo-950/30 border border-indigo-900/40 rounded-xl p-4 flex items-start gap-3">
              <Wrench className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-indigo-300 leading-relaxed">
                Tip: Both physical trade skills (like electrician, cook, mason) and digital skills (like developer, designer) get matched instantly by our local AI engine.
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: AVAILABILITY */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">When are you available? 📅</h2>
              <p className="text-slate-400">Specify when you can start working for instant local matches.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {['Available now', 'Today', 'Tomorrow', 'This week', 'Weekends', 'Custom schedule'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setAvailability(opt as AvailabilityOption)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between ${
                    availability === opt
                      ? 'border-indigo-500 bg-indigo-500/10 text-white'
                      : 'border-slate-800 bg-slate-800/40 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span>{opt}</span>
                  {availability === opt && <CheckCircle className="w-4 h-4 text-indigo-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: LOCATION */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Where do you want to work? 📍</h2>
              <p className="text-slate-400">Specify your location to find nearby job opportunities.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="e.g. Mumbai, New York, San Jose"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  placeholder="e.g. India, United States"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: WORK PREFERENCE */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Work Type Preferences ⚡</h2>
              <p className="text-slate-400">Select all the work formats you are interested in.</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Hourly', 'Daily', 'Weekly', 'Monthly', 'Full-time', 'Part-time', 'Freelance', 'Contract', 'Remote', 'Local'].map(wt => {
                const isSelected = selectedWorkTypes.includes(wt as WorkType);
                return (
                  <button
                    key={wt}
                    onClick={() => toggleWorkType(wt as WorkType)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                        : 'border-slate-800 bg-slate-800/40 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {wt} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 6: READY */}
        {step === 6 && (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 bg-indigo-500/20 border border-indigo-500/40 rounded-full flex items-center justify-center mx-auto text-indigo-400">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">You're All Set! 🎉</h2>
              <p className="text-slate-400 max-w-md mx-auto text-sm">
                Your profile is initialized with your skills, availability, and location preferences. WorkBridge AI is ready to recommend personalized matches.
              </p>
            </div>
          </div>
        )}

        {/* ACTIONS */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-800">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Back
            </button>
          ) : <div />}

          <button
            onClick={handleNext}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
          >
            <span>{step === 6 ? 'Get Started' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
