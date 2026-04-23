import { Calendar, Clock, CheckCircle2, CircleDollarSign, ArrowRight } from 'lucide-react';
import { Booking, Mentor, User as UserType } from '../types';
import { dataService } from '../services/dataService';
import { motion } from 'motion/react';

interface DashboardProps {
  user: UserType;
  bookings: Booking[];
  mentors: Mentor[];
  onNavigate: (view: 'marketplace' | 'dashboard') => void;
}

export default function Dashboard({ user, bookings, mentors, onNavigate }: DashboardProps) {
  const getMentor = (id: string) => mentors.find(m => m.id === id);
  const currentMentorProfile = mentors.find(m => m.id === user.id);

  if (user.role === 'mentor' && currentMentorProfile) {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Mentor Portal</h1>
          <p className="text-slate-500 font-medium tracking-tight">Manage your professional presence and verify your expertise.</p>
        </header>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <img 
                src={currentMentorProfile.avatar} 
                className="w-24 h-24 rounded-3xl object-cover mb-6 border-4 border-slate-50"
                alt={user.name}
              />
              <h3 className="text-xl font-bold text-slate-900">{user.name}</h3>
              <p className="text-sm font-medium text-slate-500 mb-6">{currentMentorProfile.title} at {currentMentorProfile.company}</p>
              
              <div className="space-y-4 pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    currentMentorProfile.verificationStatus === 'verified' ? 'bg-green-100 text-green-600' :
                    currentMentorProfile.verificationStatus === 'pending' ? 'bg-orange-100 text-orange-600' :
                    currentMentorProfile.verificationStatus === 'rejected' ? 'bg-red-100 text-red-600' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {currentMentorProfile.verificationStatus}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
              <h4 className="text-lg font-bold mb-2">Earnings</h4>
              <p className="text-3xl font-black">$0.00</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">Total Realized</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-8">
            <section className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500" />
                Trust & Verification
              </h2>

              {currentMentorProfile.verificationStatus === 'unverified' || currentMentorProfile.verificationStatus === 'rejected' ? (
                <div className="space-y-6">
                  <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-blue-900 text-sm font-medium leading-relaxed">
                      To start accepting students, you must verify your identity and credentials. 
                      Upload a professional certification, LinkedIn PDF, or ID.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Upload Credentials</span>
                      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center hover:border-blue-400 transition-colors cursor-pointer group">
                        <ArrowRight className="w-10 h-10 text-slate-200 group-hover:text-blue-400 mx-auto mb-4" />
                        <p className="text-sm font-bold text-slate-500">Drag & drop files or click to select</p>
                        <p className="text-[10px] text-slate-400 mt-2">PDF, PNG, JPG accepted (Max 5MB)</p>
                      </div>
                    </label>

                    <button 
                      onClick={() => dataService.submitVerification(user.id, '#')}
                      className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-slate-800 transition-all"
                    >
                      Submit for Review
                    </button>
                  </div>
                </div>
              ) : currentMentorProfile.verificationStatus === 'pending' ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Review in Progress</h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto">
                    The admin team is currently reviewing your documentation. This usually takes 24-48 business hours.
                  </p>
                </div>
              ) : (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-green-50 text-green-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Profile Verified</h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto">
                    Congratulations! You are now a certified ExpertBridge mentor. Mentees can now book sessions with you.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    );
  }

  // Mentee View (Existing)
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">My Sessions</h1>
        <p className="text-slate-500 font-medium">Manage your learning journey and upcoming bookings.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Stats */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Sessions</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{bookings.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4">
              <CircleDollarSign className="w-6 h-6" />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Investment</p>
            <p className="text-3xl font-black text-slate-900 mt-1">
              ${bookings.reduce((acc, curr) => acc + (getMentor(curr.mentorId)?.hourlyRate || 0), 0)}
            </p>
          </div>
        </div>

        {/* Bookings List */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            Upcoming Bookings
            <span className="bg-blue-100 text-blue-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">Active</span>
          </h2>
          
          {bookings.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center">
              <p className="text-slate-400 font-bold">No bookings found yet.</p>
              <button 
                onClick={() => onNavigate('marketplace')}
                className="text-blue-600 font-bold mt-4 uppercase text-xs tracking-widest hover:underline"
              >
                Find a mentor
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, index) => {
                const mentor = getMentor(booking.mentorId);
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-6"
                  >
                    <img 
                      src={mentor?.avatar} 
                      className="w-16 h-16 rounded-2xl object-cover" 
                      alt={mentor?.name} 
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-black text-slate-900">{mentor?.name}</h3>
                          <p className="text-xs text-slate-500 font-medium">{mentor?.title}</p>
                        </div>
                        <div className="flex items-center gap-1.5 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                          <CheckCircle2 className="w-3 h-3" />
                          {booking.status}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 mt-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span className="text-sm font-bold text-slate-600">{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span className="text-sm font-bold text-slate-600">{booking.time}</span>
                        </div>
                      </div>
                    </div>
                    <button className="p-3 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all">
                      <ArrowRight className="w-5 h-5 rotate-45" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
