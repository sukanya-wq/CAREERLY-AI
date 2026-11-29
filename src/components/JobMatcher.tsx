import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { Briefcase, Sparkles, CheckCircle2, ArrowRight, Building, MapPin, DollarSign } from 'lucide-react';
import { JobOpening } from '../types';

export const JobMatcher: React.FC = () => {
  const { profile, calculateReadinessScore } = useCareer();
  const readinessScore = calculateReadinessScore(profile.preferredCareer);

  const sampleJobs: JobOpening[] = [
    {
      id: 'job-1',
      title: `Junior ${profile.preferredCareer}`,
      company: 'TechCorp Innovations',
      location: 'San Francisco, CA (Remote)',
      type: 'Full-time',
      salary: '$115,000 - $140,000',
      requiredSkills: ['Python', 'React', 'SQL', 'Git'],
      description: 'Looking for a passionate junior engineer to build scalable web apps and AI integrations with rapid mentorship.'
    },
    {
      id: 'job-2',
      title: `${profile.preferredCareer} Intern (Summer 2026)`,
      company: 'AlphaScale AI',
      location: 'New York, NY (Hybrid)',
      type: 'Internship',
      salary: '$55 / hour',
      requiredSkills: ['Python', 'JavaScript', 'Problem Solving'],
      description: 'Join our elite engineering team for an immersive 12-week internship building next-gen developer tools.'
    },
    {
      id: 'job-3',
      title: `Associate ${profile.preferredCareer}`,
      company: 'DataPulse Global',
      location: 'Austin, TX (Remote)',
      type: 'Full-time',
      salary: '$105,000 - $130,000',
      requiredSkills: ['REST APIs', 'Cloud', 'SQL'],
      description: 'Build robust backend architectures and high-throughput microservices in a collaborative environment.'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Job & Internship Matching Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Openings Matched to Your Readiness</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Real-time matching against active entry-level job listings based on your readiness score ({readinessScore}%) and verified skill stack.
          </p>
        </div>
        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center">
          <div className="text-xs text-slate-400">Your Match Readiness</div>
          <div className="text-3xl font-extrabold text-teal-400 mt-1">{readinessScore}%</div>
        </div>
      </div>

      {/* Job List */}
      <div className="space-y-6">
        {sampleJobs.map(job => {
          // Calculate dynamic match
          const matchedCount = job.requiredSkills.filter(s => profile.currentSkills.includes(s)).length;
          const jobMatchPct = Math.min(98, Math.max(60, Math.round((matchedCount / job.requiredSkills.length) * 40 + readinessScore * 0.6)));

          return (
            <div key={job.id} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg border border-teal-200">
                    {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                    <Sparkles className="w-3.5 h-3.5" /> {jobMatchPct}% Profile Match
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-1">
                    <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-slate-400" /> {job.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-slate-400" /> {job.salary}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">{job.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {job.requiredSkills.map((sk, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => alert(`Application packet generated for ${job.title} at ${job.company}! Your CAREERLY readiness certificate was attached.`)}
                className="px-6 py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-teal-600/20 transition flex items-center gap-2 flex-shrink-0"
              >
                <span>Apply with CAREERLY Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};
