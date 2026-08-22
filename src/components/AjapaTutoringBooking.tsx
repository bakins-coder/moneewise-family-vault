import React, { useState } from 'react';
import { TutoringBooking } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Calendar, 
  Clock, 
  Video, 
  PhoneCall, 
  Sparkles, 
  CheckCircle2, 
  PlusCircle, 
  UserCheck, 
  Lock, 
  Crown,
  BookOpen,
  Award,
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface AjapaTutoringBookingProps {
  childAge?: number;
  childName?: string;
  isParentMode?: boolean;
}

export const AjapaTutoringBooking: React.FC<AjapaTutoringBookingProps> = ({
  childAge = 8,
  childName = 'Explorer',
  isParentMode = false
}) => {
  const mascotName = getMascotName(childAge);

  const [bookings, setBookings] = useState<TutoringBooking[]>([
    {
      id: 'tb-1',
      type: 'live_tutoring',
      subject: 'Savings Shell Strategy & 5 Jars Masterclass',
      tutorName: `${mascotName} & Coach Sarah`,
      tutorRole: 'Certified AjapasWorld Financial Coach',
      tutorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      date: '2026-08-01',
      timeSlot: '04:00 PM - 04:45 PM',
      status: 'Confirmed',
      isPaidTier: true,
      notes: 'Focusing on setting up a 45% automated shell rule for summer chore earnings.',
      meetingLink: 'https://ajapasworld.com/live/tutoring-room-8921'
    },
    {
      id: 'tb-2',
      type: 'followup_call',
      subject: 'Weekly Progress Check-In Call by Ajapa',
      tutorName: `${mascotName} AI Voice Assistant`,
      tutorRole: 'MoneeWise Automated Follow-Up Mascot',
      tutorAvatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80',
      date: '2026-08-05',
      timeSlot: '05:30 PM (10 min call)',
      status: 'Confirmed',
      isPaidTier: true,
      notes: 'Ajapa will call up to ask how much allowance was added to the Savings Shell this week!',
      reminderSent: true
    }
  ]);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingType, setBookingType] = useState<'live_tutoring' | 'followup_call'>('live_tutoring');
  const [selectedSubject, setSelectedSubject] = useState('5 Jars & Budgeting Basics');
  const [selectedDate, setSelectedDate] = useState('2026-08-08');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('04:00 PM - 04:45 PM');
  const [bookingNotes, setBookingNotes] = useState('');
  const [showPaidSuccessToast, setShowPaidSuccessToast] = useState(false);

  const subjects = [
    '5 Jars & Budgeting Basics',
    'Needs vs Wants & Smart Shopping',
    'Teen Entrepreneurship & Venture Stand',
    'Investing 101 & Compound Growth',
    'Bank Account & Card Management'
  ];

  const timeSlots = [
    '10:00 AM - 10:45 AM',
    '02:00 PM - 02:45 PM',
    '04:00 PM - 04:45 PM',
    '05:30 PM - 06:15 PM'
  ];

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const newBooking: TutoringBooking = {
      id: `tb-${Date.now()}`,
      type: bookingType,
      subject: selectedSubject,
      tutorName: bookingType === 'followup_call' ? `${mascotName} AI Follow-Up` : `${mascotName} & Master Coach`,
      tutorRole: bookingType === 'followup_call' ? 'Automated Voice Check-In' : '1-on-1 Certified Tutor',
      tutorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      status: 'Confirmed',
      isPaidTier: true,
      notes: bookingNotes || 'Custom requested session for money coaching.',
      meetingLink: 'https://ajapasworld.com/live/tutoring-room-custom'
    };

    setBookings(prev => [newBooking, ...prev]);
    setIsBookingModalOpen(false);
    setShowPaidSuccessToast(true);

    speakAjapaWisdom(`Your ${bookingType === 'followup_call' ? 'follow-up check-in call' : 'direct 1-on-1 tutoring session'} with ${mascotName} is booked for ${selectedDate} at ${selectedTimeSlot}!`);

    setTimeout(() => setShowPaidSuccessToast(false), 5000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Top Banner with Paid Tier Badge */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-amber-300">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Crown className="w-64 h-64 text-white" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-amber-300 text-amber-950 font-black text-xs px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-2xs">
                <Crown className="w-3.5 h-3.5 fill-amber-950" />
                <span>Ajapa Premium Feature</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md">
                1-on-1 Tutoring & Follow-Up Calls
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Direct Tutoring & Ajapa Follow-Up Calls
            </h1>
            <p className="text-xs sm:text-sm text-amber-100 font-medium leading-relaxed">
              Book live 1-on-1 financial tutoring sessions with certified coaches or schedule automated follow-up check-in calls from {mascotName} to keep your Savings Shell goals on track!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsBookingModalOpen(true)}
            className="bg-white text-rose-800 hover:bg-amber-50 font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-[0_6px_0_0_#cbd5e1] border-2 border-slate-200 active:translate-y-[3px] active:shadow-[0_2px_0_0_#cbd5e1] transition-all cursor-pointer flex items-center gap-2 shrink-0 self-start md:self-auto"
          >
            <PlusCircle className="w-5 h-5 text-rose-600" />
            <span>Book New Tutoring / Call</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {showPaidSuccessToast && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-between shadow-lg border-2 border-emerald-300 animate-bounce">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Booking confirmed! Calendar invite and reminder set for Ajapa Premium Tutoring.</span>
          </div>
          <button type="button" onClick={() => setShowPaidSuccessToast(false)} className="text-xs underline font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* 2 Feature Cards: Direct Live Tutoring vs Ajapa Follow-Up Calls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Live Tutoring Card */}
        <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-100 text-amber-900 rounded-2xl">
                <Video className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">1-on-1 Live Tutoring</h3>
                <p className="text-xs text-slate-500 font-medium">45 min interactive video session with certified coach</p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
              Live Video
            </span>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Tailored curriculum based on age & current Jar savings</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Parent co-attendance or recorded session playback</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Earns +50 Ajapa Shell Points upon completion</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => {
              setBookingType('live_tutoring');
              setIsBookingModalOpen(true);
            }}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 rounded-2xl shadow-[0_4px_0_0_#020617] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Schedule 1-on-1 Tutoring Day & Time</span>
          </button>
        </div>

        {/* Ajapa Follow-Up Calls Card */}
        <div className="bg-white rounded-3xl p-6 border-2 border-rose-200 shadow-sm space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-rose-100 text-rose-900 rounded-2xl">
                <PhoneCall className="w-6 h-6 text-rose-700" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">Ajapa Follow-Up Check-In Calls</h3>
                <p className="text-xs text-slate-500 font-medium">Automated weekly voice call to check on progress</p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full">
              Voice Call
            </span>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Ajapa calls to ask about completed chores & allowance</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Natural voice encouragement for savings discipline</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Parent notification & audio summary log sent to dashboard</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => {
              setBookingType('followup_call');
              setIsBookingModalOpen(true);
            }}
            className="w-full bg-rose-600 hover:bg-rose-500 text-white font-black text-xs py-3 rounded-2xl shadow-[0_4px_0_0_#9f1239] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Set Up Weekly Ajapa Call Slot</span>
          </button>
        </div>

      </div>

      {/* Bookings List Section */}
      <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-600" />
            <h2 className="font-black text-slate-900 text-lg">Your Booked Sessions & Calls</h2>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {bookings.length} Scheduled
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:border-amber-300 transition-all"
            >
              <div className="flex items-start gap-3.5">
                <img
                  src={booking.tutorAvatar}
                  alt={booking.tutorName}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-300 shrink-0 shadow-xs"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      booking.type === 'followup_call' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {booking.type === 'followup_call' ? '📞 Ajapa Check-In Call' : '📹 1-on-1 Tutoring'}
                    </span>
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 text-sm sm:text-base">{booking.subject}</h3>
                  <p className="text-xs text-slate-500 font-medium">With {booking.tutorName} ({booking.tutorRole})</p>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 font-semibold pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      {booking.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-rose-600" />
                      {booking.timeSlot}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                {booking.meetingLink && booking.type === 'live_tutoring' && (
                  <a
                    href={booking.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Video className="w-4 h-4" />
                    <span>Join Room</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    speakAjapaWisdom(`Your session for ${booking.subject} is scheduled on ${booking.date} at ${booking.timeSlot}. Prepare your 5 Jars questions!`);
                  }}
                  className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs px-3.5 py-2.5 rounded-xl cursor-pointer"
                >
                  Listen Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING MODAL */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-300 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  MoneeWise Paid Feature
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">Book Tutoring / Ajapa Call</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateBooking} className="space-y-4">
              
              {/* Type selector */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1.5 uppercase">
                  Select Session Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingType('live_tutoring')}
                    className={`p-3 rounded-2xl border-2 text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      bookingType === 'live_tutoring'
                        ? 'border-amber-500 bg-amber-50 text-amber-950 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Video className="w-4 h-4 text-amber-600" />
                    <span>1-on-1 Tutoring</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setBookingType('followup_call')}
                    className={`p-3 rounded-2xl border-2 text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      bookingType === 'followup_call'
                        ? 'border-rose-500 bg-rose-50 text-rose-950 shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <PhoneCall className="w-4 h-4 text-rose-600" />
                    <span>Ajapa Check-In Call</span>
                  </button>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Subject Focus
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-bold outline-none"
                >
                  {subjects.map((sub, i) => (
                    <option key={i} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Time Slot
                  </label>
                  <select
                    value={selectedTimeSlot}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                  >
                    {timeSlots.map((ts, idx) => (
                      <option key={idx} value={ts}>{ts}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Notes for Ajapa / Tutor (Optional)
                </label>
                <textarea
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="What specific questions or goal would you like to discuss?"
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-900 outline-none h-20"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs rounded-xl shadow-[0_4px_0_0_#b45309] border-b-2 border-amber-600 active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Crown className="w-4 h-4 fill-amber-950" />
                  <span>Confirm Premium Booking</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
