import React from 'react';
import { Star, Shield, Briefcase, Award, Clock } from 'lucide-react';
import { Mentor } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface MentorCardProps {
  mentor: Mentor;
  onClick: (mentor: Mentor) => void;
  key?: React.Key;
}

export default function MentorCard({ mentor, onClick }: MentorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-200 flex flex-col justify-between cursor-pointer"
      onClick={() => onClick(mentor)}
    >
      <div>
        <div className="flex items-start gap-4 mb-4">
          <img
            src={mentor.avatar}
            alt={mentor.name}
            className="w-16 h-16 rounded-xl object-cover bg-slate-100"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h4 className="text-[18px] font-semibold text-slate-900">{mentor.name}</h4>
              <div className="text-sm font-bold text-slate-900">${mentor.hourlyRate}/hr</div>
            </div>
            <p className="text-[13px] text-slate-500 mt-0.5 font-medium">{mentor.title} @ {mentor.company}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {mentor.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 bg-blue-50 text-blue-700 text-[11px] font-medium rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="pt-5 mt-5 border-t border-slate-100 mb-5 text-left">
          <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">About</h5>
          <p className="text-sm text-slate-600 leading-relaxed">
            {mentor.bio}
          </p>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[11px] font-semibold text-slate-500">
            Available {mentor.availability.map(day => day.slice(0, 3)).join(', ')}
          </span>
        </div>
      </div>

      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
      >
        Book Discovery Session
      </motion.button>
    </motion.div>
  );
}
