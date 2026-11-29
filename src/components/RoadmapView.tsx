import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { Map, Sparkles, CheckSquare, Square, Clock, ArrowRight, RefreshCw, Layers } from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const { profile, currentRoadmap, generateRoadmap, isGeneratingRoadmap, toggleTaskCompletion, setActiveTab } = useCareer();
  const [duration, setDuration] = useState(profile.targetDurationWeeks || 8);

  const handleGenerate = () => {
    generateRoadmap(profile.preferredCareer, duration, profile.weeklyHours);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Map className="w-3.5 h-3.5" />
            <span>AI Adaptive Learning Roadmap</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">{profile.preferredCareer} Roadmap</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            A personalized {duration}-week step-by-step master plan tailored to your profile, assessed gaps, and {profile.weeklyHours} available hours/week.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <select
            value={duration}
            onChange={e => setDuration(parseInt(e.target.value))}
            className="px-4 py-3 bg-slate-800 text-white border border-slate-700 rounded-2xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value={4}>4 Weeks (Sprint)</option>
            <option value={8}>8 Weeks (Balanced)</option>
            <option value={12}>12 Weeks (Mastery)</option>
          </select>
          <button
            onClick={handleGenerate}
            disabled={isGeneratingRoadmap}
            className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 disabled:opacity-50 text-white font-bold text-sm rounded-2xl shadow-lg shadow-teal-500/20 transition flex items-center justify-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isGeneratingRoadmap ? 'animate-spin' : ''}`} />
            <span>{isGeneratingRoadmap ? 'Generating AI Roadmap...' : (currentRoadmap ? 'Regenerate Roadmap' : 'Generate Roadmap')}</span>
          </button>
        </div>
      </div>

      {/* Empty State / Prompt to Generate */}
      {!currentRoadmap && !isGeneratingRoadmap && (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-3xl flex items-center justify-center mx-auto border border-teal-200 shadow-sm">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-slate-900">No Active Roadmap Found</h3>
            <p className="text-slate-600 text-sm">
              Click the generate button above to create your customized {duration}-week AI learning plan for {profile.preferredCareer}.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-teal-600/25 transition inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate My AI Roadmap Now</span>
          </button>
        </div>
      )}

      {/* Loading State */}
      {isGeneratingRoadmap && (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm space-y-4 animate-pulse">
          <div className="w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center mx-auto animate-spin">
            <RefreshCw className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Gemini AI is crafting your roadmap...</h3>
          <p className="text-slate-500 text-xs">Analyzing skill gaps, study hours, and milestone dependencies...</p>
        </div>
      )}

      {/* Roadmap Weeks List */}
      {currentRoadmap && !isGeneratingRoadmap && (
        <div className="space-y-6">
          {currentRoadmap.map((week) => {
            const weekTasksDone = week.tasks.filter(t => t.completed).length;
            const weekTotal = week.tasks.length;
            const isWeekComplete = weekTotal > 0 && weekTasksDone === weekTotal;

            return (
              <div 
                key={week.weekNumber} 
                className={`bg-white rounded-3xl border p-6 sm:p-8 shadow-sm transition ${
                  isWeekComplete ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-base flex-shrink-0 ${
                      isWeekComplete ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-900 text-white'
                    }`}>
                      W{week.weekNumber}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">Week {week.weekNumber} Focus</div>
                      <h3 className="text-xl font-bold text-slate-900">{week.title}</h3>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">{week.objective}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-auto">
                    <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                      {weekTasksDone}/{weekTotal} Tasks Done
                    </span>
                  </div>
                </div>

                {/* Tasks List */}
                <div className="py-6 space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Actionable Tasks & Learning Modules</h4>
                  <div className="space-y-3">
                    {week.tasks.map(task => (
                      <div 
                        key={task.id}
                        onClick={() => toggleTaskCompletion(week.weekNumber, task.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex items-start gap-4 ${
                          task.completed 
                            ? 'bg-emerald-50/60 border-emerald-200 text-slate-700' 
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900'
                        }`}
                      >
                        <button type="button" className="mt-0.5 text-teal-600 flex-shrink-0">
                          {task.completed ? <CheckSquare className="w-5 h-5 text-emerald-600" /> : <Square className="w-5 h-5 text-slate-400" />}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className={`font-bold text-sm ${task.completed ? 'line-through text-slate-500' : 'text-slate-950'}`}>
                              {task.title}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 bg-white text-slate-600 rounded-md border border-slate-200">
                              <Clock className="w-3 h-3 text-teal-600" />
                              <span>{task.estimatedHours} hrs</span>
                            </span>
                          </div>
                          <p className={`text-xs mt-1 ${task.completed ? 'text-slate-400' : 'text-slate-600'}`}>
                            {task.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                {week.deliverables && week.deliverables.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Weekly Deliverables</div>
                    <div className="flex flex-wrap gap-2">
                      {week.deliverables.map((deliv, idx) => (
                        <span key={idx} className="px-3 py-1 bg-teal-50 text-teal-800 text-xs font-semibold rounded-xl border border-teal-200">
                          ✓ {deliv}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
