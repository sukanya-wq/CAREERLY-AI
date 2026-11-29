import React from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { BarChart3, CheckCircle2, AlertTriangle, XCircle, ArrowRight, Sparkles, Award } from 'lucide-react';

export const SkillGapAnalysis: React.FC = () => {
  const { profile, assessmentResults, calculateReadinessScore, setActiveTab } = useCareer();
  const targetRole = CAREER_PROFILES.find(c => c.title.toLowerCase() === profile.preferredCareer.toLowerCase()) || CAREER_PROFILES[0];
  const readinessScore = calculateReadinessScore(profile.preferredCareer);

  const latestAssessment = assessmentResults.find(a => a.roleTitle.toLowerCase() === profile.preferredCareer.toLowerCase());

  // Analyze skills
  const requiredSkills = targetRole.requiredSkills;
  const userSkills = profile.currentSkills;

  const matchedSkills = requiredSkills.filter(rs => 
    userSkills.some(us => us.toLowerCase().includes(rs.name.toLowerCase().split('/')[0].trim().toLowerCase()))
  );

  const missingSkills = requiredSkills.filter(rs => 
    !userSkills.some(us => us.toLowerCase().includes(rs.name.toLowerCase().split('/')[0].trim().toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Skill Gap & Readiness Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">{targetRole.title} Gap Analysis</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Transparent comparison of your demonstrated assessment scores and profile against target role requirements with weighted readiness scoring.
          </p>
        </div>
        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center min-w-[160px]">
          <div className="text-xs text-slate-400">Readiness Score</div>
          <div className="text-3xl font-extrabold text-teal-400 mt-1">{readinessScore}%</div>
        </div>
      </div>

      {/* Transparent Scoring Formula Explanation */}
      <div className="bg-teal-50 border border-teal-200 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-teal-600 text-white rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-lg text-slate-900">How Is Your Readiness Score Calculated?</h3>
        </div>
        <p className="text-slate-700 text-sm leading-relaxed">
          CAREERLY uses a transparent weighted algorithm rather than arbitrary AI percentages:
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700">
          <li className="bg-white p-4 rounded-xl border border-teal-200 space-y-1">
            <span className="font-bold text-teal-900">1. Assessment Score (40%)</span>
            <p>Directly derived from your quiz performance and correct answers on {targetRole.title} competencies.</p>
          </li>
          <li className="bg-white p-4 rounded-xl border border-teal-200 space-y-1">
            <span className="font-bold text-teal-900">2. Skill Match (45%)</span>
            <p>Ratio of required weighted skills present in your profile and verified background.</p>
          </li>
          <li className="bg-white p-4 rounded-xl border border-teal-200 space-y-1">
            <span className="font-bold text-teal-900">3. Roadmap Execution (15%)</span>
            <p>Progress on completed weekly learning tasks and hands-on project milestones.</p>
          </li>
        </ul>
        <p className="text-xs text-slate-500 italic pt-2">
          * Limitations: Score reflects foundational preparedness and self-reported skills; practical interview performance and production portfolios are also vital.
        </p>
      </div>

      {/* Strengths & Weaknesses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Strengths / Demonstrated Skills */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-200">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">Demonstrated Strengths</h3>
              <p className="text-xs text-slate-500">Skills matching target role requirements</p>
            </div>
          </div>

          <div className="space-y-3">
            {matchedSkills.length > 0 ? (
              matchedSkills.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="font-semibold text-sm text-slate-900">{s.name}</span>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg">
                    Weight: {s.weight}/5
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 italic p-4 bg-slate-50 rounded-xl">
                No direct matches found in your profile yet. Take the Skill Assessment or update your profile skills!
              </p>
            )}

            {userSkills.map((us, idx) => (
              <div key={`usr-${idx}`} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                  <span className="font-medium text-sm text-slate-800">{us}</span>
                </div>
                <span className="text-xs text-slate-500 font-medium">Self-Reported</span>
              </div>
            ))}
          </div>
        </div>

        {/* Missing Skills & Priorities */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center border border-rose-200">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">Skill Gaps & Priorities</h3>
              <p className="text-xs text-slate-500">High-priority areas to acquire</p>
            </div>
          </div>

          <div className="space-y-3">
            {missingSkills.length > 0 ? (
              missingSkills.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 bg-rose-50/50 rounded-2xl border border-rose-100">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-sm text-slate-900 block">{s.name}</span>
                      <span className="text-xs text-slate-500">Essential for {targetRole.title}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-lg">
                    Priority: {s.weight}/5
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-emerald-700 font-semibold p-4 bg-emerald-50 rounded-xl">
                Fantastic! You have covered all major skill requirements for this role.
              </p>
            )}
          </div>
        </div>

      </div>

      {/* Recommended Actions & CTA */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold mb-2">Ready to Bridge Your Skill Gaps?</h3>
          <p className="text-slate-300 text-sm max-w-xl">
            Generate your personalized AI learning roadmap now to convert these skill gaps into mastered milestones.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('roadmap')}
          className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-teal-500/25 transition flex items-center gap-2 flex-shrink-0"
        >
          <span>Generate AI Roadmap</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
