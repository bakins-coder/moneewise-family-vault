import React, { useState, useEffect, useRef } from 'react';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  Sparkles, 
  X, 
  Bot, 
  User, 
  Brain,
  HelpCircle,
  Lightbulb,
  Radio
} from 'lucide-react';

interface AjapaVoiceConversationModalProps {
  isOpen: boolean;
  onClose: () => void;
  childAge?: number;
  childName?: string;
  totalBalance?: number;
}

interface ChatMessage {
  id: string;
  sender: 'ajapa' | 'user';
  text: string;
  timestamp: string;
}

export const AjapaVoiceConversationModal: React.FC<AjapaVoiceConversationModalProps> = ({
  isOpen,
  onClose,
  childAge = 8,
  childName = 'Explorer',
  totalBalance = 48.50
}) => {
  const mascotName = getMascotName(childAge);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);
  const [avatarState, setAvatarState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');

  const recognitionRef = useRef<any>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ajapa',
      text: `Hello ${childName}! I am ${mascotName}, your money turtle guide. You can speak to me or type any question about saving, buying needs vs wants, or your Savings Shell! What's on your mind today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Initialize Web Speech API for voice recognition if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
          setAvatarState('listening');
        };

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            handleUserMessage(transcript);
          }
        };

        recognition.onerror = (event: any) => {
          console.log('Speech recognition error:', event.error);
          setIsListening(false);
          setAvatarState('idle');
        };

        recognition.onend = () => {
          setIsListening(false);
          if (avatarState === 'listening') {
            setAvatarState('idle');
          }
        };

        recognitionRef.current = recognition;
      } else {
        setSpeechSupported(false);
      }
    }
  }, []);

  if (!isOpen) return null;

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      setAvatarState('idle');
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          console.error(e);
        }
      } else {
        alert('Voice input is not supported in this browser. Please type your message below!');
      }
    }
  };

  const generateAjapaReply = (userQuery: string): string => {
    const q = userQuery.toLowerCase();
    
    if (q.includes('save') || q.includes('saving') || q.includes('shell')) {
      return `Great question about saving! Always remember the 45% rule: whenever you earn money, put 45% straight into your Savings Shell before spending. That way, your future dreams stay protected!`;
    }
    if (q.includes('want') || q.includes('need') || q.includes('buy')) {
      return `Before buying, ask my 3 Golden Questions: 1) Is it a Need or a Want? 2) Can I afford it with my Spend Jar? 3) Can I wait 24 hours? If it's a Want, waiting 24 hours saves you from impulse buys!`;
    }
    if (q.includes('allowance') || q.includes('chore') || q.includes('earn')) {
      return `Earning allowance builds your financial muscle! Check out our 5 Kids Earning Ventures like lemonade stands or car washing, or complete your weekly household missions!`;
    }
    if (q.includes('tutoring') || q.includes('lesson') || q.includes('coach')) {
      return `You can book 1-on-1 tutoring or schedule automated follow-up calls with me in the Direct Tutoring Hub! I can call you every week to check on your Savings Shell goal progress!`;
    }
    if (q.includes('market') || q.includes('sell') || q.includes('service')) {
      return `You can list your crafts or virtual assistant services in the Teen Marketplace! Everything is protected by AjapasWorld parent safeguards so you can earn safely!`;
    }
    if (q.includes('bank') || q.includes('transfer')) {
      return `You can link participating accounts like Chase First Banking, Greenlight, or Revolut Junior in our Bank Transfer Hub and move your chore earnings right to your real card!`;
    }

    return `I hear you loud and clear, ${childName}! Every coin you earn is like a seed. Put it in your 5 Jars, keep learning with MoneeWise, and watch your money tree grow tall!`;
  };

  const handleUserMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setAvatarState('thinking');

    // Simulate thinking delay and speak response
    setTimeout(() => {
      const replyText = generateAjapaReply(text);
      const ajapaMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ajapa',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, ajapaMsg]);
      setAvatarState('speaking');
      setIsSpeaking(true);

      speakAjapaWisdom(replyText);

      setTimeout(() => {
        setIsSpeaking(false);
        setAvatarState('idle');
      }, 5000);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[88vh] max-h-[700px] flex flex-col shadow-2xl border-4 border-amber-400 overflow-hidden relative">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 text-white p-4 flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <MascotAvatar childAge={childAge} size="md" className="border-2 border-amber-200 shadow-md" />
              <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                avatarState === 'listening' ? 'bg-emerald-400 animate-ping' :
                avatarState === 'speaking' ? 'bg-amber-300 animate-bounce' : 'bg-emerald-500'
              }`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-lg text-white">Interactive Natural Language Voice Exchange</h2>
                <span className="bg-amber-300 text-amber-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase">
                  AI Voice Avatar
                </span>
              </div>
              <p className="text-xs text-amber-100 font-medium">
                Talk directly with {mascotName} about money, saving, and your goals!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Avatar Status Banner */}
        <div className="bg-amber-50 px-4 py-2 border-b border-amber-200/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-amber-900 text-xs font-bold">
            <Radio className={`w-4 h-4 ${avatarState === 'listening' ? 'text-emerald-600 animate-pulse' : 'text-amber-600'}`} />
            <span>
              Status: {
                avatarState === 'listening' ? '🎙️ Listening to you speak...' :
                avatarState === 'thinking' ? '🧠 Ajapa is thinking of wisdom...' :
                avatarState === 'speaking' ? '🗣️ Speaking in natural voice...' : '🟢 Ready for voice or text'
              }
            </span>
          </div>

          <span className="text-[11px] font-extrabold text-amber-800 bg-amber-200/60 px-2.5 py-0.5 rounded-full">
            Savings Shell: ${totalBalance.toFixed(2)}
          </span>
        </div>

        {/* Chat History Container */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ajapa' && (
                <MascotAvatar childAge={childAge} size="sm" className="shrink-0 mt-1 shadow-xs" />
              )}

              <div className={`max-w-[82%] rounded-2xl p-3.5 shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-rose-600 text-white rounded-tr-none font-medium'
                  : 'bg-white border-2 border-amber-200 text-slate-900 rounded-tl-none space-y-1'
              }`}>
                <div className="flex items-center justify-between gap-2 text-[10px] opacity-80 mb-0.5">
                  <span className="font-black uppercase">
                    {msg.sender === 'user' ? childName : mascotName}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">
                  {msg.text}
                </p>

                {msg.sender === 'ajapa' && (
                  <button
                    type="button"
                    onClick={() => speakAjapaWisdom(msg.text)}
                    className="mt-2 text-[10px] font-black text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-1 rounded-lg flex items-center gap-1 active:scale-95 cursor-pointer inline-flex"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>Replay Voice</span>
                  </button>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-rose-700 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-white border-t border-slate-200 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
          <span className="text-[10px] font-black text-slate-400 uppercase shrink-0">Ask {mascotName}:</span>
          {[
            'How do I save 45%?',
            'Needs vs Wants rule?',
            'Book Ajapa tutoring call',
            'Teen Marketplace help'
          ].map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleUserMessage(chip)}
              className="px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-[11px] rounded-full shrink-0 active:scale-95 transition-all cursor-pointer border border-amber-300"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Voice Microphone Controls & Text Input */}
        <div className="p-3 sm:p-4 bg-white border-t-2 border-amber-200 flex items-center gap-2 shrink-0">
          
          {/* Big Voice Mic Toggle Button */}
          <button
            type="button"
            onClick={toggleListening}
            className={`p-3.5 rounded-2xl font-black text-xs flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-[0_4px_0_0_#92400e] active:translate-y-[2px] active:shadow-none ${
              isListening
                ? 'bg-emerald-500 hover:bg-emerald-600 text-white animate-pulse'
                : 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-b-2 border-amber-600'
            }`}
            title={isListening ? 'Click to Stop Listening' : 'Click to Speak with Microphone'}
          >
            {isListening ? (
              <div className="flex items-center gap-1.5">
                <Mic className="w-5 h-5 animate-bounce" />
                <span className="hidden sm:inline">Listening...</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Mic className="w-5 h-5" />
                <span className="hidden sm:inline">Speak Voice</span>
              </div>
            )}
          </button>

          {/* Text Input Fallback */}
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUserMessage(inputQuery)}
            placeholder={`Ask ${mascotName} anything about money or tutoring...`}
            className="flex-1 bg-slate-100 border-2 border-slate-200 focus:border-amber-400 focus:bg-white rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 outline-none transition-all"
          />

          {/* Send Button */}
          <button
            type="button"
            onClick={() => handleUserMessage(inputQuery)}
            disabled={!inputQuery.trim()}
            className="p-3 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-2xl font-black shadow-[0_4px_0_0_#9f1239] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
