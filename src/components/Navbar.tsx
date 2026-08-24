import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, Shield, Sparkles, User, LogOut, Layers, PlusCircle, MessageSquare } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenAuthModal }) => {
  const { user, activeRoleMode, switchRoleMode, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              WorkBridge <span className="text-xs bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-semibold px-2 py-0.5 rounded-full">AI V1</span>
            </span>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider">WORK FOR EVERYONE</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/80 border border-slate-800 p-1 rounded-xl text-sm font-medium">
          <button
            onClick={() => setCurrentTab('home')}
            className={`px-4 py-1.5 rounded-lg transition-all ${
              currentTab === 'home' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentTab('jobs')}
            className={`px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              currentTab === 'jobs' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" /> Discover Work
          </button>

          {user && activeRoleMode === 'employer' && (
            <button
              onClick={() => setCurrentTab('post-job')}
              className={`px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                currentTab === 'post-job' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <PlusCircle className="w-4 h-4" /> Post Job
            </button>
          )}

          {user && (
            <>
              <button
                onClick={() => setCurrentTab('messages')}
                className={`px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  currentTab === 'messages' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Messages
              </button>
              <button
                onClick={() => setCurrentTab('admin')}
                className={`px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  currentTab === 'admin' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Shield className="w-4 h-4" /> Admin
              </button>
            </>
          )}
        </div>

        {/* Right Section / User Account */}
        <div className="flex items-center gap-3">
          {/* Role Switcher Pill */}
          {user && (
            <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex text-xs font-semibold">
              <button
                onClick={() => switchRoleMode('seeker')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeRoleMode === 'seeker' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Earn
              </button>
              <button
                onClick={() => switchRoleMode('employer')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeRoleMode === 'employer' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Hire
              </button>
            </div>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all"
              >
                <img
                  src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt={user.fullName}
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="text-sm font-semibold text-white hidden sm:inline">{user.fullName.split(' ')[0]}</span>
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 space-y-1 z-50">
                  <div className="p-3 border-b border-slate-800">
                    <p className="text-sm font-bold text-white">{user.fullName}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => { setCurrentTab('profile'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-indigo-400" /> View Profile
                  </button>
                  <button
                    onClick={() => { setCurrentTab('dashboard'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Layers className="w-4 h-4 text-indigo-400" /> My Dashboard
                  </button>
                  <button
                    onClick={() => { logout(); setShowProfileMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4 text-rose-400" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
