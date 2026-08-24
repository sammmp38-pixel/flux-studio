import React, { useState, useMemo } from 'react';
import { DEMO_JOBS } from '../data/demoData';
import type { Job, JobCategory } from '../types';
import { matchWorkerToJob, parseNaturalLanguageJobSearch } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, Filter, Sparkles, ShieldCheck, Clock, DollarSign, ArrowUpDown } from 'lucide-react';

interface JobSearchPageProps {
  initialKeyword?: string;
  initialLocation?: string;
  initialCategory?: JobCategory;
  onSelectJob: (job: Job) => void;
}

export const JobSearchPage: React.FC<JobSearchPageProps> = ({
  initialKeyword = '',
  initialLocation = '',
  initialCategory,
  onSelectJob
}) => {
  const { user } = useAuth();

  const [keyword, setKeyword] = useState(initialKeyword);
  const [location, setLocation] = useState(initialLocation);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || '');
  const [selectedWorkType, setSelectedWorkType] = useState<string>('');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(50);
  const [sortBy, setSortBy] = useState<'match' | 'closest' | 'pay'>('match');

  const [naturalLanguageInput, setNaturalLanguageInput] = useState('');
  const [isParsingNL, setIsParsingNL] = useState(false);

  // Natural Language Search Handler
  const handleNLSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!naturalLanguageInput.trim()) return;

    setIsParsingNL(true);
    const parsed = await parseNaturalLanguageJobSearch(naturalLanguageInput);
    if (parsed.keyword) setKeyword(parsed.keyword);
    if (parsed.category) setSelectedCategory(parsed.category);
    if (parsed.maxDistanceKm) setMaxDistanceKm(parsed.maxDistanceKm);
    setIsParsingNL(false);
  };

  // Filter & Sort Logic
  const filteredJobs = useMemo(() => {
    return DEMO_JOBS.map(job => {
      const matchScore = user ? matchWorkerToJob(user, job) : { score: 75, reasons: [] };
      return { job, matchScore };
    }).filter(({ job }) => {
      if (keyword && !job.title.toLowerCase().includes(keyword.toLowerCase()) && !job.requiredSkills.some(s => s.toLowerCase().includes(keyword.toLowerCase()))) {
        return false;
      }
      if (location && !job.city.toLowerCase().includes(location.toLowerCase()) && job.remoteLocal !== 'Remote') {
        return false;
      }
      if (selectedCategory && job.category !== selectedCategory) {
        return false;
      }
      if (selectedWorkType && job.paymentPeriod !== selectedWorkType) {
        return false;
      }
      if (job.distanceKm && job.distanceKm > maxDistanceKm && job.remoteLocal !== 'Remote') {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'match') return b.matchScore.score - a.matchScore.score;
      if (sortBy === 'closest') return (a.job.distanceKm || 0) - (b.job.distanceKm || 0);
      if (sortBy === 'pay') return b.job.payAmount - a.job.payAmount;
      return 0;
    });
  }, [keyword, location, selectedCategory, selectedWorkType, maxDistanceKm, sortBy, user]);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Title & Natural Language Search Bar */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Discover Opportunities</h1>
          <p className="text-slate-400 text-sm mt-1">Search or tell WorkBridge AI what you are looking for in plain language.</p>
        </div>

        {/* Natural Language Prompt */}
        <form
          onSubmit={handleNLSearch}
          className="bg-indigo-950/30 border border-indigo-500/30 p-2.5 rounded-2xl flex items-center gap-3 shadow-lg"
        >
          <Sparkles className="w-5 h-5 text-indigo-400 ml-2 shrink-0" />
          <input
            type="text"
            value={naturalLanguageInput}
            onChange={e => setNaturalLanguageInput(e.target.value)}
            placeholder="Try natural language search: 'I need a carpenter job tomorrow within 10 km paying at least ₹800'"
            className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm"
          />
          <button
            type="submit"
            disabled={isParsingNL}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl shrink-0 transition-all"
          >
            {isParsingNL ? 'AI Parsing...' : 'AI Search'}
          </button>
        </form>
      </div>

      {/* Main Grid: Filters & Job Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 h-fit">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
            <Filter className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-white text-base">Filter Search</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Keyword</label>
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm">
              <Search className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                placeholder="Job or skill..."
                className="w-full bg-transparent text-white focus:outline-none text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Location</label>
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm">
              <MapPin className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="City or Remote"
                className="w-full bg-transparent text-white focus:outline-none text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
            >
              <option value="">All Categories</option>
              {['Construction', 'Driving', 'Home Services', 'Delivery', 'Hospitality', 'Technology', 'Marketing'].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Payment Period</label>
            <select
              value={selectedWorkType}
              onChange={e => setSelectedWorkType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl p-2.5 focus:outline-none focus:border-indigo-500"
            >
              <option value="">All Periods</option>
              <option value="Hourly">Hourly</option>
              <option value="Daily">Daily</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold uppercase text-slate-400 mb-2">
              <span>Max Distance</span>
              <span className="text-indigo-400">{maxDistanceKm} km</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={maxDistanceKm}
              onChange={e => setMaxDistanceKm(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Job List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Controls Header */}
          <div className="flex justify-between items-center bg-slate-900 border border-slate-800 px-5 py-3 rounded-2xl">
            <span className="text-xs font-semibold text-slate-400">
              Showing <strong className="text-white">{filteredJobs.length}</strong> matching opportunities
            </span>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ArrowUpDown className="w-3.5 h-3.5 text-indigo-400" />
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-slate-950 border border-slate-800 text-white text-xs rounded-lg px-2.5 py-1 focus:outline-none"
              >
                <option value="match">AI Match Score</option>
                <option value="closest">Distance (Closest)</option>
                <option value="pay">Highest Pay</option>
              </select>
            </div>
          </div>

          {/* Job Cards */}
          {filteredJobs.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
              <p className="text-lg font-semibold text-white">No matching jobs found</p>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Try expanding your distance slider to 50 km or removing specific category filters to unlock more local and remote income opportunities.
              </p>
            </div>
          ) : (
            filteredJobs.map(({ job, matchScore }) => (
              <div
                key={job.id}
                onClick={() => onSelectJob(job)}
                className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all cursor-pointer space-y-4 shadow-lg group relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors">
                        {job.title}
                      </h3>
                      {job.employerVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {job.employerName} • {job.city}, {job.country} {job.distanceKm ? `(~${job.distanceKm} km)` : ''}
                    </p>
                  </div>

                  {/* AI Match Badge */}
                  <div className="flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1.5 rounded-full shrink-0">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-indigo-300">{matchScore.score}% AI Match</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{job.description}</p>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map(s => (
                    <span key={s} className="bg-slate-950 border border-slate-800 text-slate-400 text-[11px] font-medium px-2.5 py-1 rounded-lg">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Footer Info */}
                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-300">
                  <div className="flex items-center gap-4">
                    <span className="text-indigo-400 flex items-center gap-1">
                      <DollarSign className="w-4 h-4" /> {job.currency}{job.payAmount} / {job.paymentPeriod}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Start: {job.startDate}
                    </span>
                  </div>

                  <span className="text-indigo-400 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    View Details & Apply →
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
