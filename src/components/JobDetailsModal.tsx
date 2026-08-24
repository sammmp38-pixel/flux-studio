import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import type { Job } from '../types';
import { ShieldCheck, CheckCircle, Sparkles, Send, X } from 'lucide-react';
import { matchWorkerToJob } from '../services/aiService';

interface JobDetailsModalProps {
  job: Job;
  onClose: () => void;
  onApplySuccess: () => void;
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, onClose, onApplySuccess }) => {
  const { user } = useAuth();
  const [coverMessage, setCoverMessage] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const matchScore = user ? matchWorkerToJob(user, job) : { score: 75, reasons: [] };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setHasApplied(true);
      setTimeout(() => {
        onApplySuccess();
        onClose();
      }, 1200);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">{job.title}</h2>
              {job.employerVerified && <ShieldCheck className="w-5 h-5 text-emerald-400" />}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Posted by <strong className="text-slate-300">{job.employerName}</strong> • {job.city}, {job.country}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        {/* AI Match Badge */}
        <div className="bg-indigo-950/40 border border-indigo-500/30 p-4 rounded-xl flex justify-between items-center text-xs">
          <div className="space-y-1">
            <span className="font-bold text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" /> AI Compatibility Breakdown
            </span>
            <p className="text-slate-300">
              {matchScore.reasons.join(' • ')}
            </p>
          </div>
          <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold px-3 py-1 rounded-full shrink-0">
            {matchScore.score}% Match
          </span>
        </div>

        <div className="space-y-4 text-xs text-slate-300">
          <div>
            <h4 className="font-bold text-white text-sm mb-1">Role Description</h4>
            <p className="leading-relaxed whitespace-pre-line text-slate-300">{job.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-800">
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">Pay Rate</span>
              <span className="text-indigo-400 font-bold text-sm">₹{job.payAmount} / {job.paymentPeriod}</span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase font-bold text-[10px]">Start Schedule</span>
              <span className="text-white font-semibold">{job.startDate}</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-2">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map(s => (
                <span key={s} className="bg-slate-950 border border-slate-800 text-indigo-300 font-medium px-2.5 py-1 rounded-lg">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Apply Section */}
        {hasApplied ? (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center text-emerald-400 font-bold text-xs flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" /> Application Submitted Successfully!
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4 pt-2 border-t border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Cover Note / Availability Message</label>
              <textarea
                required
                rows={3}
                value={coverMessage}
                onChange={e => setCoverMessage(e.target.value)}
                placeholder="Tell the employer when you can start or confirm relevant experience/tools..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="bg-slate-950 text-slate-400 px-5 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isApplying}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                <Send className="w-3.5 h-3.5" /> {isApplying ? 'Submitting...' : 'Confirm & Apply Now'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
