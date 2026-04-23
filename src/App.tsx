/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import MentorCard from './components/MentorCard';
import BookingModal from './components/BookingModal';
import Dashboard from './components/Dashboard';
import { Mentor, Booking, User } from './types';
import { dataService } from './services/dataService';
import { getSmartRecommendations } from './services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Users, Trophy, Sparkles } from 'lucide-react';

import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(dataService.getCurrentUser());
  const [mentors, setMentors] = useState<Mentor[]>(dataService.getMentors());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [view, setView] = useState<'marketplace' | 'dashboard' | 'resources' | 'admin'>('marketplace');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [recommendedIds, setRecommendedIds] = useState<string[]>([]);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(150);
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);

  useEffect(() => {
    setBookings(dataService.getBookings());
    setMentors(dataService.getMentors());
  }, [currentUser, view]);

  // AI-Powered Smart Search
  useEffect(() => {
    if (searchQuery.trim().length > 2) {
      const timer = setTimeout(async () => {
        setIsAIProcessing(true);
        try {
          const ids = await getSmartRecommendations(searchQuery, mentors);
          setRecommendedIds(ids);
        } finally {
          setIsAIProcessing(false);
        }
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setRecommendedIds([]);
    }
  }, [searchQuery, mentors]);

  const filteredMentors = useMemo(() => {
    let result = mentors.filter(m => m.verificationStatus === 'verified');

    // AI recommendation sort if active
    if (recommendedIds.length > 0) {
      result = [...result].sort((a, b) => {
        const indexA = recommendedIds.indexOf(a.id);
        const indexB = recommendedIds.indexOf(b.id);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });
    } else if (searchQuery) {
      result = result.filter(m => 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        m.company.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(m => m.skills.includes(selectedCategory));
    }

    result = result.filter(m => m.hourlyRate <= maxPrice);

    if (selectedExpertise.length > 0) {
      result = result.filter(m => 
        selectedExpertise.some(exp => m.skills.includes(exp))
      );
    }

    return result;
  }, [mentors, selectedCategory, searchQuery, recommendedIds, maxPrice, selectedExpertise]);

  const handleBookingClick = (mentor: Mentor) => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setSelectedMentor(mentor);
    }
  };

  const handleLogout = () => {
    dataService.logout();
    setCurrentUser(null);
    setView('marketplace');
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar 
        user={currentUser} 
        onNavigate={(v: any) => setView(v)} 
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {view === 'marketplace' ? (
            <motion.div
              key="marketplace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Hero Section */}
              <section className="py-20 flex flex-col items-center text-center">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-8"
                >
                  <Sparkles className="w-4 h-4 fill-current" />
                  <span className="text-[10px] font-black uppercase tracking-widest">The Future of Continuous Learning</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] max-w-4xl"
                >
                  Expert Guidance <br />
                  <span className="text-blue-600">On Demand.</span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-8 text-xl text-gray-500 font-medium max-w-2xl leading-relaxed"
                >
                  Connect with industry leaders from Google, Netflix, and Stripe. 
                  Book 1-on-1 sessions to accelerate your career.
                </motion.p>

                {!currentUser && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="mt-10 flex gap-4"
                  >
                    <button 
                      onClick={() => setIsAuthModalOpen(true)}
                      className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
                    >
                      Find a Mentor
                    </button>
                    <button 
                      onClick={() => setIsAuthModalOpen(true)}
                      className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all"
                    >
                      Join as Mentor
                    </button>
                  </motion.div>
                )}

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-12 flex flex-wrap justify-center gap-12"
                >
                  {[
                    { icon: Globe, label: "Global Reach", sub: "15+ Countries" },
                    { icon: Users, label: "Network", sub: "2k+ Mentors" },
                    { icon: Trophy, label: "Excellence", sub: "99% Satisfaction" }
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                        <stat.icon className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-black text-gray-900 leading-none">{stat.label}</p>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">{stat.sub}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </section>

              {/* Browse Section */}
              <section className="pb-32 flex flex-col md:flex-row gap-10">
                <aside className="w-full md:w-[260px] flex flex-col gap-8">
                  <div>
                    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-4">Search Architecture</h3>
                    <FilterBar 
                      onSearch={setSearchQuery} 
                      onCategoryChange={setSelectedCategory}
                      selectedCategory={selectedCategory}
                    />
                  </div>
                  
                  <div>
                    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-4">Expertise Filter</h3>
                    <div className="space-y-1">
                      {['Spring Boot', 'Angular', 'MySQL', 'Microservices', 'System Design'].map(filter => (
                        <label key={filter} className="flex justify-between items-center py-2 border-b border-slate-100 text-sm text-slate-600 cursor-pointer group">
                          <span className="group-hover:text-slate-900 transition-colors">{filter}</span>
                          <input 
                            type="checkbox" 
                            className="rounded border-slate-200 text-blue-500 focus:ring-blue-500" 
                            checked={selectedExpertise.includes(filter)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedExpertise([...selectedExpertise, filter]);
                              } else {
                                setSelectedExpertise(selectedExpertise.filter(i => i !== filter));
                              }
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-4">Price Range</h3>
                    <div className="space-y-4">
                      <input 
                        type="range" 
                        min="0" 
                        max="200" 
                        step="10"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      />
                      <div className="flex justify-between text-[12px] text-slate-500 font-bold">
                        <span>$0/hr</span>
                        <span className="text-blue-600">Up to ${maxPrice}/hr</span>
                      </div>
                    </div>
                  </div>
                </aside>

                <div className="flex-1">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Enterprise-Grade Mentors</h1>
                      <p className="text-slate-500 text-base mt-1">{filteredMentors.length} Java & Angular experts available for booking today.</p>
                    </div>
                    <div className="text-sm text-slate-500">
                      Sort by: <span className="font-semibold text-slate-900">Recommended</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredMentors.map((mentor) => (
                      <MentorCard 
                        key={mentor.id} 
                        mentor={mentor} 
                        onClick={handleBookingClick}
                      />
                    ))}
                  </div>

                  {filteredMentors.length === 0 && (
                    <div className="py-20 text-center">
                      <p className="text-gray-400 font-bold text-lg">No mentors found matching your search.</p>
                    </div>
                  )}
                </div>
              </section>
            </motion.div>
          ) : view === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {currentUser ? (
                <Dashboard user={currentUser} bookings={bookings} mentors={mentors} onNavigate={(v: any) => setView(v)} />
              ) : (
                <div className="py-20 text-center">
                  <h2 className="text-2xl font-bold text-slate-400">Please login to view your dashboard.</h2>
                </div>
              )}
            </motion.div>
          ) : view === 'admin' ? (
            <motion.div
              key="admin"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <AdminDashboard />
            </motion.div>
          ) : (
            <motion.div
              key="resources"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="py-20 text-center"
            >
              <div className="max-w-2xl mx-auto bg-white border border-slate-100 p-12 rounded-3xl shadow-sm">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4">Enterprise Resources</h2>
                <p className="text-slate-500 font-medium leading-relaxed mb-8">
                  The resources portal for Java and Angular development is currently being finalized. 
                  Check back soon for curated learning paths and technical whitepapers.
                </p>
                <button 
                  onClick={() => setView('marketplace')}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-blue-600 transition-all"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Globe className="text-gray-400 w-5 h-5" />
            <span className="text-sm font-black tracking-tighter text-gray-400">
              MENTOR<span className="">MATCH</span> © 2026
            </span>
          </div>
          <div className="flex gap-8">
            {['Terms', 'Privacy', 'Cookie Policy', 'Support'].map(link => (
              <a href="#" key={link} className="text-xs font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
          setIsAuthModalOpen(false);
          // If we were trying to book, opening the modal is handled by handleBookingClick
        }}
      />

      <AnimatePresence>
        {selectedMentor && currentUser && (
          <BookingModal 
            mentor={selectedMentor} 
            user={currentUser}
            onClose={() => setSelectedMentor(null)}
            onSuccess={() => {
              setBookings(dataService.getBookings());
              setSelectedMentor(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
