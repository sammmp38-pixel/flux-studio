import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { DEMO_JOBS, DEMO_APPLICATIONS } from '../data/demoData';
import { matchWorkerToJob, generateResume, analyzeSkillGap } from '../services/aiService';
import type { Job, Application } from '../types';
import { Sparkles, Briefcase, Download, CheckCircle, ArrowUpRight, TrendingUp, BookOpen } from 'lucide-react';
import jsPDF from 'jspdf';

interface SeekerDashboardProps {
  onSelectJob: (job: Job) => void;
}

export const SeekerDashboard: React.FC<SeekerDashboardProps> = ({ onSelectJob }) => {
  const { user } = useAuth();
  const [applications] = useState<Application[]>(DEMO_APPLICATIONS);

  const [showResumeModal, setShowResumeModal] = useState(false);
  const [showSkillGapModal, setShowSkillGapModal] = useState(false);
  const [isGeneratingResume, setIsGeneratingResume] = useState(false);
  const [resumeData, setResumeData] = useState<any>(null);

  if (!user) return null;

  // Calculate AI Job Matches
  const recommendedJobs = DEMO_JOBS.map(job => ({
    job,
    matchScore: matchWorkerToJob(user, job)
  })).sort((a, b) => b.matchScore.score - a.matchScore.score);

  const topMatch = recommendedJobs[0];
  const skillGapData = analyzeSkillGap(user);

  // Resume PDF Generation
  const handleBuildResume = async () => {
    setIsGeneratingResume(true);
    const data = await generateResume(user);
    setResumeData(data);
    setIsGeneratingResume(false);
    setShowResumeModal(true);
  };

  const handleDownloadPDF = () => {
    if (!resumeData) return;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text(user.fullName, 20, 20);
    doc.setFontSize(12);
    doc.text(`Email: ${user.email} | Phone: ${user.phone || 'N/A'}`, 20, 30);
    doc.text(`Location: ${user.city}, ${user.country}`, 20, 38);

    doc.line(20, 42, 190, 42);

    doc.setFontSize(14);
    doc.text('Professional Summary', 20, 52);
    doc.setFontSize(10);
    doc.text(doc.splitTextToSize(resumeData.summary, 170), 20, 60);

    doc.setFontSize(14);
    doc.text('Key Skills & Competencies', 20, 85);
    doc.setFontSize(10);
    doc.text(user.skills.join(', '), 20, 93);

    doc.setFontSize(14);
    doc.text('Key Highlights & Achievements', 20, 110);
    doc.setFontSize(10);
    resumeData.experienceBullets.forEach((bullet: string, i: number) => {
      doc.text(`• ${bullet}`, 20, 120 + (i * 8));
    });

    doc.save(`${user.fullName.replace(/\s+/g, '_')}_WorkBridge_Resume.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="space-y-1 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Good morning, {user.fullName.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-400 text-sm">
            Here are your top AI job recommendations and income opportunities today.
          </p>
        </div>

        {/* Action Pills */}
        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={handleBuildResume}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
          >
            <Sparkles className="w-4 h-4" /> AI Resume Builder
          </button>
          <button
            onClick={() => setShowSkillGapModal(true)}
            className="bg-slate-950 hover:bg-slate-800 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-800 transition-all flex items-center gap-2"
          >
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Skill Roadmap
          </button>
        </div>
      </div>

      {/* TOP AI RECOMMENDATION CARD */}
      {topMatch && (
        <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/40 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2.5 bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 rounded-2xl">
                <Sparkles className="w-6 h-6" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Top Recommended Opportunity</span>
                <h2 className="text-2xl font-bold text-white mt-0.5">{topMatch.job.title}</h2>
              </div>
            </div>

            <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-sm px-4 py-1.5 rounded-full flex items-center gap-1.5 shrink-0">
              {topMatch.matchScore.score}% Match
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl text-xs font-medium text-slate-300">
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Employer</span>
              <span className="font-semibold text-white">{topMatch.job.employerName}</span>
            </div>
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Location & Distance</span>
              <span className="font-semibold text-white">{topMatch.job.city} (~{topMatch.job.distanceKm || 2.4} km)</span>
            </div>
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Salary Rate</span>
              <span className="font-semibold text-indigo-400">₹{topMatch.job.payAmount} / {topMatch.job.paymentPeriod}</span>
            </div>
            <div>
              <span className="block text-slate-500 text-[10px] uppercase font-bold">Schedule</span>
              <span className="font-semibold text-white">{topMatch.job.startDate}</span>
            </div>
          </div>

          <div className="bg-indigo-950/40 border border-indigo-900/50 p-4 rounded-xl space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">Why WorkBridge AI recommends this:</h4>
            <div className="flex flex-wrap gap-3 text-xs text-slate-300">
              {topMatch.matchScore.reasons.map((r, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> {r}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => onSelectJob(topMatch.job)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2"
          >
            <span>View Opportunity Details & Apply</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* DASHBOARD GRID: Applications & Nearby Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Recommended Jobs & Applications */}
        <div className="lg:col-span-2 space-y-8">
          {/* Applications Pipeline */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-400" /> Jobs You've Applied To ({applications.length})
            </h3>

            <div className="space-y-3">
              {applications.map(app => (
                <div key={app.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-white text-sm">{app.jobTitle}</h4>
                    <p className="text-slate-400 mt-0.5">{app.employerName} • Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full font-bold ${
                    app.status === 'Shortlisted' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' :
                    app.status === 'Interview' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    'bg-slate-800 text-slate-300'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* More Recommended Jobs */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" /> More Matching Opportunities Nearby
            </h3>

            <div className="space-y-4">
              {recommendedJobs.slice(1).map(({ job, matchScore }) => (
                <div
                  key={job.id}
                  onClick={() => onSelectJob(job)}
                  className="p-4 bg-slate-950 border border-slate-800 hover:border-indigo-500/40 rounded-xl transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-sm hover:text-indigo-400 transition-colors">{job.title}</h4>
                    <p className="text-xs text-slate-400">{job.employerName} • {job.city} (~{job.distanceKm || 3} km)</p>
                    <div className="flex items-center gap-3 text-xs text-indigo-400 font-semibold pt-1">
                      <span>₹{job.payAmount} / {job.paymentPeriod}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-300">Start: {job.startDate}</span>
                    </div>
                  </div>

                  <span className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                    {matchScore.score}% Match
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Skill Roadmap & Earnings Summary */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" /> AI Skill Improvement
            </h3>
            <p className="text-xs text-slate-400">Skills suggested by AI to unlock +35% higher daily income:</p>

            <div className="space-y-2">
              {skillGapData.recommendedSkills.map(sk => (
                <div key={sk} className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-medium text-slate-300 flex items-center justify-between">
                  <span>{sk}</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">+₹200/day</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI RESUME BUILDER MODAL */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl p-6 space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" /> WorkBridge AI Resume Preview
              </h3>
              <button onClick={() => setShowResumeModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {isGeneratingResume ? (
              <div className="py-12 text-center text-slate-400 font-medium">Generating your resume...</div>
            ) : resumeData && (
              <div className="space-y-4 text-xs text-slate-300 max-h-96 overflow-y-auto pr-2">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="font-bold text-white text-sm">{user.fullName}</h4>
                  <p className="text-slate-400">{resumeData.summary}</p>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <h4 className="font-bold text-white text-sm">Key Highlights</h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {resumeData.experienceBullets.map((b: string, i: number) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={handleDownloadPDF}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" /> Download PDF Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SKILL GAP ROADMAP MODAL */}
      {showSkillGapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-2xl p-6 space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" /> Career & Skill Roadmap
              </h3>
              <button onClick={() => setShowSkillGapModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3">
              {skillGapData.roadmap.map(item => (
                <div key={item.step} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-xs">{item.title}</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
