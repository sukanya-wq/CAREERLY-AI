import React from 'react';
import { useCareer } from '../context/CareerContext';
import { TrendingUp, Award, CheckSquare, FolderKanban, ClipboardCheck, RefreshCw, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const ProgressView: React.FC = () => {
  const { profile, assessmentResults, currentRoadmap, projects, resetProgress } = useCareer();

  // Prepare chart data from assessments
  const chartData = assessmentResults.map(a => ({
    role: a.roleTitle.split(' ')[0],
    score: a.score,
    date: a.date
  })).reverse();

  let totalTasks = 0;
  let completedTasks = 0;
  if (currentRoadmap) {
    currentRoadmap.forEach(w => {
      totalTasks += w.tasks.length;
      completedTasks += w.tasks.filter(t => t.completed).length;
    });
  }

  const completedProjectsCount = projects.filter(p => p.completed).length;

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Growth & Analytics Dashboard</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Progress & Milestone Tracking</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Review your assessment history, completed roadmap tasks, portfolio projects, and skill growth charts over time.
          </p>
        </div>
      </div>

      {/* Metrics Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase">Assessments Taken</span>
            <ClipboardCheck className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{assessmentResults.length}</div>
          <p className="text-xs text-slate-500 mt-1">Quizzes submitted</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase">Roadmap Tasks</span>
            <CheckSquare className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{completedTasks} / {totalTasks}</div>
          <p className="text-xs text-slate-500 mt-1">Tasks completed</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase">Projects Built</span>
            <FolderKanban className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{completedProjectsCount}</div>
          <p className="text-xs text-slate-500 mt-1">Portfolio projects finished</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase">Target Career</span>
            <Award className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-lg font-bold text-slate-900 truncate">{profile.preferredCareer}</div>
          <p className="text-xs text-slate-500 mt-1">{profile.weeklyHours} hrs/week</p>
        </div>
      </div>

      {/* Recharts Assessment Performance Chart */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="font-bold text-lg text-slate-900">Assessment Score History</h3>
        {chartData.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="role" stroke="#64748b" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', border: 'none' }} />
                <Bar dataKey="score" fill="#0d9488" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-48 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 text-slate-400 text-sm">
            No assessment history yet. Take a quiz to populate performance charts!
          </div>
        )}
      </div>

      {/* Assessment History Table */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="font-bold text-lg text-slate-900">Recent Quiz Submissions</h3>
        {assessmentResults.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                  <th className="pb-3 font-bold">Role Track</th>
                  <th className="pb-3 font-bold">Date</th>
                  <th className="pb-3 font-bold">Score</th>
                  <th className="pb-3 font-bold">Correct Answers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {assessmentResults.map((res, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="py-4 font-semibold text-slate-900">{res.roleTitle}</td>
                    <td className="py-4 text-slate-600">{res.date}</td>
                    <td className="py-4 font-bold text-teal-600">{res.score}%</td>
                    <td className="py-4 text-slate-600">{res.correctCount} / {res.totalQuestions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-slate-500 italic">No assessment history recorded.</p>
        )}
      </div>

      {/* Reset Progress Section */}
      <div className="bg-rose-50 border border-rose-200 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-bold text-lg text-rose-900">Reset All CAREERLY Data</h3>
          <p className="text-rose-700 text-xs mt-1">
            This will clear all saved assessments, roadmaps, project progress, and profile data from local storage.
          </p>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Are you absolutely sure you want to reset all progress?')) {
              resetProgress();
            }
          }}
          className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 flex-shrink-0"
        >
          <Trash2 className="w-4 h-4" />
          <span>Reset Progress</span>
        </button>
      </div>

    </div>
  );
};
