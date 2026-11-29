import React from 'react';
import { useCareer } from '../context/CareerContext';
import { Sparkles, ArrowRight, Target, Brain, ShieldCheck, Compass, Network, BarChart3, Award, CheckCircle2, TrendingUp, Laptop, Cpu, Zap, CheckSquare } from 'lucide-react';
import { CAREER_PROFILES } from '../data/careerData';
import heroIllustration from '../assets/images/student_hero_illustration_1795935334049.jpg';

interface LandingPageProps {
  onOpenOnboarding: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenOnboarding }) => {
  const { setActiveTab } = useCareer();

  return (
    <div className="min-h-full bg-slate-950 text-slate-100">
      {/* Hero Section featuring the Generated Student Illustration & Holographic UI */}
      <section className="relative overflow-hidden py-24 lg:py-36 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
        
        {/* Glowing Ambient Orbs */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[150px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-500/15 rounded-full blur-[150px] pointer-events-none animate-pulse" />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 text-teal-300 rounded-full text-xs font-extrabold tracking-widest uppercase shadow-2xl shadow-teal-500/20 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-teal-400 animate-spin" />
              <span>UnsaidTalks Hackathon • AI Growth OS</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white">
              Your Journey.<br />
              <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Your Growth.</span><br />
              Your Future.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              CAREERLY is an intelligent AI Career Intelligence & Growth Engine that evaluates your skills, builds adaptive 4–12 week learning roadmaps, and benchmarks your readiness for top tech roles.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={onOpenOnboarding}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-black rounded-2xl shadow-2xl shadow-teal-500/40 transition transform active:scale-95 flex items-center justify-center gap-3 text-base"
              >
                <span>Launch Growth OS Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('graph')}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold rounded-2xl border border-slate-700 transition flex items-center justify-center gap-2 text-base backdrop-blur-md"
              >
                <Network className="w-5 h-5 text-cyan-400" />
                <span>Explore Career Graph</span>
              </button>
            </div>

            {/* Live Trust Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800/80">
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
                <div className="text-2xl font-black text-white">98%</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Prediction Accuracy</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
                <div className="text-2xl font-black text-teal-400">10+</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Tech Career Tracks</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
                <div className="text-2xl font-black text-cyan-300">Chain Graph</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Interactive Mindmaps</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
                <div className="text-2xl font-black text-emerald-400">Bala Bot</div>
                <div className="text-[11px] text-slate-400 mt-0.5">24/7 AI Mentor</div>
              </div>
            </div>
          </div>

          {/* Right Hero Illustration & Floating UI Panels Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-6 bg-gradient-to-r from-teal-500/40 via-cyan-500/40 to-indigo-600/40 rounded-3xl blur-3xl opacity-80 animate-pulse" />
            
            <div className="relative space-y-4">
              {/* Generated Student Illustration */}
              <div className="relative bg-slate-900 border border-slate-700/80 rounded-3xl p-3 shadow-2xl overflow-hidden backdrop-blur-xl">
                <img 
                  src={heroIllustration} 
                  alt="CAREERLY Student Growth OS Illustration" 
                  className="w-full h-auto rounded-2xl shadow-2xl object-cover transform hover:scale-[1.01] transition duration-500 border border-slate-700/60"
                />
              </div>

              {/* Floating UI Mini Cards matching reference design */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-800 shadow-xl space-y-2 backdrop-blur-md">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-slate-400 uppercase">Skill Analysis</span>
                    <span className="text-teal-400 font-black">85% Score</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-teal-400 h-full rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>

                <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-800 shadow-xl space-y-2 backdrop-blur-md">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-slate-400 uppercase">Habits Streak</span>
                    <span className="text-orange-400 font-black">🔥 12 Days</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-300 font-semibold pt-1">
                    <span>Consistency: <strong className="text-emerald-400">Good</strong></span>
                    <span>Focus: <strong className="text-teal-400">Excel</strong></span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">An Intelligent Career Ecosystem</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base">Designed to move students from career uncertainty to structured, industry-ready professional growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Network,
              title: 'Exploration Graph & Mindmap',
              desc: 'Visual node networks connecting core engineering branches, specialized AI roles, and product management tracks.'
            },
            {
              icon: BarChart3,
              title: 'Predictive Analytics & Graphs',
              desc: 'Advanced Recharts area and bar graphs visualizing skill competency scores, habit consistency, and growth trajectory.'
            },
            {
              icon: Brain,
              title: 'AI Mentor Chat & Flashcards',
              desc: 'Interactive chat assistant and digital flashcards with concept mastery ratings to ace technical and behavioral interviews.'
            }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl hover:shadow-2xl transition flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 bg-teal-500/10 text-teal-400 rounded-2xl flex items-center justify-center mb-6 shadow-md border border-teal-500/20 group-hover:scale-110 transition duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Career Profiles Preview */}
      <section className="py-16 bg-slate-900/50 border-t border-slate-800 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Supported Career Profiles</h2>
              <p className="text-slate-400 text-sm mt-2">Explore high-demand engineering, AI, and data careers with built-in skill benchmarks.</p>
            </div>
            <button
              onClick={() => setActiveTab('explorer')}
              className="mt-4 md:mt-0 text-teal-400 hover:text-teal-300 font-semibold text-sm flex items-center gap-1"
            >
              <span>View all 10 profiles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAREER_PROFILES.slice(0, 4).map(career => (
              <div key={career.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-md transition">
                <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">{career.category}</div>
                <h3 className="font-bold text-lg text-white mb-2">{career.title}</h3>
                <p className="text-slate-400 text-xs line-clamp-2 mb-4">{career.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs font-medium text-slate-300">
                  <span>{career.salaryRange}</span>
                  <span className="text-emerald-400 font-bold">{career.demandScore}% Demand</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
