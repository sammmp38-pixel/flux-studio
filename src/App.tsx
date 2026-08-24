import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { JobSearchPage } from './components/JobSearchPage';
import { SeekerDashboard } from './components/SeekerDashboard';
import { EmployerDashboard } from './components/EmployerDashboard';
import { ProfileView } from './components/ProfileView';
import { OnboardingWizard } from './components/OnboardingWizard';
import { CreateJobModal } from './components/CreateJobModal';
import { JobDetailsModal } from './components/JobDetailsModal';
import { MessagingView } from './components/MessagingView';
import { AdminDashboard } from './components/AdminDashboard';
import { WorkBridgeAssistantWidget } from './components/WorkBridgeAssistantWidget';
import type { Job, JobCategory } from './types';
import { DEMO_JOBS } from './data/demoData';

const MainAppContent: React.FC = () => {
  const { user, activeRoleMode, showOnboarding, setShowOnboarding, login } = useAuth();

  const [currentTab, setCurrentTab] = useState('home');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmail, setAuthEmail] = useState('');

  // Search state passed from Landing -> Discovery
  const [searchParams, setSearchParams] = useState<{ keyword?: string; location?: string; category?: JobCategory }>({});

  const handleLandingSearch = (keyword: string, location: string, category?: JobCategory) => {
    setSearchParams({ keyword, location, category });
    setCurrentTab('jobs');
  };

  const handleSelectRole = () => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      setCurrentTab('dashboard');
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail) return;
    login(authEmail);
    setShowAuthModal(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAuthModal={() => setShowAuthModal(true)}
      />

      {/* Dynamic Main View */}
      <main className="flex-1">
        {currentTab === 'home' && (
          user ? (
            activeRoleMode === 'employer' ? (
              <EmployerDashboard
                onOpenCreateJob={() => setShowCreateJob(true)}
                onOpenMessage={() => setCurrentTab('messages')}
              />
            ) : (
              <SeekerDashboard onSelectJob={(job) => setSelectedJob(job)} />
            )
          ) : (
            <LandingPage
              onSearch={handleLandingSearch}
              onSelectRole={handleSelectRole}
            />
          )
        )}

        {currentTab === 'jobs' && (
          <JobSearchPage
            initialKeyword={searchParams.keyword}
            initialLocation={searchParams.location}
            initialCategory={searchParams.category}
            onSelectJob={(job) => setSelectedJob(job)}
          />
        )}

        {currentTab === 'dashboard' && (
          activeRoleMode === 'employer' ? (
            <EmployerDashboard
              onOpenCreateJob={() => setShowCreateJob(true)}
              onOpenMessage={() => setCurrentTab('messages')}
            />
          ) : (
            <SeekerDashboard onSelectJob={(job) => setSelectedJob(job)} />
          )
        )}

        {currentTab === 'profile' && <ProfileView />}

        {currentTab === 'messages' && <MessagingView />}

        {currentTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-8 px-4 text-center text-xs text-slate-500">
        <p>© 2026 WorkBridge AI V1 • Work for Everyone. Opportunity Everywhere.</p>
      </footer>

      {/* Modals & Wizards */}
      {showOnboarding && <OnboardingWizard onClose={() => setShowOnboarding(false)} />}

      {showCreateJob && (
        <CreateJobModal
          onClose={() => setShowCreateJob(false)}
          onJobCreated={(newJob) => {
            DEMO_JOBS.unshift(newJob);
            setCurrentTab('jobs');
          }}
        />
      )}

      {selectedJob && (
        <JobDetailsModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApplySuccess={() => setCurrentTab('dashboard')}
        />
      )}

      {/* Auth Sign-In Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Sign In to WorkBridge AI</h3>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 tracking-wider mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={e => setAuthEmail(e.target.value)}
                  placeholder="e.g. rahul.s@workbridge.ai"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>

              <p className="text-xs text-slate-500">
                Demo emails: <code className="text-indigo-400">rahul.s@workbridge.ai</code> or <code className="text-indigo-400">priya.patel@workbridge.ai</code>
              </p>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all text-sm shadow-lg shadow-indigo-600/20"
              >
                Continue to Platform
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating AI Assistant Widget */}
      <WorkBridgeAssistantWidget />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
