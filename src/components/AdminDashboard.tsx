import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Check, X, FileText, ExternalLink, Mail, Clock } from 'lucide-react';
import { dataService } from '../services/dataService';
import { Mentor } from '../types';

export default function AdminDashboard() {
  const [pendingMentors, setPendingMentors] = useState<Mentor[]>([]);

  useEffect(() => {
    setPendingMentors(dataService.getPendingMentors());
  }, []);

  const handleVerify = (id: string, status: 'verified' | 'rejected') => {
    dataService.verifyMentor(id, status);
    setPendingMentors(dataService.getPendingMentors());
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Control Panel</h1>
        </div>
        <p className="text-slate-500 font-medium">Verify documents and approve professional mentors for the platform.</p>
      </header>

      <div className="grid gap-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
          Verification Queue
          <span className="bg-orange-100 text-orange-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">
            {pendingMentors.length} Pending
          </span>
        </h2>

        {pendingMentors.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center">
            <Check className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400 font-bold">Queue is empty. All mentors are verified.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingMentors.map((mentor) => (
              <motion.div
                key={mentor.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4">
                  <img 
                    src={mentor.avatar} 
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-100" 
                    alt={mentor.name} 
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">{mentor.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <Mail className="w-3 h-3" />
                         mentor@example.com
                      </div>
                      <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">
                        {mentor.title}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl">
                  <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
                    <FileText className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Verification Doc</p>
                    <a 
                      href={mentor.verificationDocumentUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      View Documents <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleVerify(mentor.id, 'rejected')}
                    className="flex-1 md:flex-none px-6 py-3 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" /> Reject
                  </button>
                  <button 
                    onClick={() => handleVerify(mentor.id, 'verified')}
                    className="flex-1 md:flex-none px-6 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" /> Approve
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
