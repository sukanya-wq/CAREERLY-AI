import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { Network, Sparkles, ArrowRight, CheckCircle2, Cpu, Code, Database, Shield, Layers, BarChart3, TrendingUp } from 'lucide-react';

export const CareerExplorationGraph: React.FC = () => {
  const { profile, updateProfile } = useCareer();
  const [selectedRole, setSelectedRole] = useState(CAREER_PROFILES[0]);

  const centralNode = {
    title: 'CAREER EXPLORATION & AI ROADMAP',
    subtitle: 'Glowing AI Intelligence Hub'
  };

  const domainHubs = [
    {
      id: 'software',
      title: 'SOFTWARE ENGINEERING',
      icon: Code,
      glowColor: 'from-cyan-400 to-blue-600',
      roles: ['Software Engineer', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Cloud Engineer', 'DevOps Engineer']
    },
    {
      id: 'ai',
      title: 'AI & DATA SPECIALIST',
      icon: Cpu,
      glowColor: 'from-purple-400 to-indigo-600',
      roles: ['AI/ML Engineer', 'Data Scientist', 'Data Analyst', 'Cybersecurity Analyst']
    }
  ];

  return (
    <div className="space-y-10 animate-fadeIn max-w-7xl mx-auto bg-slate-950 text-slate-100 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
      
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10 border-b border-slate-800 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 rounded-full text-xs font-bold tracking-wider uppercase shadow-lg shadow-cyan-500/20">
            <Network className="w-4 h-4 animate-spin" />
            <span>Interactive Chain Mindmap Network</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
            Exploration Graph & Chain Network
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            Click any glowing node in the career chain to inspect required competencies, match your profile, and set your target path instantly.
          </p>
        </div>

        <div className="bg-slate-900/90 px-5 py-3 rounded-2xl border border-slate-700/80 shadow-lg flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
          <div className="text-xs">
            <div className="text-slate-400">Current Target Role</div>
            <div className="font-bold text-teal-300">{profile.preferredCareer}</div>
          </div>
        </div>
      </div>

      {/* Chain Mindmap Visualization Container */}
      <div className="relative py-8 px-4 flex flex-col items-center justify-center space-y-12 z-10">
        
        {/* Central Hub Node */}
        <div className="relative z-20 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse" />
          <div className="relative px-8 py-5 bg-slate-900 border-2 border-cyan-400 rounded-2xl text-center shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>{centralNode.subtitle}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-wider">{centralNode.title}</h2>
          </div>
        </div>

        {/* Connecting Chains */}
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
          {domainHubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <div key={hub.id} className="relative flex flex-col items-center space-y-6">
                
                {/* Domain Hub Node */}
                <div className="relative group w-full">
                  <div className={`absolute -inset-1 bg-gradient-to-r ${hub.glowColor} rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition duration-300`} />
                  <div className="relative px-6 py-4 bg-slate-900 border border-slate-700 rounded-2xl flex items-center justify-between shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${hub.glowColor} flex items-center justify-center text-white shadow-md`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Specialization Domain</div>
                        <h3 className="font-extrabold text-white text-base tracking-wide">{hub.title}</h3>
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg border border-slate-700">
                      {hub.roles.length} Roles
                    </span>
                  </div>
                </div>

                {/* Branching Child Nodes (Chain Links) */}
                <div className="w-full space-y-3 pl-4 sm:pl-8 border-l-2 border-slate-800 relative">
                  {hub.roles.map((roleTitle, rIdx) => {
                    const careerObj = CAREER_PROFILES.find(c => c.title === roleTitle) || CAREER_PROFILES[0];
                    const isSelected = selectedRole.title === roleTitle;
                    const isTarget = profile.preferredCareer === roleTitle;

                    return (
                      <div
                        key={rIdx}
                        onClick={() => setSelectedRole(careerObj)}
                        className={`group relative p-4 rounded-2xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                          isSelected 
                            ? 'bg-slate-800 border-cyan-400 shadow-lg shadow-cyan-500/20 ring-2 ring-cyan-400/30' 
                            : 'bg-slate-900/80 border-slate-800 hover:border-slate-600 hover:bg-slate-900 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${isTarget ? 'bg-emerald-400 shadow-md shadow-emerald-400/50 animate-ping' : 'bg-cyan-500 group-hover:scale-125 transition'}`} />
                          <div>
                            <div className="font-bold text-sm text-white flex items-center gap-2">
                              <span>{roleTitle}</span>
                              {isTarget && <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-semibold">Target</span>}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">{careerObj.salaryRange} • Demand: {careerObj.demandScore}%</div>
                          </div>
                        </div>

                        <button className="p-2 rounded-xl bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-400 transition">
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* BOTTOM STATS SECTION: Skill Analysis (Vertical), Round Gaps, Tabular Career Path Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 border-t border-slate-800 relative z-10">
        
        {/* 1. Vertical Skill Analysis Bar Graph Widget */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <span>Skill Analysis: {selectedRole.title}</span>
            </h4>
            <span className="text-xs text-cyan-400 font-bold">Verified</span>
          </div>

          <div className="grid grid-cols-3 gap-3 h-48 items-end pt-4 px-2 bg-slate-950 rounded-2xl border border-slate-800/80">
            {[
              { label: 'Algorithms', val: 95, color: 'from-cyan-500 to-blue-600' },
              { label: 'System Design', val: 88, color: 'from-purple-500 to-indigo-600' },
              { label: 'Coding', val: 92, color: 'from-teal-500 to-emerald-600' }
            ].map((bar, i) => (
              <div key={i} className="flex flex-col items-center h-full justify-end gap-2">
                <span className="text-[11px] font-bold text-slate-300">{bar.val}%</span>
                <div className={`w-full bg-gradient-to-t ${bar.color} rounded-t-xl transition-all duration-500 shadow-lg`} style={{ height: `${bar.val}%` }} />
                <span className="text-[10px] text-slate-400 truncate max-w-full">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Round / Circular Skill Development Gaps Widget */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Skill Development Gaps</span>
            </h4>
            <span className="text-xs text-purple-400 font-bold">Target Gaps</span>
          </div>

          <div className="grid grid-cols-2 gap-4 py-6 bg-slate-950 rounded-2xl border border-slate-800/80 items-center justify-center">
            
            {/* Round Meter 1 */}
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" stroke="#1e293b" strokeWidth="6" fill="transparent" />
                  <circle cx="40" cy="40" r="32" stroke="#06b6d4" strokeWidth="6" strokeDasharray="201" strokeDashoffset="201 * (1 - 0.45)" strokeLinecap="round" fill="transparent" />
                </svg>
                <div className="absolute text-sm font-extrabold text-white">45%</div>
              </div>
              <span className="text-xs text-slate-400 mt-2 font-medium">Deep Learning</span>
            </div>

            {/* Round Meter 2 */}
            <div className="flex flex-col items-center">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" stroke="#1e293b" strokeWidth="6" fill="transparent" />
                  <circle cx="40" cy="40" r="32" stroke="#a855f7" strokeWidth="6" strokeDasharray="201" strokeDashoffset="201 * (1 - 0.60)" strokeLinecap="round" fill="transparent" />
                </svg>
                <div className="absolute text-sm font-extrabold text-white">60%</div>
              </div>
              <span className="text-xs text-slate-400 mt-2 font-medium">Leadership (PM)</span>
            </div>

          </div>
        </div>

        {/* 3. Tabular Career Path Progress Matrix */}
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Career Path Progress Matrix</span>
            </h4>
            <span className="text-xs text-emerald-400 font-bold">L4 - L6 Path</span>
          </div>

          <div className="overflow-x-auto bg-slate-950 rounded-2xl border border-slate-800/80 p-3">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase">
                  <th className="pb-2 font-bold">Milestone</th>
                  <th className="pb-2 font-bold">Level</th>
                  <th className="pb-2 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                <tr>
                  <td className="py-2.5 font-semibold text-slate-200">Foundations</td>
                  <td className="py-2.5 text-slate-400">L3</td>
                  <td className="py-2.5"><span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold rounded text-[10px]">Completed ✓</span></td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-200">Current Role</td>
                  <td className="py-2.5 text-cyan-400 font-bold">L4</td>
                  <td className="py-2.5"><span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 font-bold rounded text-[10px]">In Progress</span></td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-200">Senior Path</td>
                  <td className="py-2.5 text-purple-400 font-bold">L5</td>
                  <td className="py-2.5"><span className="px-2 py-0.5 bg-slate-800 text-slate-400 font-medium rounded text-[10px]">Target Role</span></td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-200">Staff Principal</td>
                  <td className="py-2.5 text-amber-400 font-bold">L6</td>
                  <td className="py-2.5"><span className="px-2 py-0.5 bg-slate-800 text-slate-400 font-medium rounded text-[10px]">Future Goal</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
