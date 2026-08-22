import React, { useState } from 'react';
import { LmsCourseModule, LmsLesson, Badge } from '../types';
import { LMS_COURSE_MODULES } from '../data/lmsData';
import { MascotAvatar, getMascotName } from './MascotAvatar';
import { speakAjapaWisdom } from '../utils/textToSpeech';
import { EarningQuestGame } from './EarningQuestGame';
import { AgeSegmentPillBar, AgeBandId } from './layout/AgeSegmentPillBar';
import { 
  Award, 
  CheckCircle2, 
  Lock, 
  Play, 
  BookOpen, 
  Sparkles, 
  Volume2, 
  ChevronRight, 
  HelpCircle, 
  ArrowLeft,
  GraduationCap,
  Trophy,
  Gamepad2,
  Tv,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LmsAcademyProps {
  childAge?: number;
  onOpenCertificate?: (badge: Badge) => void;
  selectedAgeBand?: AgeBandId;
  onSelectAgeBand?: (band: AgeBandId) => void;
}

export const LmsAcademy: React.FC<LmsAcademyProps> = ({
  childAge = 10,
  onOpenCertificate,
  selectedAgeBand = 'juniors',
  onSelectAgeBand
}) => {
  const [internalAgeBand, setInternalAgeBand] = useState<AgeBandId>(selectedAgeBand);
  const activeAgeBand = onSelectAgeBand ? selectedAgeBand : internalAgeBand;
  const handleBandChange = (band: AgeBandId) => {
    setInternalAgeBand(band);
    if (onSelectAgeBand) onSelectAgeBand(band);
  };

  const dynamicAge = activeAgeBand === 'kids' ? 7 : activeAgeBand === 'juniors' ? 10 : activeAgeBand === 'teens' ? 14 : 17;
  const mascotName = getMascotName(dynamicAge);

  const [modules, setModules] = useState<LmsCourseModule[]>(LMS_COURSE_MODULES);
  const [selectedLesson, setSelectedLesson] = useState<{ module: LmsCourseModule; lesson: LmsLesson } | null>(null);
  const [showQuestGame, setShowQuestGame] = useState(false);

  // Quiz active state
  const [activeQuizIndex, setActiveQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [quizId: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const handleOpenLesson = (module: LmsCourseModule, lesson: LmsLesson) => {
    setSelectedLesson({ module, lesson });
    setActiveQuizIndex(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
  };

  const handleSelectOption = (quizId: string, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [quizId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (!selectedLesson) return;
    const { module, lesson } = selectedLesson;

    let correctCount = 0;
    lesson.quizzes.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const total = lesson.quizzes.length;
    const scorePercentage = Math.round((correctCount / total) * 100);
    setQuizScore(scorePercentage);
    setQuizSubmitted(true);

    if (scorePercentage >= module.requiredScoreToPass) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      speakAjapaWisdom(`Outstanding score of ${scorePercentage}%! You passed ${lesson.title}!`);

      // Update local module completed state
      setModules(prevModules => 
        prevModules.map(m => {
          if (m.id === module.id) {
            const updatedLessons = m.lessons.map(l => 
              l.id === lesson.id ? { ...l, completed: true } : l
            );
            return { ...m, lessons: updatedLessons };
          }
          return m;
        })
      );
    } else {
      speakAjapaWisdom(`You scored ${scorePercentage}%. Review the wisdom tips and try again!`);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Age-Segment Quick Switch Pill Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-3xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-2 px-1">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Age-Segmented Curriculum Hubs</span>
          </span>
          <span className="text-[10px] font-bold text-slate-400">1-Tap Switch</span>
        </div>
        <AgeSegmentPillBar
          selectedAgeBand={activeAgeBand}
          onSelectAgeBand={handleBandChange}
          showDetails={true}
        />
      </div>

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-rose-900 via-purple-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-rose-700/50">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <span>🎓</span>
                <span>MoneeWise™ Progressive Academy</span>
              </span>
              <span className="bg-white/20 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                <span>Certification Curriculum</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black leading-tight">
              Master the 5-Jar System, Delayed Gratification & Investing
            </h1>
            <p className="text-xs sm:text-sm text-rose-100 font-medium leading-relaxed">
              Complete progressive levels, pass mastery quizzes with 80%+ score, and earn printable certified diplomas signed by Ajapa!
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold pt-1">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>4 Course Levels</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
                <Award className="w-4 h-4 text-emerald-300" />
                <span>80%+ Score Required</span>
              </div>
              <button
                type="button"
                onClick={() => setShowQuestGame(!showQuestGame)}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-3.5 py-1.5 rounded-xl font-black text-xs shadow-md border border-amber-200 flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <Gamepad2 className="w-4 h-4 text-slate-950" />
                <span>{showQuestGame ? 'Hide Earning Game' : 'Play Earning Quest Game 🎮'}</span>
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 text-center shrink-0 flex flex-col items-center gap-2">
            <MascotAvatar childAge={dynamicAge} size="xl" showBadge={true} />
            <span className="text-xs font-extrabold text-amber-200">
              {mascotName} LMS Academy Coach
            </span>
          </div>
        </div>
      </div>

      {showQuestGame && (
        <EarningQuestGame
          childAge={dynamicAge}
          onAwardCoins={(amt) => {
            speakAjapaWisdom(`Congratulations! You earned ${amt} coins in the Earning Quest!`);
          }}
          onClose={() => setShowQuestGame(false)}
        />
      )}

      {!selectedLesson ? (
        /* Course Curriculum Overview */
        <div className="space-y-6">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-rose-600" />
            <span>Structured Learning Modules ({activeAgeBand.toUpperCase()})</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((module) => {
              const completedCount = module.lessons.filter(l => l.completed).length;
              const totalLessons = module.lessons.length;
              const moduleProgress = Math.round((completedCount / totalLessons) * 100);

              return (
                <div 
                  key={module.id}
                  className={`bg-white rounded-3xl border shadow-md overflow-hidden transition-all duration-200 ${
                    module.unlocked ? 'border-slate-200 hover:shadow-lg' : 'border-slate-200 opacity-75'
                  }`}
                >
                  {/* Module Header */}
                  <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-xl border border-rose-100">
                          {module.level}
                        </span>
                        <span className="text-xs font-extrabold text-slate-500">
                          {module.targetAge}
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-slate-900">{module.title}</h3>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {module.description}
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shrink-0">
                      {module.icon}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-600">
                      Progress: {completedCount} / {totalLessons} Lessons
                    </span>
                    <span className="font-black text-rose-600">{moduleProgress}%</span>
                  </div>

                  {/* Lesson List */}
                  <div className="p-4 space-y-2">
                    {module.lessons.map((lesson, idx) => (
                      <div
                        key={lesson.id}
                        onClick={() => module.unlocked && handleOpenLesson(module, lesson)}
                        className={`p-3.5 rounded-2xl flex items-center justify-between gap-3 transition-all ${
                          !module.unlocked
                            ? 'bg-slate-50 text-slate-400 cursor-not-allowed'
                            : lesson.completed
                            ? 'bg-emerald-50/60 border border-emerald-200 hover:bg-emerald-50 text-emerald-950 cursor-pointer'
                            : 'bg-white border border-slate-200 hover:border-rose-400 hover:bg-rose-50/20 text-slate-800 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                            lesson.completed 
                              ? 'bg-emerald-500 text-white' 
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {lesson.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                          </div>
                          <div>
                            <h4 className="font-extrabold text-xs leading-snug">{lesson.title}</h4>
                            <p className="text-[10px] text-slate-500">{lesson.estimatedMinutes} mins • {lesson.quizzes.length} Quizzes</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                            +{lesson.shellPointsReward} Shell Pts
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Certificate Link if completed */}
                  {moduleProgress === 100 && onOpenCertificate && (
                    <div className="p-4 bg-amber-50 border-t border-amber-200 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          const mockBadge: Badge = {
                            id: `cert-${module.id}`,
                            title: `${module.title} Certified Master`,
                            subtitle: 'Official LMS Academy Diploma',
                            description: `Awarded for 100% completion of ${module.title}`,
                            icon: '🎓',
                            category: 'milestone',
                            unlocked: true,
                            unlockedDate: new Date().toISOString()
                          };
                          onOpenCertificate(mockBadge);
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-all"
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>Print Official Certificate 🖨️</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Selected Lesson Active View */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Header */}
          <div className="p-6 bg-slate-900 text-white flex items-center justify-between gap-4">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setSelectedLesson(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200 mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Modules</span>
              </button>
              <h2 className="text-xl font-black">{selectedLesson.lesson.title}</h2>
              <p className="text-xs text-slate-300">
                {selectedLesson.module.title} • {selectedLesson.lesson.estimatedMinutes} mins
              </p>
            </div>

            <button
              type="button"
              onClick={() => speakAjapaWisdom(selectedLesson.lesson.summary)}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-colors"
              title="Listen to lesson summary with Ajapa's voice"
            >
              <Volume2 className="w-5 h-5 text-amber-300" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Content & Takeaways */}
            <div className="space-y-4">
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4">
                <h3 className="font-extrabold text-xs text-rose-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-rose-600" />
                  <span>Core Principle</span>
                </h3>
                <p className="text-xs sm:text-sm text-rose-950 font-semibold leading-relaxed">
                  "{selectedLesson.lesson.summary}"
                </p>
              </div>

              <div className="prose text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>{selectedLesson.lesson.content}</p>
              </div>

              {/* Key Takeaways */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  Key Takeaways:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedLesson.lesson.keyTakeaways.map((takeaway, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quizzes Section */}
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-rose-600" />
                  <span>Knowledge Check ({selectedLesson.lesson.quizzes.length} Questions)</span>
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  Passing Score: {selectedLesson.module.requiredScoreToPass}%
                </span>
              </div>

              <div className="space-y-4">
                {selectedLesson.lesson.quizzes.map((quiz, qIdx) => {
                  const selectedOpt = selectedAnswers[quiz.id];

                  return (
                    <div key={quiz.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                      <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                        {qIdx + 1}. {quiz.question}
                      </p>

                      <div className="space-y-2">
                        {quiz.options.map((opt, optIdx) => {
                          const isSelected = selectedOpt === optIdx;
                          const isCorrect = optIdx === quiz.correctIndex;

                          let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-slate-300';
                          if (quizSubmitted) {
                            if (isCorrect) {
                              btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                            } else if (isSelected && !isCorrect) {
                              btnStyle = 'bg-rose-100 border-rose-500 text-rose-950';
                            }
                          } else if (isSelected) {
                            btnStyle = 'bg-rose-50 border-rose-500 text-rose-950 font-bold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => !quizSubmitted && handleSelectOption(quiz.id, optIdx)}
                              className={`w-full p-3 rounded-xl border text-xs text-left transition-all ${btnStyle}`}
                            >
                              <span className="font-bold mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
                          <span className="font-bold">Explanation: </span>
                          <span>{quiz.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit / Results Button */}
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  Submit Answers & Evaluate Knowledge Check →
                </button>
              ) : (
                <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base font-black">
                      Score: {quizScore}% {quizScore! >= selectedLesson.module.requiredScoreToPass ? '🎉 PASSED' : '❌ TRY AGAIN'}
                    </h4>
                    <p className="text-xs text-slate-300">
                      {quizScore! >= selectedLesson.module.requiredScoreToPass
                        ? `Congratulations! You earned +${selectedLesson.lesson.shellPointsReward} Shell Points!`
                        : 'Review the key takeaways and retake the quiz to earn your points.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedLesson(null)}
                    className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl"
                  >
                    Continue to Next Lesson →
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
