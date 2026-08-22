import React, { useState } from 'react';
import { CsrSubmission } from '../types';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Camera, 
  UploadCloud, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  CheckCircle2, 
  Coins, 
  Leaf, 
  BookOpen, 
  Users, 
  Clock,
  Image as ImageIcon
} from 'lucide-react';

interface CsrProofUploadHubProps {
  childAge?: number;
  childName?: string;
  onAwardShellPoints?: (points: number) => void;
}

export const CsrProofUploadHub: React.FC<CsrProofUploadHubProps> = ({
  childAge = 8,
  childName = 'Explorer',
  onAwardShellPoints
}) => {
  const mascotName = getMascotName(childAge);

  const [submissions, setSubmissions] = useState<CsrSubmission[]>([
    {
      id: 'csr-1',
      title: 'Neighborhood Park & Beach Cleanup Drive',
      category: 'Environment & Cleanup',
      hoursSpent: 3.5,
      description: 'Collected 4 bags of plastic waste and recyclables with friends at the local lakefront.',
      photoUrl: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80',
      shellPointsEarned: 150,
      status: 'Verified & Awarded',
      dateSubmitted: '2026-07-20',
      impactMetrics: '4kg Plastic Diverted • 3.5 CSR Hours',
      badgeAwardedTitle: 'Eco-Hero Guardian Badge'
    },
    {
      id: 'csr-2',
      title: 'Community Food Bank Canned Goods Drive',
      category: 'Food Drive & Hunger',
      hoursSpent: 2.0,
      description: 'Donated 15 pantry items purchased from my Giving Jar funds for local families.',
      photoUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80',
      shellPointsEarned: 100,
      status: 'Verified & Awarded',
      dateSubmitted: '2026-07-24',
      impactMetrics: '15 Meals Supported • Giving Jar Impact',
      badgeAwardedTitle: 'Generous Heart Badge'
    }
  ]);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CsrSubmission['category']>('Environment & Cleanup');
  const [hoursSpent, setHoursSpent] = useState('2.0');
  const [description, setDescription] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [showAwardToast, setShowAwardToast] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const pointsEarned = Math.round(parseFloat(hoursSpent) * 50);
    const newSub: CsrSubmission = {
      id: `csr-${Date.now()}`,
      title,
      category,
      hoursSpent: parseFloat(hoursSpent),
      description,
      photoUrl: previewImage || 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80',
      shellPointsEarned: pointsEarned,
      status: 'Verified & Awarded',
      dateSubmitted: new Date().toISOString().split('T')[0],
      impactMetrics: `${hoursSpent} CSR Hours • Shell Points Boosted`,
      badgeAwardedTitle: 'Ajapa Community CSR Star'
    };

    setSubmissions(prev => [newSub, ...prev]);
    setIsUploadModalOpen(false);
    setShowAwardToast(true);

    if (onAwardShellPoints) {
      onAwardShellPoints(pointsEarned);
    }

    speakAjapaWisdom(`Awesome CSR work, ${childName}! Your community service proof for ${title} has been verified! You earned ${pointsEarned} Ajapa Shell Points!`);

    setTitle('');
    setDescription('');
    setPreviewImage(null);

    setTimeout(() => setShowAwardToast(false), 5000);
  };

  const totalCsrHours = submissions.reduce((acc, item) => acc + item.hoursSpent, 0);
  const totalShellPoints = submissions.reduce((acc, item) => acc + item.shellPointsEarned, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border-2 border-emerald-300">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-300 text-emerald-950 font-black text-xs px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-2xs">
                <Leaf className="w-3.5 h-3.5 text-emerald-950" />
                <span>Ajapa CSR & Community Impact</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md">
                Earn Shell Points for Social Good
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Upload Social Proof of CSR & Community Service
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
              Showcase your acts of generosity, environmental cleanups, book drives, or elderly care! Upload photos and project summaries to earn verified **Ajapa Shell Points** and unlock special impact badges.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="bg-white text-emerald-900 hover:bg-emerald-50 font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-[0_6px_0_0_#cbd5e1] border-2 border-slate-200 active:translate-y-[3px] active:shadow-[0_2px_0_0_#cbd5e1] transition-all cursor-pointer flex items-center gap-2 shrink-0 self-start md:self-auto"
          >
            <Camera className="w-5 h-5 text-emerald-600" />
            <span>Upload CSR Proof Photo</span>
          </button>
        </div>
      </div>

      {/* Award Toast */}
      {showAwardToast && (
        <div className="bg-amber-400 text-amber-950 p-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-between shadow-lg border-2 border-amber-500 animate-bounce">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 fill-amber-950" />
            <span>CSR Proof Verified! +100 Ajapa Shell Points & Community Badge added to your profile!</span>
          </div>
          <button type="button" onClick={() => setShowAwardToast(false)} className="text-xs underline font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border-2 border-emerald-200 shadow-2xs flex items-center gap-4">
          <div className="p-3.5 bg-emerald-100 text-emerald-700 rounded-2xl shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase">Total CSR Hours</span>
            <p className="text-2xl font-black text-slate-900">{totalCsrHours.toFixed(1)} Hours</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-amber-200 shadow-2xs flex items-center gap-4">
          <div className="p-3.5 bg-amber-100 text-amber-900 rounded-2xl shrink-0">
            <Coins className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase">Shell Points Earned</span>
            <p className="text-2xl font-black text-amber-600">+{totalShellPoints} Points</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-sky-200 shadow-2xs flex items-center gap-4">
          <div className="p-3.5 bg-sky-100 text-sky-700 rounded-2xl shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase">Community Status</span>
            <p className="text-2xl font-black text-sky-900">{submissions.length} Projects Done</p>
          </div>
        </div>
      </div>

      {/* Submissions Grid */}
      <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="font-black text-slate-900 text-lg flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-emerald-600" />
            <span>Verified Community CSR Proof Submissions</span>
          </h2>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {submissions.length} Verified Activities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="bg-slate-50 rounded-2xl border-2 border-slate-200 overflow-hidden flex flex-col justify-between hover:border-emerald-300 transition-all shadow-2xs"
            >
              <div className="relative h-44 w-full bg-slate-900">
                <img
                  src={sub.photoUrl}
                  alt={sub.title}
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <span className="absolute top-3 left-3 bg-emerald-500 text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow-2xs flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {sub.status}
                </span>

                <span className="absolute bottom-3 left-3 bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-full shadow-2xs flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 fill-amber-950" />
                  +{sub.shellPointsEarned} Shell Points
                </span>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase">
                    {sub.category}
                  </span>
                  <h3 className="font-black text-slate-900 text-base">{sub.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>{sub.impactMetrics}</span>
                  <button
                    type="button"
                    onClick={() => speakAjapaWisdom(`CSR Impact: ${sub.title}. ${sub.description}`)}
                    className="text-amber-800 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer"
                  >
                    Listen Story
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* UPLOAD MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-emerald-300 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  AjapasWorld Social Proof
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">Upload CSR Community Activity</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  CSR Project Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Tree Planting / Book Donation / Park Cleanup"
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-900 font-bold outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 font-bold"
                  >
                    <option value="Environment & Cleanup">Environment & Cleanup</option>
                    <option value="Food Drive & Hunger">Food Drive & Hunger</option>
                    <option value="Education & Book Donation">Education & Book Donation</option>
                    <option value="Elderly Support">Elderly Support</option>
                    <option value="Animal Welfare">Animal Welfare</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                    Hours Spent
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={hoursSpent}
                    onChange={(e) => setHoursSpent(e.target.value)}
                    className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Description of Impact
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What did you do and how did it help your community or environment?"
                  className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl p-3 text-xs text-slate-900 outline-none h-20"
                  required
                />
              </div>

              {/* Photo Proof Dropzone */}
              <div>
                <label className="block text-xs font-black text-slate-800 mb-1 uppercase">
                  Upload Photo Proof
                </label>
                <div className="border-2 border-dashed border-emerald-300 bg-emerald-50/50 rounded-2xl p-4 text-center cursor-pointer hover:bg-emerald-50 transition-all relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  {previewImage ? (
                    <div className="space-y-2">
                      <img src={previewImage} alt="CSR Proof" className="h-28 mx-auto rounded-xl object-cover shadow-xs" />
                      <p className="text-[11px] font-bold text-emerald-800">Click to change image</p>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-slate-600">
                      <UploadCloud className="w-8 h-8 text-emerald-600 mx-auto" />
                      <p className="text-xs font-bold text-slate-800">Drag & drop photo or click to select</p>
                      <p className="text-[10px] text-slate-400">PNG, JPG or WEBP up to 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow-[0_4px_0_0_#065f46] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Submit Proof for Shell Points</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
