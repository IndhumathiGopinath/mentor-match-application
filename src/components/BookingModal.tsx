import { X, Calendar as CalendarIcon, Clock, MessageSquare, Check, Sparkles } from 'lucide-react';
import { Mentor, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { format, addDays, startOfDay } from 'date-fns';
import { dataService } from '../services/dataService';

interface BookingModalProps {
  mentor: Mentor;
  user: User;
  onClose: () => void;
  onSuccess: () => void;
}

export default function BookingModal({ mentor, user, onClose, onSuccess }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(startOfDay(new Date()));
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
  const next7Days = [...Array(7)].map((_, i) => addDays(new Date(), i));

  const handleBooking = () => {
    if (!selectedTime) return;
    setIsBooking(true);
    
    // Simulate API call
    setTimeout(() => {
      dataService.createBooking({
        mentorId: mentor.id,
        menteeId: user.id,
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedTime,
        status: 'pending',
        notes
      });
      setIsBooking(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Book a Session</h2>
              <p className="text-slate-500 font-medium">with {mentor.name}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-slate-400" />
            </button>
          </div>

          {!isSuccess ? (
            <div className="space-y-8">
              {/* Date Selection */}
              <div>
                <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                  <CalendarIcon className="w-4 h-4" />
                  Select Date
                </label>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none">
                  {next7Days.map((date) => (
                    <button
                      key={date.toISOString()}
                      onClick={() => setSelectedDate(date)}
                      className={cn(
                        "flex flex-col items-center min-w-[70px] p-3 rounded-2xl border transition-all",
                        format(selectedDate, 'PP') === format(date, 'PP')
                          ? "bg-slate-900 border-slate-900 text-white shadow-lg"
                          : "bg-white border-slate-100 text-slate-600 hover:border-slate-200"
                      )}
                    >
                      <span className="text-[10px] font-black uppercase opacity-60">{format(date, 'EEE')}</span>
                      <span className="text-lg font-black mt-1">{format(date, 'dd')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                  <Clock className="w-4 h-4" />
                  Available Times
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "py-3 rounded-xl border text-sm font-bold transition-all",
                        selectedTime === time
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200"
                          : "bg-white border-slate-100 text-slate-600 hover:border-slate-200"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                  <MessageSquare className="w-4 h-4" />
                  Topics to Discuss
                </label>
                <textarea
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium h-24 resize-none"
                  placeholder="Tell your mentor what you want to work on..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Amount</p>
                  <p className="text-2xl font-black text-slate-900">${mentor.hourlyRate}</p>
                </div>
                <button
                  onClick={handleBooking}
                  disabled={!selectedTime || isBooking}
                  className={cn(
                    "px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3",
                    selectedTime && !isBooking
                      ? "bg-slate-900 text-white hover:bg-blue-600 shadow-xl shadow-slate-200"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  )}
                >
                  {isBooking ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <Check className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Booking Success!</h3>
              <p className="text-slate-500 font-medium max-w-[280px]">
                Your session with {mentor.name} has been scheduled.
              </p>
              <div className="mt-8 flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-wider">AI Notification Sent</span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Utility class helper
import { cn } from '../lib/utils';
