import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Volume2, VolumeX, Bot, HelpCircle } from 'lucide-react';
import { speakAjapaWisdom, stopAjapaWisdom } from '../utils/textToSpeech';
import { MascotAvatar, getMascotName } from './MascotAvatar';

interface AjapaMascotWidgetProps {
  totalBalance: number;
  shellBalance: number;
  childAge?: number;
  enableVoice?: boolean;
}

export const AjapaMascotWidget: React.FC<AjapaMascotWidgetProps> = ({
  totalBalance,
  shellBalance,
  childAge = 8,
  enableVoice = true
}) => {
  const isYouth = childAge >= 13;
  const mascotName = getMascotName(childAge);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'model'; text: string }>>([
    {
      role: 'model',
      text: isYouth
        ? `Welcome! I'm Ajapa, your academic financial coach (13+ Youth). 🎓 Ask me about the 5 Jars, compound growth, budget allocation, or smart investing!`
        : `Hi there! I'm Ajapsi, your MoneeWise mascot guide! 🐢 Ask me anything about your 5 Jars, Savings Shell goals, or Needs vs Wants!`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakSpeech, setSpeakSpeech] = useState(enableVoice);

  const quickPrompts = [
    "How does the 45% Savings Shell work?",
    "Should I buy a new item or wait?",
    "What is the Emergency Fund Jar for?",
    "How do I earn more allowance coins?"
  ];

  const speakText = (text: string) => {
    if (!speakSpeech) return;
    speakAjapaWisdom(text);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMessage = { role: 'user' as const, text: query };
    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ajapa/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          childContext: {
            totalBalance,
            shellBalance,
            childAge
          },
          conversationHistory: messages
        })
      });

      const data = await res.json();
      const replyText = data.reply || `${mascotName} says: Remember to put 45% into your Patience Shell first! 🐢`;
      
      setMessages((prev) => [...prev, { role: 'model', text: replyText }]);
      speakText(replyText);
    } catch (err) {
      const fallback = `${mascotName} says: Every coin saved is a shield plate built! Keep filling your Savings Shell! 🐢✨`;
      setMessages((prev) => [...prev, { role: 'model', text: fallback }]);
      speakText(fallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Mascot Button */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        {!isOpen && (
          <div className="bg-white border-2 border-rose-500 rounded-2xl px-3 py-1.5 shadow-lg flex items-center gap-2 animate-bounce">
            <MascotAvatar childAge={childAge} size="sm" />
            <span className="text-xs font-extrabold text-slate-800">Ask {mascotName}!</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-rose-600 to-red-600 text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all border-2 border-white p-1"
          aria-label={`${mascotName} AI Coach`}
        >
          {isOpen ? <X className="w-6 h-6" /> : <MascotAvatar childAge={childAge} size="sm" />}
        </button>
      </div>

      {/* Mascot AI Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-22 right-5 z-50 w-[92vw] max-w-sm bg-white rounded-3xl shadow-2xl border border-rose-100 overflow-hidden flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
                <MascotAvatar childAge={childAge} size="sm" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  {mascotName} {isYouth ? 'Scholar AI' : 'Guide AI'}
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h3>
                <p className="text-[11px] text-rose-100">
                  {isYouth ? 'Youth Financial Coach (13+)' : 'Kids Financial Companion (0-12)'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSpeakSpeech(!speakSpeech)}
              className={`p-1.5 rounded-xl border transition-colors ${
                speakSpeech ? 'bg-white/20 border-white/40 text-amber-300' : 'bg-transparent border-transparent text-white/60'
              }`}
              title="Toggle Audio Voice"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="bg-rose-50/70 p-2 border-b border-rose-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-medium bg-white text-rose-700 border border-rose-200/80 hover:bg-rose-100 transition-colors shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <MascotAvatar childAge={childAge} size="sm" />
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-rose-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 shadow-2xs rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 items-center text-xs text-rose-600 font-medium">
                <MascotAvatar childAge={childAge} size="sm" />
                <span>{mascotName} is thinking...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`Ask ${mascotName} a money question...`}
              className="flex-1 text-xs px-3 py-2 bg-slate-100 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={loading || !input.trim()}
              className="p-2 bg-rose-600 text-white rounded-xl hover:bg-rose-700 disabled:opacity-40 transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
