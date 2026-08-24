import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { DEMO_JOBS, DEMO_APPLICATIONS, DEMO_SEEKERS } from '../data/demoData';
import { matchWorkerToJob } from '../services/aiService';
import type { Application } from '../types';
import { UserCheck, Sparkles, MessageSquare, PlusCircle, CheckCircle, Clock, DollarSign, MapPin } from 'lucide-react';

interface EmployerDashboardProps {
  onOpenCreateJob: () => void;
  onOpenMessage: (conversationId: string) => void;
}

export const EmployerDashboard: React.FC<EmployerDashboardProps> = ({
  onOpenCreateJob,
  onOpenMessage
}) => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>(DEMO_APPLICATIONS);

  const activeJobs = DEMO_JOBS.filter(j => j.employerId === user?.id || j.isDemo);

  // Status Change Logic
  const handleUpdateStatus = (appId: string, newStatus: Application['status']) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
  };

  // AI Ranked Candidates for current employer's first active job
  const primaryJob = activeJobs[0] || DEMO_JOBS[0];
  const rankedCandidates = DEMO_SEEKERS.map(seeker => ({
    seeker,
    matchScore: matchWorkerToJob(seeker, primaryJob)
  })).sort((a, b) => b.matchScore.score - a.matchScore.score);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Overview Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="space-y-1 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Employer Control Dashboard 🏢
          </h1>
          <p className="text-slate-400 text-sm">
            Manage your active job postings, review applicants, and connect with AI-ranked candidates.
          </p>
        </div>

        <button
          onClick={onOpenCreateJob}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Post Job with AI
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active Job Postings', val: activeJobs.length, icon: PlusCircle, color: 'text-indigo-400' },
          { label: 'Total Applications', val: applications.length, icon: UserCheck, color: 'text-emerald-400' },
          { label: 'Shortlisted Workers', val: applications.filter(a => a.status === 'Shortlisted').length, icon: CheckCircle, color: 'text-amber-400' },
          { label: 'Completed Jobs', val: 12, icon: Clock, color: 'text-purple-400' }
        ].map((m, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-1">
            <span className="text-xs text-slate-400 font-semibold uppercase">{m.label}</span>
            <div className="flex justify-between items-center pt-1">
              <span className="text-2xl font-extrabold text-white">{m.val}</span>
              <m.icon className={`w-5 h-5 ${m.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Applicant Management Pipeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-400" /> Applicant Pipeline ({applications.length})
          </h3>
        </div>

        <div className="space-y-4">
          {applications.map(app => (
            <div key={app.id} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={app.applicantAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={app.applicantName}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{app.applicantName}</h4>
                    <p className="text-xs text-slate-400">Applied for <strong className="text-slate-300">{app.jobTitle}</strong></p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full">
                    {app.matchScore}% AI Match
                  </span>
                  <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-3 py-1 rounded-full">
                    {app.status}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800/80">
                "{app.coverMessage}"
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateStatus(app.id, 'Shortlisted')}
                    className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-500/30"
                  >
                    Shortlist
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(app.id, 'Interview')}
                    className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-500/30"
                  >
                    Set Interview
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(app.id, 'Rejected')}
                    className="bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 text-xs font-semibold px-3 py-1.5 rounded-lg border border-rose-500/30"
                  >
                    Reject
                  </button>
                </div>

                <button
                  onClick={() => onOpenMessage(app.applicantId)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message Candidate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Candidate Recommendations */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" /> AI Candidate Recommendations
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Workers ranked by compatibility for "{primaryJob.title}"</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rankedCandidates.map(({ seeker, matchScore }) => (
            <div key={seeker.id} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img
                    src={seeker.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={seeker.fullName}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{seeker.fullName}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {seeker.city} • {seeker.experienceYears} yrs exp
                    </p>
                  </div>
                </div>

                <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">
                  {matchScore.score}% Match
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {seeker.skills.map(s => (
                  <span key={s} className="bg-slate-900 text-slate-300 text-[10px] px-2 py-0.5 rounded font-medium border border-slate-800">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-xs">
                <span className="text-indigo-400 font-bold flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" /> ₹{seeker.dailyRate || 800} / day
                </span>
                <button
                  onClick={() => onOpenMessage(seeker.id)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
