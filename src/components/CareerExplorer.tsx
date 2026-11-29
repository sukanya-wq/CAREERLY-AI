import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { Compass, Sparkles, Search, CheckCircle2, ArrowRight, DollarSign, TrendingUp, BookOpen, Layers } from 'lucide-react';

export const CareerExplorer: React.FC = () => {
  const { profile, updateProfile, setActiveTab } = useCareer();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<any | null>(null);

  const categories = ['All', 'Artificial Intelligence', 'Software Engineering', 'Data & Analytics', 'Infrastructure & DevOps', 'Security & Compliance'];

  const filteredCareers = CAREER_PROFILES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleSelectCareer = (careerTitle: string) => {
    updateProfile({ preferredCareer: careerTitle });
    alert(`Target career updated to ${careerTitle}! Your roadmap and readiness score have been updated.`);
  };

  const handleGetAIRecommendations = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/gemini/career-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      });
      if (!res.ok) throw new Error('AI recommendation failed');
      const data = await res.json();
      setAiRecommendations(data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch AI career recommendations. Please verify your API key in Settings > Secrets.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Compass className="w-3.5 h-3.5" />
            <span>Career Discovery Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Explore Tech Careers</h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            Browse 10 industry-standard technical roles with salary benchmarks, required skills, and key responsibilities, or let Gemini AI analyze your profile for the best-fit match.
          </p>
        </div>
        <button
          onClick={handleGetAIRecommendations}
          disabled={aiLoading}
          className="px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 disabled:opacity-50 text-white font-bold text-sm rounded-2xl shadow-lg shadow-teal-500/20 transition flex items-center gap-2 flex-shrink-0"
        >
          <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : 'animate-pulse'}`} />
          <span>{aiLoading ? 'Analyzing Profile...' : 'AI Career Matchmaker'}</span>
        </button>
      </div>

      {/* AI Recommendations Modal / Box if available */}
      {aiRecommendations && (
        <div className="bg-teal-50 border border-teal-200 rounded-3xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Gemini AI Career Analysis</h3>
                <p className="text-xs text-slate-600">Tailored top recommendations based on your degree and current skills</p>
              </div>
            </div>
            <button onClick={() => setAiRecommendations(null)} className="text-xs font-semibold text-teal-800 hover:underline">
              Dismiss
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiRecommendations.recommendations?.map((rec: any, idx: number) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-teal-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-teal-700 uppercase">Match Score</span>
                    <span className="px-2.5 py-0.5 bg-teal-100 text-teal-800 text-xs font-extrabold rounded-full">{rec.matchScore}%</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 mb-2">{rec.careerTitle}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed mb-4">{rec.reasoning}</p>
                </div>
                <button
                  onClick={() => handleSelectCareer(rec.careerTitle)}
                  className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition"
                >
                  Set as Target Career
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search careers, skills, or descriptions..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Career Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map(career => {
          const isCurrentTarget = profile.preferredCareer.toLowerCase() === career.title.toLowerCase();
          return (
            <div key={career.id} className={`bg-white rounded-3xl p-6 border shadow-sm transition flex flex-col justify-between ${isCurrentTarget ? 'border-teal-500 ring-2 ring-teal-500/20' : 'border-slate-200 hover:shadow-md'}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">{career.category}</span>
                  {isCurrentTarget ? (
                    <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-full border border-teal-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Current Target</span>
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600">{career.demandScore}% Demand</span>
                  )}
                </div>

                <h3 className="font-extrabold text-xl text-slate-900 mb-2">{career.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">{career.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Average Salary</span>
                    <span className="font-bold text-slate-900">{career.salaryRange}</span>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Key Required Skills</div>
                    <div className="flex flex-wrap gap-1">
                      {career.requiredSkills.slice(0, 5).map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-md">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => handleSelectCareer(career.title)}
                  disabled={isCurrentTarget}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl transition ${
                    isCurrentTarget 
                      ? 'bg-teal-50 text-teal-700 border border-teal-200 cursor-default' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
                  }`}
                >
                  {isCurrentTarget ? 'Active Target Role' : 'Set as Target'}
                </button>
                <button
                  onClick={() => {
                    handleSelectCareer(career.title);
                    setActiveTab('assessment');
                  }}
                  className="px-4 py-3 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs rounded-xl transition border border-teal-200"
                >
                  Take Quiz
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
