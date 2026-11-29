import React from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { FolderKanban, CheckCircle2, Circle, ArrowRight, Code, Sparkles, Award } from 'lucide-react';

export const ProjectHub: React.FC = () => {
  const { profile, projects, toggleProjectCompletion } = useCareer();
  const targetRole = CAREER_PROFILES.find(c => c.title.toLowerCase() === profile.preferredCareer.toLowerCase()) || CAREER_PROFILES[0];

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Applied Portfolio Project Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Tailored Projects for {profile.preferredCareer}</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Build production-grade portfolio projects aligned with your target role skill requirements and identified learning gaps.
          </p>
        </div>
        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center">
          <div className="text-xs text-slate-400">Target Role Projects</div>
          <div className="text-2xl font-extrabold text-teal-400 mt-1">{targetRole.defaultProjects.length} Available</div>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {targetRole.defaultProjects.map((proj) => {
          const userProj = projects.find(p => p.id === proj.id);
          const isCompleted = userProj ? userProj.completed : false;

          return (
            <div 
              key={proj.id}
              className={`bg-white rounded-3xl p-6 sm:p-8 border shadow-sm transition ${
                isCompleted ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg border border-teal-200">
                      {proj.difficulty}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">Portfolio Value: <strong className="text-slate-800">{proj.portfolioValue}</strong></span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{proj.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">{proj.problem}</p>
                </div>

                <button
                  onClick={() => toggleProjectCompletion(proj.id)}
                  className={`px-5 py-3 rounded-2xl font-bold text-xs transition flex items-center gap-2 flex-shrink-0 ${
                    isCompleted 
                      ? 'bg-emerald-600 text-white shadow-md' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  <span>{isCompleted ? 'Project Completed' : 'Mark as Completed'}</span>
                </button>
              </div>

              {/* Tech Stack */}
              <div className="py-6 border-b border-slate-100">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Technology Stack</div>
                <div className="flex flex-wrap gap-2">
                  {proj.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Implementation Milestones */}
              <div className="pt-6 space-y-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Implementation Milestones</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {proj.milestones.map((milestone, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="w-6 h-6 bg-teal-100 text-teal-800 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="text-xs font-medium text-slate-800">{milestone}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100 flex items-center gap-3">
                  <Award className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <div className="text-xs text-slate-700">
                    <strong className="text-teal-900">Expected Output:</strong> {proj.expectedOutput}
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
