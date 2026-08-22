import React, { useState } from 'react';
import { CommunityStory } from '../types';
import { 
  Camera, 
  Heart, 
  Sparkles, 
  Award, 
  Plus, 
  X, 
  MessageSquare,
  Share2
} from 'lucide-react';

interface ImpactStoriesProps {
  stories: CommunityStory[];
  onAddStory: (story: CommunityStory) => void;
}

export const ImpactStories: React.FC<ImpactStoriesProps> = ({
  stories,
  onAddStory
}) => {
  const [isPosting, setIsPosting] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [role, setRole] = useState<'Child' | 'Parent'>('Child');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<CommunityStory['category']>('Goal Reached');

  const handlePostStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !authorName) return;

    const newStory: CommunityStory = {
      id: `story-${Date.now()}`,
      authorName,
      role,
      avatar: role === 'Child' ? '🐢' : '👩',
      title,
      content,
      category,
      likes: 1,
      date: 'Just now',
      badgeAwarded: 'Super Saver'
    };

    onAddStory(newStory);
    setTitle('');
    setContent('');
    setAuthorName('');
    setIsPosting(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-amber-200" />
            <h1 className="text-2xl font-extrabold tracking-tight">MoneeWise Family Impact Stories</h1>
          </div>
          <p className="text-xs text-pink-100 mt-1 max-w-xl">
            "Share photos and stories of micro-businesses, chore milestones, and Giving Jar impact activities to earn Community Badges and Impact Certificates!"
          </p>
        </div>

        <button
          onClick={() => setIsPosting(true)}
          className="flex items-center gap-2 bg-white text-rose-700 hover:bg-rose-50 px-4 py-2.5 rounded-2xl font-bold text-xs shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Share Story</span>
        </button>
      </div>

      {/* Stories Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div
            key={story.id}
            className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-rose-100 flex items-center justify-center text-xl">
                    {story.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs">{story.authorName}</h3>
                    <span className="text-[10px] text-slate-400 font-semibold">{story.role} • {story.date}</span>
                  </div>
                </div>

                <span className="text-[10px] font-extrabold bg-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full">
                  {story.category}
                </span>
              </div>

              <h4 className="font-extrabold text-slate-900 text-base">{story.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{story.content}</p>

              {story.badgeAwarded && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-200 text-[11px] font-bold text-amber-900">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>Awarded Badge: {story.badgeAwarded}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
              <button className="flex items-center gap-1.5 text-rose-600 hover:text-rose-700">
                <Heart className="w-4 h-4 fill-rose-600" />
                <span>{story.likes} Inspiration Hearts</span>
              </button>

              <button className="flex items-center gap-1 text-slate-500 hover:text-slate-800">
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Story Modal */}
      {isPosting && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 text-base">Post Your Family Milestone Story</h3>
              <button
                onClick={() => setIsPosting(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostStory} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Leo (Age 9)"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl font-medium"
                  >
                    <option value="Child">Child Explorer</option>
                    <option value="Parent">Parent Coach</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Story Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl font-medium"
                >
                  <option value="Goal Reached">Goal Reached (Savings Shell)</option>
                  <option value="Business Project">Micro-Business Project</option>
                  <option value="Chore Milestone">Chore Milestone</option>
                  <option value="Giving Back">Giving Back Impact</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Story Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. I bought my first book with my Savings Shell!"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tell us what happened!</label>
                <textarea
                  rows={3}
                  required
                  placeholder="I saved 45% of my chore money for 3 weeks..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl shadow-xs transition-all"
              >
                Publish Story & Earn Impact Badge 🎖️
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
