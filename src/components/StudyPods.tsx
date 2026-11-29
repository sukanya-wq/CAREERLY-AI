import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { Users, Sparkles, Plus, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { StudyPod } from '../types';

export const StudyPods: React.FC = () => {
  const { profile } = useCareer();
  const [pods, setPods] = useState<StudyPod[]>([
    {
      id: 'pod-1',
      name: 'AI & GenAI Builders Hub',
      careerFocus: 'AI/ML Engineer',
      membersCount: 14,
      activeTopic: 'Building RAG Pipelines with Vector DBs',
      recentActivity: 'Sarah shared a LangChain boilerplate repo 10m ago.'
    },
    {
      id: 'pod-2',
      name: 'Full-Stack SaaS Sprints',
      careerFocus: 'Full Stack Developer',
      membersCount: 22,
      activeTopic: 'Next.js & TypeScript Architecture',
      recentActivity: 'Alex completed Week 4 roadmap milestone!'
    },
    {
      id: 'pod-3',
      name: 'Cloud & Kubernetes Masters',
      careerFocus: 'Cloud Engineer',
      membersCount: 9,
      activeTopic: 'Terraform State Management Best Practices',
      recentActivity: 'David asked a question about AWS VPC peering.'
    }
  ]);

  const [joinedPods, setJoinedPods] = useState<string[]>(['pod-1']);

  const handleToggleJoin = (podId: string) => {
    if (joinedPods.includes(podId)) {
      setJoinedPods(prev => prev.filter(id => id !== podId));
    } else {
      setJoinedPods(prev => [...prev, podId]);
      alert('Successfully joined study pod! You are now connected with peers.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>Peer Study Pods & Accountability</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Collaborative Learning Pods</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Connect with peers pursuing {profile.preferredCareer} and similar roadmaps for mutual accountability, code reviews, and study sprints.
          </p>
        </div>
      </div>

      {/* Pods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pods.map(pod => {
          const isJoined = joinedPods.includes(pod.id);
          return (
            <div key={pod.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg border border-teal-200">
                    {pod.careerFocus}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                    <Users className="w-3.5 h-3.5" /> {pod.membersCount} members
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">{pod.name}</h3>
                  <p className="text-xs text-teal-800 font-medium">Topic: {pod.activeTopic}</p>
                </div>

                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  💬 {pod.recentActivity}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <button
                  onClick={() => handleToggleJoin(pod.id)}
                  className={`w-full py-3 text-xs font-bold rounded-xl transition ${
                    isJoined 
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md'
                  }`}
                >
                  {isJoined ? 'Joined Study Pod ✓' : 'Join Accountability Pod'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
