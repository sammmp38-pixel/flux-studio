import React, { useState } from 'react';
import { DEMO_JOBS, DEMO_REPORTS } from '../data/demoData';
import { Shield, AlertTriangle, CheckCircle, Users, Briefcase, Trash2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [reports, setReports] = useState(DEMO_REPORTS);
  const [jobs, setJobs] = useState(DEMO_JOBS);

  const handleResolveReport = (reportId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'resolved' as const } : r));
  };

  const handleRemoveJob = (jobId: string) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl border border-indigo-500/20">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">WorkBridge Security & Moderation Admin</h1>
            <p className="text-xs text-slate-400 mt-0.5">Platform monitoring, scam detection, reports, and user verification controls.</p>
          </div>
        </div>
      </div>

      {/* Platform Analytics Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Registered Users', val: '1,420', icon: Users, color: 'text-indigo-400' },
          { label: 'Active Jobs', val: jobs.length, icon: Briefcase, color: 'text-emerald-400' },
          { label: 'Completed Hires', val: '840', icon: CheckCircle, color: 'text-amber-400' },
          { label: 'Moderation Reports', val: reports.filter(r => r.status === 'pending').length, icon: AlertTriangle, color: 'text-rose-400' }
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

      {/* Moderation Reports Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-400" /> Fraud & Scam Moderation Queue
        </h3>

        <div className="space-y-3">
          {reports.map(rep => (
            <div key={rep.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">{rep.targetTitleName}</span>
                  {rep.aiFlagged && (
                    <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] px-2 py-0.5 rounded font-bold">
                      AI Scam Flagged
                    </span>
                  )}
                </div>
                <p className="text-slate-400">{rep.reason}: "{rep.details}"</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {rep.status === 'pending' ? (
                  <button
                    onClick={() => handleResolveReport(rep.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg transition-all"
                  >
                    Mark Resolved
                  </button>
                ) : (
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full">Resolved</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Postings Moderation */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-400" /> Active Job Postings Control
        </h3>

        <div className="space-y-3">
          {jobs.map(j => (
            <div key={j.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-white text-sm">{j.title}</h4>
                <p className="text-slate-400 mt-0.5">{j.employerName} • {j.city} • ₹{j.payAmount}/{j.paymentPeriod}</p>
              </div>
              <button
                onClick={() => handleRemoveJob(j.id)}
                className="bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove Post
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
