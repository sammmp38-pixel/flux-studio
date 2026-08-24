import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Sparkles, ShieldCheck, UserCheck, Star, Zap, Clock, DollarSign } from 'lucide-react';
import type { JobCategory } from '../types';

interface LandingPageProps {
  onSearch: (keyword: string, location: string, category?: JobCategory) => void;
  onSelectRole: (role: 'seeker' | 'employer') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSearch, onSelectRole }) => {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(keyword, location);
  };

  const categoriesList: { name: JobCategory; icon: string; count: number }[] = [
    { name: 'Construction', icon: '🏗️', count: 142 },
    { name: 'Driving', icon: '🚗', count: 98 },
    { name: 'Home Services', icon: '🧹', count: 210 },
    { name: 'Delivery', icon: '📦', count: 315 },
    { name: 'Hospitality', icon: '🍳', count: 85 },
    { name: 'Retail', icon: '🛍️', count: 120 },
    { name: 'Healthcare', icon: '🩺', count: 64 },
    { name: 'Technology', icon: '💻', count: 410 },
    { name: 'Design', icon: '🎨', count: 180 },
    { name: 'Marketing', icon: '📈', count: 95 },
    { name: 'Sales', icon: '📞', count: 130 },
    { name: 'Freelancing', icon: '⚡', count: 275 }
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full text-indigo-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-4 h-4 text-indigo-400" /> AI-Powered Marketplace V1
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Find Work. Find Workers.<br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Build Your Income.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AI-powered matching connecting people looking for income with people looking for reliable workers — from daily local tasks to skilled remote contracts.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onSelectRole('seeker')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-indigo-600/25 flex items-center gap-3 text-base"
            >
              <Briefcase className="w-5 h-5" /> Find Work
            </button>
            <button
              onClick={() => onSelectRole('employer')}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl border border-slate-800 transition-all flex items-center gap-3 text-base"
            >
              <UserCheck className="w-5 h-5 text-indigo-400" /> Hire Someone
            </button>
          </div>

          {/* SEARCH BAR CARD */}
          <div className="pt-8 max-w-3xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="bg-slate-900/90 border border-slate-800 p-3 sm:p-4 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-3 text-left"
            >
              <div className="flex-1 flex items-center gap-3 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800/80">
                <Search className="w-5 h-5 text-indigo-400 shrink-0" />
                <input
                  type="text"
                  placeholder="What work are you looking for? (e.g. Carpenter, Driver, React)"
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm"
                />
              </div>

              <div className="flex-1 flex items-center gap-3 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800/80">
                <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Where? (e.g. Mumbai, Remote)"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shrink-0"
              >
                Search Jobs
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-white">How WorkBridge AI Works</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Designed for instant local discovery and transparent global matches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* For Seekers */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">For Income Seekers</h3>
                <p className="text-xs text-slate-400">Earn through daily, hourly, or remote work</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { num: '1', title: 'Create Profile', desc: 'Add your skills, location, and preferred work schedule.' },
                { num: '2', title: 'AI Match Discovery', desc: 'WorkBridge AI evaluates nearby jobs aligned with your rates.' },
                { num: '3', title: 'Apply & Get Hired', desc: 'Chat directly with employers, complete work, and earn.' }
              ].map(step => (
                <div key={step.num} className="flex gap-4 p-4 bg-slate-950/60 rounded-2xl border border-slate-800/80">
                  <span className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-bold flex items-center justify-center shrink-0 text-sm">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{step.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Employers */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">For Employers & Households</h3>
                <p className="text-xs text-slate-400">Find reliable workers near you fast</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { num: '1', title: 'Post Requirement', desc: 'Describe the task or role — let AI refine description and rates.' },
                { num: '2', title: 'AI Recommendation', desc: 'Get ranked candidates by match score, distance, and availability.' },
                { num: '3', title: 'Chat & Confirm', desc: 'Shortlist applicants, confirm terms, and leave verified ratings.' }
              ].map(step => (
                <div key={step.num} className="flex gap-4 p-4 bg-slate-950/60 rounded-2xl border border-slate-800/80">
                  <span className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-sm">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{step.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-white">Explore Work Categories</h2>
            <p className="text-slate-400 text-xs mt-1">From daily trade jobs to digital freelance projects</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoriesList.map(cat => (
            <button
              key={cat.name}
              onClick={() => onSearch('', '', cat.name)}
              className="bg-slate-900 hover:bg-slate-800/80 border border-slate-800 p-5 rounded-2xl text-left transition-all hover:border-indigo-500/50 group"
            >
              <span className="text-3xl block mb-3">{cat.icon}</span>
              <h4 className="font-semibold text-white text-sm group-hover:text-indigo-400 transition-colors">
                {cat.name}
              </h4>
              <p className="text-xs text-slate-500 mt-1">{cat.count}+ open opportunities</p>
            </button>
          ))}
        </div>
      </section>

      {/* AI MATCHING EXPLANATION & TRUST SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-900/40 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" /> Explainable AI Engine
              </div>
              <h2 className="text-3xl font-bold text-white">
                How AI Matching Works Fairly & Transparently
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                WorkBridge AI compares worker skills, verified experience, distance, schedule availability, and salary expectations to rank opportunities.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-slate-300 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>No discrimination on protected characteristics.</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-xs">
                  <Star className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Transparent 0–100% score breakdowns for every match.</span>
                </div>
              </div>
            </div>

            {/* Mock Match Preview Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Sample Match Breakdown</span>
                <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">
                  94% Match Score
                </span>
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Furniture Carpenter</h4>
                <p className="text-xs text-slate-400 mt-0.5">Apex BuildTech • Bandra, Mumbai</p>
              </div>
              <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-800 text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><DollarSign className="w-3.5 h-3.5 text-indigo-400" /> ₹850 / day</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> 2.4 km away</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-indigo-400" /> Tomorrow</span>
                <span className="flex items-center gap-1.5"><UserCheck className="w-3.5 h-3.5 text-emerald-400" /> Verified Employer</span>
              </div>
              <p className="text-xs text-indigo-300 bg-indigo-500/10 p-2.5 rounded-xl border border-indigo-500/20">
                ✨ "Matches 4 core skills, within 3 km, available tomorrow, pay meets expectation."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
