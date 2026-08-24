import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { generateJobDescription, detectSuspiciousJob } from '../services/aiService';
import type { JobCategory, Job } from '../types';
import { Sparkles, X, Plus, AlertTriangle, ShieldCheck } from 'lucide-react';

interface CreateJobModalProps {
  onClose: () => void;
  onJobCreated: (newJob: Job) => void;
}

export const CreateJobModal: React.FC<CreateJobModalProps> = ({ onClose, onJobCreated }) => {
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<JobCategory>('Construction');
  const [description, setDescription] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const [payAmount, setPayAmount] = useState(850);
  const [paymentPeriod, setPaymentPeriod] = useState<'Hourly' | 'Daily' | 'Weekly' | 'Monthly' | 'Fixed'>('Daily');
  const [remoteLocal, setRemoteLocal] = useState<'Remote' | 'Local' | 'Hybrid'>('Local');
  const [workerCount, setWorkerCount] = useState(2);

  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiFlagged, setAiFlagged] = useState<{ isSuspicious: boolean; flags: string[] } | null>(null);

  const handleGenerateAI = async () => {
    if (!title) {
      alert('Please enter a Job Title first so AI can generate the posting details!');
      return;
    }

    setIsGeneratingAI(true);
    const result = await generateJobDescription({
      title,
      category,
      location: `${user?.city || 'Mumbai'}, ${user?.country || 'India'}`,
      payAmount,
      paymentPeriod
    });

    setDescription(result.description);
    setRequiredSkills(result.requiredSkills.join(', '));
    setIsGeneratingAI(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Scam check
    const scamCheck = detectSuspiciousJob(title, description, payAmount);
    if (scamCheck.isSuspicious) {
      setAiFlagged(scamCheck);
      return;
    }

    const newJob: Job = {
      id: `job_${Date.now()}`,
      title,
      description,
      employerId: user?.id || 'emp_current',
      employerName: user?.companyName || user?.fullName || 'Current Employer',
      employerAvatar: user?.avatarUrl,
      employerVerified: user?.verified || true,
      category,
      requiredSkills: requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
      experienceYearsRequired: 1,
      country: user?.country || 'India',
      state: user?.state || 'Maharashtra',
      city: user?.city || 'Mumbai',
      distanceKm: 2.0,
      remoteLocal,
      workerCount,
      startDate: 'Tomorrow',
      payAmount,
      paymentPeriod,
      currency: '₹',
      requirements: ['Must carry personal ID', 'Punctual attendance'],
      languagesRequired: ['English', 'Hindi'],
      deadline: '2026-04-30',
      status: 'active',
      createdAt: new Date().toISOString()
    };

    onJobCreated(newJob);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-400" /> Create Work Requirement
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Post an opportunity for immediate local or remote hire</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        {/* AI Scam Alert Banner */}
        {aiFlagged && aiFlagged.isSuspicious && (
          <div className="bg-rose-950/40 border border-rose-500/40 p-4 rounded-xl text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-rose-400">
              <AlertTriangle className="w-4 h-4" /> AI Moderation Flag
            </div>
            <p className="text-rose-200">This post triggered platform moderation warnings:</p>
            <ul className="list-disc pl-4 text-rose-300">
              {aiFlagged.flags.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
            <p className="text-slate-400 text-[11px]">Please remove requests for upfront fees or contact bypass to publish.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Job Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Furniture Carpenter, React Frontend Developer, Delivery Driver"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as JobCategory)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-indigo-500"
              >
                {['Construction', 'Driving', 'Home Services', 'Delivery', 'Hospitality', 'Technology', 'Design', 'Marketing', 'Sales', 'Freelancing'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Work Type</label>
              <select
                value={remoteLocal}
                onChange={e => setRemoteLocal(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Local">Local (On-site)</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          {/* AI Generator Button */}
          <div className="flex justify-between items-center py-2">
            <span className="text-slate-400">Need help writing details?</span>
            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={isGeneratingAI}
              className="bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-semibold px-4 py-1.5 rounded-xl flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> {isGeneratingAI ? 'Generating...' : 'Generate with Gemini AI'}
            </button>
          </div>

          <div>
            <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Job Description</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe requirements, location context, and schedule..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Required Skills (Comma Separated)</label>
            <input
              type="text"
              required
              value={requiredSkills}
              onChange={e => setRequiredSkills(e.target.value)}
              placeholder="e.g. Carpentry, Furniture Assembly, Fitting"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Pay Rate (₹/$)</label>
              <input
                type="number"
                required
                value={payAmount}
                onChange={e => setPayAmount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Payment Period</label>
              <select
                value={paymentPeriod}
                onChange={e => setPaymentPeriod(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Hourly">Hourly</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Fixed">Fixed</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold uppercase text-slate-400 tracking-wider mb-1">Workers Needed</label>
              <input
                type="number"
                value={workerCount}
                onChange={e => setWorkerCount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-950 hover:bg-slate-800 text-slate-300 font-semibold px-5 py-2.5 rounded-xl border border-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              <ShieldCheck className="w-4 h-4" /> Publish Job Posting
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
