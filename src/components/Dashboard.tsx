import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  BookOpen, 
  ArrowRight, 
  Award, 
  AlertTriangle, 
  Sparkles,
  Clock,
  CheckSquare,
  Flame,
  Bot,
  Send,
  User
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface DashboardProps {
  onOpenOnboarding: () => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ onOpenOnboarding }) => {
  const { profile, assessmentResults, currentRoadmap, projects, calculateReadinessScore, setActiveTab } = useCareer();

  const targetRole = CAREER_PROFILES.find(c => c.title.toLowerCase() === profile.preferredCareer.toLowerCase()) || CAREER_PROFILES[0];
  const readinessScore = calculateReadinessScore(profile.preferredCareer);

  const latestAssessment = assessmentResults.find(a => a.roleTitle.toLowerCase() === profile.preferredCareer.toLowerCase());

  // Calculate roadmap progress
  let totalTasks = 0;
  let completedTasks = 0;
  if (currentRoadmap) {
    currentRoadmap.forEach(w => {
      totalTasks += w.tasks.length;
      completedTasks += w.tasks.filter(t => t.completed).length;
    });
  }
  const roadmapProgressPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Suggested next actions
  const getNextAction = () => {
    if (!latestAssessment) {
      return {
        title: 'Take Skill Assessment Quiz',
        desc: `Test your knowledge on ${profile.preferredCareer} to establish your baseline readiness score and uncover specific skill gaps.`,
        tab: 'assessment',
        btnText: 'Start Assessment'
      };
    }
    if (!currentRoadmap) {
      return {
        title: 'Generate AI Learning Roadmap',
        desc: `Create your personalized ${profile.targetDurationWeeks}-week study plan tailored to your assessment score and available ${profile.weeklyHours} hrs/week.`,
        tab: 'roadmap',
        btnText: 'Generate Roadmap'
      };
    }
    if (roadmapProgressPct < 100) {
      return {
        title: 'Continue Roadmap Milestones',
        desc: `You have completed ${completedTaskText(completedTasks, totalTasks)}. Keep up your momentum and check off this week's tasks.`,
        tab: 'roadmap',
        btnText: 'View Roadmap'
      };
    }
    return {
      title: 'Practice Mock Interview Lab',
      desc: `Test your technical and behavioral communication skills for ${profile.preferredCareer} with AI scoring and feedback.`,
      tab: 'interview',
      btnText: 'Enter Interview Lab'
    };
  };

  const nextAction = getNextAction();

  function completedTaskText(comp: number, tot: number) {
    return `${comp} of ${tot} tasks (${Math.round((comp/tot)*100)}%)`;
  }

  // Recommended Project
  const recommendedProject = targetRole.defaultProjects[0] || projects[0];

  // 7 days activity visualization mock with glowing fire theme
  const weeklyActivityData = [
    { day: 'Mon', hours: 3.5, intensity: 'High 🔥' },
    { day: 'Tue', hours: 4.2, intensity: 'High 🔥' },
    { day: 'Wed', hours: 2.8, intensity: 'Medium' },
    { day: 'Thu', hours: 5.0, intensity: 'Peak 🔥' },
    { day: 'Fri', hours: 3.0, intensity: 'High 🔥' },
    { day: 'Sat', hours: 6.5, intensity: 'Peak 🔥' },
    { day: 'Sun', hours: 4.0, intensity: 'High 🔥' },
  ];

  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const activeDays = [true, true, true, true, true, false, true];

  // Bala Bot Dashboard Chat State
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hello ${profile.name}! I am Bala AI Mentor. I've analyzed your profile targeting ${profile.preferredCareer}. Shall I generate your weekly learning roadmap or recommend top projects?`
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [botLoading, setBotLoading] = useState(false);

  const handleSendBala = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || botLoading) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setBotLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, profile })
      });
      if (!res.ok) throw new Error('Bala AI connection error');
      const data = await res.json();
      setChatMessages(prev => [...prev, { sender: 'ai', text: data.reply || "I'm here to guide your career growth!" }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { sender: 'ai', text: "Connection error. Please check your API key setup in Settings > Secrets." }]);
    } finally {
      setBotLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Active Growth Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome back, {profile.name}!</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            You are currently targeting <span className="text-teal-400 font-bold">{profile.preferredCareer}</span> with {profile.weeklyHours} hrs/week available. Your readiness score is updating dynamically based on assessment performance and roadmap execution.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            onClick={onOpenOnboarding}
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-2xl border border-slate-700 transition"
          >
            Edit Profile
          </button>
          <button
            onClick={() => setActiveTab(nextAction.tab)}
            className="px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white text-sm font-bold rounded-2xl shadow-lg shadow-teal-500/20 transition flex items-center justify-center gap-2"
          >
            <span>{nextAction.btnText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metrics Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Readiness Score Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Readiness Score</span>
            <div className="w-9 h-9 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center border border-teal-100">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">{readinessScore}%</span>
            <span className="text-xs font-semibold text-emerald-600">Verified</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${readinessScore}%` }} />
          </div>
        </div>

        {/* Study Streak Tracker Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Study Streak</span>
            <div className="w-9 h-9 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center border border-orange-100 animate-pulse">
              <Flame className="w-5 h-5 fill-orange-500 text-orange-500" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">{profile.streakDays || 5}</span>
            <span className="text-xs font-extrabold text-orange-600">Days Streak 🔥</span>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            {weekDays.map((day, idx) => {
              const active = activeDays[idx];
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${active ? 'bg-gradient-to-tr from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30' : 'bg-slate-100 text-slate-400'}`}>
                    {day}
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-orange-500' : 'bg-transparent'}`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Roadmap Progress Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Roadmap Progress</span>
            <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-100">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">{roadmapProgressPct}%</span>
            <span className="text-xs font-semibold text-slate-500">{completedTasks}/{totalTasks} tasks</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${roadmapProgressPct}%` }} />
          </div>
        </div>

        {/* Market Demand / Target Salary */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Market Demand</span>
            <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center border border-amber-100">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">{targetRole.demandScore}% High</div>
            <p className="text-xs text-slate-500 mt-1">{targetRole.salaryRange}</p>
          </div>
          <button
            onClick={() => setActiveTab('explorer')}
            className="mt-4 text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            <span>View Career Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* WEEKLY ACTIVITY HEATMAP CHART CARD WITH GLOWING FIRE THEME */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-extrabold mb-2 border border-orange-200">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500 animate-bounce" />
              <span>Streak Consistency Heatmap</span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">Weekly Learning Activity</h3>
          </div>
          <div className="text-xs font-semibold text-slate-500 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
            Total Study Hours This Week: <strong className="text-orange-600 font-black">28.4 hrs</strong>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyActivityData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', color: '#fff', border: 'none', boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)' }}
                formatter={(value: any) => [`${value} hours`, 'Study Time']}
              />
              <Bar dataKey="hours" fill="#f97316" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* BALA AI MENTOR WIDGET SECTION (Embedded on Dashboard) */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* Bala Bot Header / Avatar Column */}
        <div className="lg:w-80 bg-slate-950 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500 rounded-2xl blur-md opacity-80 animate-pulse" />
                <div className="relative w-14 h-14 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 border border-teal-500/50 rounded-2xl flex items-center justify-center text-teal-300 shadow-xl font-black text-xl">
                  <span className="bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-transparent">🧠</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-white text-lg flex items-center gap-1.5">
                  <span>Bala AI Mentor</span>
                  <Sparkles className="w-4 h-4 text-teal-400" />
                </h3>
                <p className="text-xs text-emerald-400 font-semibold">Online & Ready to Help</p>
              </div>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed">
              "Hi {profile.name}! I am your personal AI career mentor. Ask me questions about {profile.preferredCareer}, coding challenges, or interview prep."
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-800">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Suggested Prompts</div>
            <div className="space-y-2">
              {[
                `How do I master skills for ${profile.preferredCareer}?`,
                'Recommend top portfolio projects',
                'Give me a system design interview tip'
              ].map((promptText, i) => (
                <button
                  key={i}
                  onClick={() => setChatInput(promptText)}
                  className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800 transition truncate"
                >
                  ⚡ {promptText}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bala Bot Chat Feed & Input */}
        <div className="flex-1 flex flex-col bg-slate-900">
          <div className="p-6 overflow-y-auto max-h-[360px] space-y-4 flex-1">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  msg.sender === 'user' ? 'bg-teal-600 text-white' : 'bg-slate-800 text-teal-400 border border-slate-700'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-teal-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {botLoading && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-teal-400 flex items-center justify-center border border-slate-700">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700 text-slate-400 text-xs animate-pulse">
                  Bala Bot is typing your career guidance...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendBala} className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3">
            <input
              type="text"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder="Ask Bala Bot anything about your career..."
              className="flex-1 px-4 py-3 bg-slate-900 text-white border border-slate-700 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              disabled={botLoading || !chatInput.trim()}
              className="px-5 py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
        </div>

      </div>

      {/* Suggested Next Action & Recommended Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Suggested Next Action */}
        <div className="lg:col-span-2 bg-gradient-to-br from-teal-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-xs font-semibold">
              <Target className="w-3.5 h-3.5" />
              <span>Suggested Next Step</span>
            </div>
            <h2 className="text-2xl font-extrabold">{nextAction.title}</h2>
            <p className="text-slate-300 text-sm leading-relaxed">{nextAction.desc}</p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
            <div className="text-xs text-slate-400">Target Role: <span className="text-white font-semibold">{profile.preferredCareer}</span></div>
            <button
              onClick={() => setActiveTab(nextAction.tab)}
              className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-teal-500/20 transition flex items-center gap-2"
            >
              <span>{nextAction.btnText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recommended Project */}
        {recommendedProject && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">Recommended Project</span>
                <span className="px-2.5 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-lg border border-teal-200">
                  {recommendedProject.difficulty}
                </span>
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">{recommendedProject.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-4">{recommendedProject.problem}</p>
              
              <div className="flex flex-wrap gap-1.5 mb-6">
                {recommendedProject.techStack.slice(0, 3).map((tech, i) => (
                  <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setActiveTab('projects')}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
            >
              <span>View Project Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
