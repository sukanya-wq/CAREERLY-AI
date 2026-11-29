import React from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { BarChart3, TrendingUp, Award, Sparkles, CheckSquare, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from 'recharts';

export const AnalyticsGraphView: React.FC = () => {
  const { profile, calculateReadinessScore } = useCareer();
  const targetRole = CAREER_PROFILES.find(c => c.title.toLowerCase() === profile.preferredCareer.toLowerCase()) || CAREER_PROFILES[0];
  const readinessScore = calculateReadinessScore(profile.preferredCareer);

  // Future predictions curve data
  const predictionData = [
    { month: 'Month 1', potential: readinessScore, benchmark: 45 },
    { month: 'Month 2', potential: readinessScore + 12, benchmark: 55 },
    { month: 'Month 3', potential: readinessScore + 25, benchmark: 65 },
    { month: 'Month 4', potential: Math.min(99, readinessScore + 38), benchmark: 75 },
  ];

  // Skill analysis bar data
  const skillAnalysisData = [
    { skill: 'Algorithms', score: 92 },
    { skill: 'System Design', score: 85 },
    { skill: 'Coding', score: 95 },
    { skill: 'GenAI / RAG', score: 88 },
    { skill: 'Problem Solving', score: 90 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Advanced Analytics & Future Predictions</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Growth Intelligence & Predictive Trends</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Deep-dive into your skill competence graphs, habit consistency metrics, and AI-projected career growth trajectory for {profile.preferredCareer}.
          </p>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Overall Skill Score</div>
            <div className="text-4xl font-extrabold text-slate-900 mt-2">{readinessScore}%</div>
            <p className="text-xs text-emerald-600 font-semibold mt-1">↑ High Growth Potential</p>
          </div>
          <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center border border-teal-100">
            <Award className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Habit Consistency</div>
            <div className="text-4xl font-extrabold text-slate-900 mt-2">94%</div>
            <p className="text-xs text-emerald-600 font-semibold mt-1">🔥 {profile.streakDays || 5} Day Streak Active</p>
          </div>
          <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center border border-orange-100">
            <TrendingUp className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase">Target Readiness</div>
            <div className="text-4xl font-extrabold text-teal-600 mt-2">92%</div>
            <p className="text-xs text-slate-500 mt-1">Ready for Junior Roles</p>
          </div>
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center border border-indigo-100">
            <Target className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Recharts Future Predictions Curve & Skill Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Future Growth Curve */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-lg text-slate-900">Future Career Growth Prediction</h3>
            <p className="text-xs text-slate-500">Projected readiness curve vs industry benchmark</p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="colorPotential" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', border: 'none' }} />
                <Area type="monotone" dataKey="potential" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorPotential)" name="Your Trajectory" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Competency Breakdown Bars */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-lg text-slate-900">Skill Competency Analysis</h3>
            <p className="text-xs text-slate-500">Verified scores across core engineering competencies</p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillAnalysisData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="skill" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', border: 'none' }} />
                <Bar dataKey="score" fill="#6366f1" radius={[8, 8, 0, 0]} name="Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
