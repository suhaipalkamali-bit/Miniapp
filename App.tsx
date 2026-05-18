import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Home, LayoutGrid, Trophy, User, ChevronLeft, Bell,
  Flame, CheckCircle2, XCircle, Clock, Search, ChevronRight,
  Settings, Bookmark, Brain, Heart, Wind, Droplets,
  Activity, TestTube, ShieldAlert, Scissors, Play, RotateCcw,
  TrendingUp, Calendar, Award, BookOpen, Volume2
} from 'lucide-react';
import { topics, getTopicById } from './data/mcqs';
import type { Topic } from './data/mcqs';

// ===================== TYPES =====================
type Screen = 'onboarding' | 'home' | 'topics' | 'quiz' | 'results' | 'leaderboard' | 'profile' | 'history' | 'topicDetail';
type Tab = 'home' | 'topics' | 'leaderboard' | 'profile';

interface QuizResult {
  id: string;
  topicId: string;
  topicName: string;
  score: number;
  totalQuestions: number;
  timeTaken: number;
  date: string;
  answers: { questionId: string; selectedOptionId: string; correct: boolean }[];
}

interface UserProfile {
  name: string;
  streak: number;
  totalQuizzes: number;
  totalCorrect: number;
  totalQuestions: number;
  bookmarks: string[];
}

interface AppState {
  screen: Screen;
  prevScreen: Screen | null;
  activeTab: Tab;
  selectedTopicId: string | null;
  quizResults: QuizResult[];
  userProfile: UserProfile;
  currentQuizAnswers: Record<string, string>;
  currentQuizIndex: number;
  quizStartTime: number;
}

// ===================== INITIAL STATE =====================
function getInitialState(): AppState {
  const saved = localStorage.getItem('mediquiz_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return { ...parsed, screen: parsed.screen === 'onboarding' && parsed.userProfile?.name ? 'home' : parsed.screen, prevScreen: null };
    } catch { /* ignore */ }
  }
  return {
    screen: 'onboarding',
    prevScreen: null,
    activeTab: 'home',
    selectedTopicId: null,
    quizResults: [],
    userProfile: { name: '', streak: 5, totalQuizzes: 0, totalCorrect: 0, totalQuestions: 0, bookmarks: [] },
    currentQuizAnswers: {},
    currentQuizIndex: 0,
    quizStartTime: 0,
  };
}

// ===================== UTILITY COMPONENTS =====================
function ProgressRing({ progress, size = 48, strokeWidth = 4, color = '#005F73' }: { progress: number; size?: number; strokeWidth?: number; color?: string }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E9ECEF" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
        className="transition-all duration-700 ease-out" />
    </svg>
  );
}

function TopicIcon({ icon, color, size = 24 }: { icon: string; color: string; size?: number }) {
  const props = { size, color, strokeWidth: 1.5 };
  switch (icon) {
    case 'Heart': return <Heart {...props} />;
    case 'Brain': return <Brain {...props} />;
    case 'Stomach': return <Activity {...props} />;
    case 'Wind': return <Wind {...props} />;
    case 'Droplets': return <Droplets {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'TestTube': return <TestTube {...props} />;
    case 'ShieldAlert': return <ShieldAlert {...props} />;
    case 'Scissors': return <Scissors {...props} />;
    default: return <BookOpen {...props} />;
  }
}

function ScoreRing({ score, size = 140 }: { score: number; size?: number }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#2A9D8F' : score >= 60 ? '#EE9B00' : '#E76F51';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E9ECEF" strokeWidth="10" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className="progress-ring-circle" style={{ animationDelay: '0.3s' }} />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-extrabold" style={{ color }}>{score}%</span>
        <span className="text-xs text-[#6C757D] font-medium">Score</span>
      </div>
    </div>
  );
}

// ===================== ONBOARDING SCREEN =====================
function OnboardingScreen({ onComplete }: { onComplete: (name: string) => void }) {
  const [name, setName] = useState('');

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 rounded-2xl bg-[#005F73] flex items-center justify-center mb-6 shadow-lg">
          <Brain size={40} color="white" />
        </div>
        <h1 className="text-2xl font-bold text-[#212529] mb-2">MediQuiz</h1>
        <p className="text-[#6C757D] text-center mb-8">Master clinical medicine through practice</p>

        <div className="w-full animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <label className="block text-sm font-semibold text-[#212529] mb-2">What should we call you?</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full h-14 px-4 rounded-xl border-2 border-[#E9ECEF] bg-white text-base text-[#212529] outline-none focus:border-[#005F73] transition-colors"
          />
        </div>
      </div>

      <div className="px-6 pb-8 pt-4">
        <button
          onClick={() => name.trim() && onComplete(name.trim())}
          disabled={!name.trim()}
          className="w-full h-14 rounded-xl bg-[#005F73] text-white font-semibold text-base shadow-lg disabled:opacity-40 disabled:shadow-none touch-feedback flex items-center justify-center gap-2"
        >
          Get Started <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

// ===================== HOME SCREEN =====================
function HomeScreen({ state, onNavigate }: { state: AppState; onNavigate: (screen: Screen, topicId?: string) => void }) {
  const accuracy = state.userProfile.totalQuestions > 0
    ? Math.round((state.userProfile.totalCorrect / state.userProfile.totalQuestions) * 100)
    : 0;

  const recentQuizzes = [...state.quizResults].reverse().slice(0, 3);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="shrink-0 pt-4 pb-4 px-5">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-sm text-[#6C757D]">Good morning,</p>
            <h1 className="text-xl font-bold text-[#212529]">{state.userProfile.name || 'Student'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center touch-feedback">
              <Bell size={20} color="#212529" strokeWidth={2} />
            </button>
            <div className="flex items-center gap-1 bg-[#FFF3E0] px-3 py-1.5 rounded-full">
              <Flame size={16} color="#EE9B00" fill="#EE9B00" />
              <span className="text-sm font-bold text-[#EE9B00]">{state.userProfile.streak}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="shrink-0 px-5 mb-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E9ECEF]">
            <div className="text-2xl font-extrabold text-[#005F73]">{state.userProfile.totalQuizzes}</div>
            <div className="text-xs text-[#6C757D] font-medium mt-0.5">Quizzes</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E9ECEF]">
            <div className="text-2xl font-extrabold text-[#2A9D8F]">{accuracy}%</div>
            <div className="text-xs text-[#6C757D] font-medium mt-0.5">Accuracy</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E9ECEF]">
            <div className="text-2xl font-extrabold text-[#EE9B00]">{state.userProfile.streak}</div>
            <div className="text-xs text-[#6C757D] font-medium mt-0.5">Day Streak</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        {/* Continue Studying */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#212529] mb-3">Continue Studying</h2>
          <div className="space-y-3">
            {topics.slice(0, 3).map((topic, i) => {
              const topicQuizzes = state.quizResults.filter(r => r.topicId === topic.id);
              const bestScore = topicQuizzes.length > 0
                ? Math.max(...topicQuizzes.map(r => Math.round((r.score / r.totalQuestions) * 100)))
                : 0;
              return (
                <button
                  key={topic.id}
                  onClick={() => onNavigate('quiz', topic.id)}
                  className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-[#E9ECEF] text-left touch-feedback animate-stagger"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: topic.color + '15' }}>
                    <TopicIcon icon={topic.icon} color={topic.color} size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#212529] text-[15px]">{topic.title}</h3>
                    <p className="text-xs text-[#6C757D]">{topic.questionCount} questions</p>
                  </div>
                  {bestScore > 0 ? (
                    <div className="flex items-center gap-1.5">
                      <ProgressRing progress={bestScore} size={36} strokeWidth={3} color={bestScore >= 70 ? '#2A9D8F' : '#EE9B00'} />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#005F73] flex items-center justify-center">
                      <Play size={16} color="white" fill="white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recently Practiced */}
        {recentQuizzes.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-[#212529]">Recently Practiced</h2>
              <button onClick={() => onNavigate('history')} className="text-sm font-semibold text-[#005F73]">See All</button>
            </div>
            <div className="space-y-3">
              {recentQuizzes.map((quiz, i) => {
                const topic = getTopicById(quiz.topicId);
                const pct = Math.round((quiz.score / quiz.totalQuestions) * 100);
                return (
                  <button
                    key={quiz.id}
                    onClick={() => onNavigate('results')}
                    className="w-full flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-[#E9ECEF] text-left touch-feedback animate-stagger"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: (topic?.color || '#005F73') + '15' }}>
                      {topic && <TopicIcon icon={topic.icon} color={topic.color} size={20} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#212529] text-sm">{topic?.title || 'Quiz'}</h3>
                      <p className="text-xs text-[#6C757D]">{quiz.date}</p>
                    </div>
                    <div className={`text-sm font-bold ${pct >= 70 ? 'text-[#2A9D8F]' : pct >= 50 ? 'text-[#EE9B00]' : 'text-[#E76F51]'}`}>
                      {quiz.score}/{quiz.totalQuestions}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* All Topics Shortcut */}
        <button
          onClick={() => onNavigate('topics')}
          className="w-full flex items-center justify-center gap-2 p-4 bg-[#E0FBFC] rounded-2xl border border-[#005F73]/10 touch-feedback"
        >
          <LayoutGrid size={20} color="#005F73" />
          <span className="font-semibold text-[#005F73]">Browse All Topics</span>
        </button>
      </div>
    </div>
  );
}

// ===================== TOPICS SCREEN =====================
function TopicsScreen({ onNavigate, quizResults }: { onNavigate: (screen: Screen, topicId?: string) => void; quizResults: QuizResult[] }) {
  const [search, setSearch] = useState('');

  const filteredTopics = topics.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="shrink-0 px-5 pt-4 pb-3">
        <h1 className="text-xl font-bold text-[#212529] mb-3">Topics</h1>
        <div className="relative">
          <Search size={18} color="#6C757D" className="absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics..."
            className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F9FA] border border-[#E9ECEF] text-sm text-[#212529] outline-none focus:border-[#005F73] transition-colors"
          />
        </div>
      </div>

      {/* Topics Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredTopics.map((topic, i) => {
            const topicQuizzes = quizResults.filter(r => r.topicId === topic.id);
            const completedQuestions = topicQuizzes.reduce((acc, q) => acc + q.totalQuestions, 0);
            const progress = Math.min(100, Math.round((completedQuestions / topic.questionCount) * 100));

            return (
              <button
                key={topic.id}
                onClick={() => onNavigate('quiz', topic.id)}
                className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-sm border border-[#E9ECEF] text-left touch-feedback animate-stagger"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: topic.color + '15' }}>
                  <TopicIcon icon={topic.icon} color={topic.color} size={22} />
                </div>
                <h3 className="font-semibold text-[#212529] text-sm mb-0.5">{topic.title}</h3>
                <p className="text-xs text-[#6C757D] mb-2">{topic.questionCount} Qs</p>
                <div className="w-full flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[#E9ECEF] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, backgroundColor: topic.color }} />
                  </div>
                  <span className="text-[10px] font-bold text-[#6C757D]">{progress}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ===================== QUIZ SCREEN =====================
function QuizScreen({ topic, onComplete, onExit }: { topic: Topic; onComplete: (answers: Record<string, string>, timeTaken: number) => void; onExit: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});
  const [elapsed, setElapsed] = useState(0);
  const startTime = useRef(Date.now());
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startTime.current = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startTime.current) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);

  const question = topic.questions[currentIndex];
  const hasAnswered = showResults[question.id];
  const selectedAnswer = answers[question.id];
  const progress = ((currentIndex + (hasAnswered ? 1 : 0)) / topic.questions.length) * 100;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleSelect = (optionId: string) => {
    if (hasAnswered) return;
    setAnswers(prev => ({ ...prev, [question.id]: optionId }));
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setShowResults(prev => ({ ...prev, [question.id]: true }));
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (currentIndex < topic.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const timeTaken = Math.floor((Date.now() - startTime.current) / 1000);
      onComplete(answers, timeTaken);
    }
  };

  const isCorrect = selectedAnswer === question.correctOptionId;

  return (
    <div className="h-full flex flex-col animate-slide-in-right">
      {/* Header */}
      <div className="shrink-0 px-4 pt-3 pb-2 flex items-center gap-3">
        <button onClick={onExit} className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center touch-feedback shrink-0">
          <ChevronLeft size={22} color="#212529" strokeWidth={2.5} />
        </button>
        <div className="flex-1">
          <div className="h-2 bg-[#E9ECEF] rounded-full overflow-hidden">
            <div className="h-full bg-[#005F73] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#6C757D] shrink-0">
          <Clock size={16} />
          {formatTime(elapsed)}
        </div>
      </div>

      <div className="shrink-0 px-4 pb-2">
        <span className="text-xs font-semibold text-[#6C757D]">Question {currentIndex + 1} of {topic.questions.length}</span>
      </div>

      {/* Question Content */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E9ECEF] mb-4">
          <p className="text-[15px] leading-relaxed text-[#212529] selectable-text font-medium">{question.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => {
            let optionClass = 'answer-option bg-white border-2 border-[#E9ECEF] rounded-xl p-4 flex items-center gap-3';
            if (hasAnswered) {
              if (option.id === question.correctOptionId) optionClass = 'answer-option correct rounded-xl p-4 flex items-center gap-3';
              else if (option.id === selectedAnswer && option.id !== question.correctOptionId) optionClass = 'answer-option incorrect rounded-xl p-4 flex items-center gap-3';
              else optionClass = 'answer-option bg-white border-2 border-[#E9ECEF] rounded-xl p-4 flex items-center gap-3 opacity-50';
            } else if (option.id === selectedAnswer) {
              optionClass = 'answer-option selected rounded-xl p-4 flex items-center gap-3';
            }

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`w-full text-left ${optionClass}`}
                disabled={hasAnswered}
              >
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold ${
                  hasAnswered && option.id === question.correctOptionId ? 'border-[#2A9D8F] bg-[#2A9D8F] text-white' :
                  hasAnswered && option.id === selectedAnswer && option.id !== question.correctOptionId ? 'border-[#E76F51] bg-[#E76F51] text-white' :
                  option.id === selectedAnswer ? 'border-[#005F73] bg-[#005F73] text-white' : 'border-[#CED4DA]'
                }`}>
                  {hasAnswered && option.id === question.correctOptionId ? <CheckCircle2 size={16} /> :
                   hasAnswered && option.id === selectedAnswer && option.id !== question.correctOptionId ? <XCircle size={16} /> :
                   option.id === selectedAnswer ? <CheckCircle2 size={16} /> : option.id.toUpperCase()}
                </div>
                <span className="text-[15px] text-[#212529] leading-snug">{option.text}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {hasAnswered && (
          <div className="mt-4 bg-white rounded-2xl p-5 shadow-sm border border-[#E9ECEF] animate-fade-in-up">
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <><CheckCircle2 size={20} color="#2A9D8F" /> <span className="font-bold text-[#2A9D8F]">Correct!</span></>
              ) : (
                <><XCircle size={20} color="#E76F51" /> <span className="font-bold text-[#E76F51]">Incorrect</span></>
              )}
            </div>
            <p className="text-sm text-[#6C757D] leading-relaxed selectable-text">{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Footer Action */}
      <div className="shrink-0 px-4 pb-4 pt-2 bg-white border-t border-[#E9ECEF]">
        {!hasAnswered ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="w-full h-14 rounded-xl bg-[#005F73] text-white font-semibold shadow-lg disabled:opacity-40 disabled:shadow-none touch-feedback"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="w-full h-14 rounded-xl bg-[#005F73] text-white font-semibold shadow-lg touch-feedback flex items-center justify-center gap-2"
          >
            {currentIndex < topic.questions.length - 1 ? 'Next Question' : 'See Results'}
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}

// ===================== RESULTS SCREEN =====================
function ResultsScreen({ topic, answers, timeTaken, onFinish, onRetry }: {
  topic: Topic; answers: Record<string, string>; timeTaken: number; onFinish: () => void; onRetry: () => void;
}) {
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const correct = topic.questions.filter(q => answers[q.id] === q.correctOptionId).length;
  const score = Math.round((correct / topic.questions.length) * 100);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}m ${sec}s`;
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
      {/* Header */}
      <div className="shrink-0 px-4 pt-3 pb-2 flex items-center">
        <button onClick={onFinish} className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center touch-feedback">
          <ChevronLeft size={22} color="#212529" strokeWidth={2.5} />
        </button>
        <h1 className="absolute left-0 right-0 text-center text-lg font-bold text-[#212529] pointer-events-none">Quiz Summary</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4">
        {/* Score Circle */}
        <div className="flex flex-col items-center py-6">
          <ScoreRing score={score} />
          <p className="text-sm text-[#6C757D] mt-3">{correct} of {topic.questions.length} correct</p>
          <div className="flex items-center gap-4 mt-2 text-sm text-[#6C757D]">
            <span className="flex items-center gap-1"><Clock size={14} /> {formatTime(timeTaken)}</span>
            <span className="flex items-center gap-1"><Award size={14} /> {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Keep Practicing'}</span>
          </div>
        </div>

        {/* Question Breakdown */}
        <h2 className="text-base font-bold text-[#212529] mb-3">Question Breakdown</h2>
        <div className="space-y-3">
          {topic.questions.map((q, i) => {
            const isCorrect = answers[q.id] === q.correctOptionId;
            const isExpanded = expandedQuestion === q.id;
            return (
              <button
                key={q.id}
                onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                className="w-full text-left bg-white rounded-2xl shadow-sm border border-[#E9ECEF] overflow-hidden touch-feedback"
              >
                <div className="p-4 flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isCorrect ? 'bg-[#E8F5F2]' : 'bg-[#FDEDEA]'}`}>
                    {isCorrect ? <CheckCircle2 size={18} color="#2A9D8F" /> : <XCircle size={18} color="#E76F51" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#212529] line-clamp-2">Q{i + 1}: {q.question}</p>
                    <p className="text-xs text-[#6C757D] mt-1">{isCorrect ? 'Correct' : 'Incorrect'} • Tap for explanation</p>
                  </div>
                  <ChevronRight size={18} color="#6C757D" className={`shrink-0 transition-transform mt-1 ${isExpanded ? 'rotate-90' : ''}`} />
                </div>
                {isExpanded && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <div className="bg-[#F8F9FA] rounded-xl p-4">
                      <p className="text-xs font-semibold text-[#6C757D] mb-1">YOUR ANSWER</p>
                      <p className={`text-sm mb-3 ${isCorrect ? 'text-[#2A9D8F]' : 'text-[#E76F51]'}`}>
                        {q.options.find(o => o.id === answers[q.id])?.text || 'Not answered'}
                      </p>
                      <p className="text-xs font-semibold text-[#6C757D] mb-1">CORRECT ANSWER</p>
                      <p className="text-sm text-[#2A9D8F] mb-3">{q.options.find(o => o.id === q.correctOptionId)?.text}</p>
                      <p className="text-xs font-semibold text-[#6C757D] mb-1">EXPLANATION</p>
                      <p className="text-sm text-[#212529] leading-relaxed selectable-text">{q.explanation}</p>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 px-4 pb-4 pt-2 bg-white border-t border-[#E9ECEF] flex gap-3">
        <button onClick={onRetry} className="flex-1 h-14 rounded-xl bg-[#E0FBFC] text-[#005F73] font-semibold touch-feedback flex items-center justify-center gap-2">
          <RotateCcw size={18} /> Retry
        </button>
        <button onClick={onFinish} className="flex-1 h-14 rounded-xl bg-[#005F73] text-white font-semibold shadow-lg touch-feedback">
          Finish
        </button>
      </div>
    </div>
  );
}

// ===================== LEADERBOARD SCREEN =====================
function LeaderboardScreen() {
  const [period, setPeriod] = useState<'weekly' | 'allTime'>('weekly');

  const weeklyData = [
    { rank: 1, name: 'Sarah Chen', score: 2450, streak: 12, avatar: 'SC' },
    { rank: 2, name: 'James Miller', score: 2320, streak: 8, avatar: 'JM' },
    { rank: 3, name: 'Aisha Patel', score: 2180, streak: 15, avatar: 'AP' },
    { rank: 4, name: 'You', score: 1890, streak: 5, avatar: 'YO', isUser: true },
    { rank: 5, name: 'David Kim', score: 1750, streak: 6, avatar: 'DK' },
    { rank: 6, name: 'Maria Garcia', score: 1680, streak: 4, avatar: 'MG' },
    { rank: 7, name: 'Robert Liu', score: 1540, streak: 3, avatar: 'RL' },
    { rank: 8, name: 'Emma Wilson', score: 1420, streak: 7, avatar: 'EW' },
  ];

  const allTimeData = [
    { rank: 1, name: 'Aisha Patel', score: 28450, streak: 15, avatar: 'AP' },
    { rank: 2, name: 'Sarah Chen', score: 26500, streak: 12, avatar: 'SC' },
    { rank: 3, name: 'James Miller', score: 24100, streak: 8, avatar: 'JM' },
    { rank: 4, name: 'David Kim', score: 22300, streak: 6, avatar: 'DK' },
    { rank: 5, name: 'You', score: 19800, streak: 5, avatar: 'YO', isUser: true },
    { rank: 6, name: 'Maria Garcia', score: 18700, streak: 4, avatar: 'MG' },
    { rank: 7, name: 'Robert Liu', score: 16500, streak: 3, avatar: 'RL' },
    { rank: 8, name: 'Emma Wilson', score: 15200, streak: 7, avatar: 'EW' },
  ];

  const data = period === 'weekly' ? weeklyData : allTimeData;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="shrink-0 px-5 pt-4 pb-3">
        <h1 className="text-xl font-bold text-[#212529] mb-3">Leaderboard</h1>
        <div className="flex bg-[#F8F9FA] rounded-xl p-1">
          <button
            onClick={() => setPeriod('weekly')}
            className={`flex-1 h-10 rounded-lg text-sm font-semibold transition-all ${period === 'weekly' ? 'bg-white text-[#005F73] shadow-sm' : 'text-[#6C757D]'}`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('allTime')}
            className={`flex-1 h-10 rounded-lg text-sm font-semibold transition-all ${period === 'allTime' ? 'bg-white text-[#005F73] shadow-sm' : 'text-[#6C757D]'}`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="shrink-0 px-5 py-4">
        <div className="flex items-end justify-center gap-4">
          {data.slice(0, 3).map((user, i) => (
            <div key={user.rank} className={`flex flex-col items-center ${i === 0 ? 'order-2' : i === 1 ? 'order-1' : 'order-3'}`}>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 ${
                i === 0 ? 'bg-[#EE9B00] w-16 h-16' : i === 1 ? 'bg-[#6C757D]' : 'bg-[#CD7F32]'
              }`}>
                {user.avatar}
              </div>
              <p className="text-xs font-semibold text-[#212529]">{user.name}</p>
              <p className="text-xs text-[#6C757D]">{user.score.toLocaleString()}</p>
              {i === 0 && <Trophy size={20} color="#EE9B00" className="mt-1" />}
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        <div className="space-y-2">
          {data.slice(3).map((user) => (
            <div
              key={user.rank}
              className={`flex items-center gap-3 p-3 rounded-xl ${user.isUser ? 'bg-[#E0FBFC] border border-[#005F73]/20' : 'bg-white border border-[#E9ECEF]'}`}
            >
              <span className="text-sm font-bold text-[#6C757D] w-6 text-center">{user.rank}</span>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${user.isUser ? 'bg-[#005F73]' : 'bg-[#6C757D]'}`}>
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${user.isUser ? 'text-[#005F73]' : 'text-[#212529]'}`}>
                  {user.name} {user.isUser && '(You)'}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Flame size={14} color="#EE9B00" />
                <span className="text-xs font-semibold text-[#6C757D]">{user.streak}</span>
              </div>
              <span className="text-sm font-bold text-[#212529]">{user.score.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
 