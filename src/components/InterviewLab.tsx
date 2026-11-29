import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { DEFAULT_INTERVIEW_QUESTIONS } from '../data/careerData';
import { InterviewFeedbackData } from '../types';
import { Mic2, Sparkles, Send, CheckCircle2, Award, ArrowRight, RotateCcw, BookOpen, Layers, Flame } from 'lucide-react';

export const InterviewLab: React.FC = () => {
  const { profile } = useCareer();
  const [labMode, setLabMode] = useState<'practice' | 'flashcards'>('practice');

  // Practice state
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<InterviewFeedbackData | null>(null);

  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteryRatings, setMasteryRatings] = useState<{ [id: string]: 'Needs Work' | 'Reviewing' | 'Mastered' }>({});

  const currentQ = DEFAULT_INTERVIEW_QUESTIONS[selectedQuestionIndex];

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim() || loading) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/gemini/interview-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: profile.preferredCareer,
          question: currentQ.question,
          userAnswer,
          questionType: currentQ.type
        })
      });
      if (!res.ok) throw new Error('Failed to evaluate interview answer');
      const data = await res.json();
      setFeedback(data);
    } catch (err) {
      console.error(err);
      alert('Failed to get AI interview feedback. Please check API key in Settings > Secrets.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetMastery = (qId: string, rating: 'Needs Work' | 'Reviewing' | 'Mastered') => {
    setMasteryRatings(prev => ({ ...prev, [qId]: rating }));
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <Mic2 className="w-3.5 h-3.5" />
            <span>AI Mock Interview & Flashcard Lab</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Interview Prep & Mastery Deck</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Practice technical and behavioral questions with instant AI feedback or review interactive digital flashcards with concept mastery ratings.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setLabMode('practice')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              labMode === 'practice' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mic2 className="w-3.5 h-3.5" />
            <span>Mock Interview</span>
          </button>
          <button
            onClick={() => setLabMode('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              labMode === 'flashcards' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Mastery Flashcards</span>
          </button>
        </div>
      </div>

      {labMode === 'practice' ? (
        <>
          {/* Question Selector Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {DEFAULT_INTERVIEW_QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => {
                  setSelectedQuestionIndex(idx);
                  setUserAnswer('');
                  setFeedback(null);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition whitespace-nowrap flex items-center gap-2 ${
                  selectedQuestionIndex === idx 
                    ? 'bg-teal-600 text-white shadow-md' 
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>Q{idx + 1}: {q.topic}</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] ${q.type === 'Technical' ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'}`}>
                  {q.type}
                </span>
              </button>
            ))}
          </div>

          {/* Question Card & Answer Form */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-lg">
                {currentQ.type} Question • {currentQ.topic}
              </span>
              <span className="text-xs text-slate-500">Target Role: {profile.preferredCareer}</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 leading-snug">
              "{currentQ.question}"
            </h3>

            <form onSubmit={handleSubmitAnswer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Answer / Approach</label>
                <textarea
                  rows={6}
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  placeholder="Type your structured answer here (e.g. mention architecture, trade-offs, scaling, or STAR method for behavioral)..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !userAnswer.trim()}
                  className="px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-teal-600/20 transition flex items-center gap-2"
                >
                  <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : 'animate-pulse'}`} />
                  <span>{loading ? 'Evaluating with AI...' : 'Submit for AI Feedback'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Feedback Result Card */}
          {feedback && (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="text-xs font-bold text-teal-700 uppercase tracking-wider mb-1">AI Interview Evaluation</div>
                  <h3 className="text-2xl font-extrabold text-slate-900">Performance Feedback</h3>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200">
                  <Award className="w-6 h-6 text-teal-600" />
                  <div>
                    <div className="text-xs text-slate-500">Score</div>
                    <div className="text-2xl font-extrabold text-slate-900">{feedback.score} / 100</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 space-y-3">
                  <h4 className="font-bold text-sm text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Strengths Demonstrated</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {feedback.strengths?.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100 space-y-3">
                  <h4 className="font-bold text-sm text-amber-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Missing Concepts & Improvements</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {feedback.missingConcepts?.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-900">Improved Sample Answer</h4>
                <p className="text-xs text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 font-mono">
                  {feedback.improvedSampleAnswer}
                </p>
              </div>

              {feedback.keyTips && feedback.keyTips.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider mb-2">Key Pro Tips</h4>
                  <div className="flex flex-wrap gap-2">
                    {feedback.keyTips.map((tip, idx) => (
                      <span key={idx} className="px-3 py-1 bg-teal-50 text-teal-800 text-xs font-semibold rounded-xl border border-teal-200">
                        💡 {tip}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        /* Flashcards & Mastery Tracker Mode */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Flashcard {flashcardIndex + 1} of {DEFAULT_INTERVIEW_QUESTIONS.length}
            </span>
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Mastery: <strong className="text-slate-900">{masteryRatings[DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].id] || 'Unrated'}</strong>
            </span>
          </div>

          {/* Interactive Flashcard */}
          <div 
            onClick={() => setIsFlipped(prev => !prev)}
            className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-10 min-h-[320px] shadow-xl flex flex-col justify-between cursor-pointer border border-slate-700 transition transform hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-teal-500/20 text-teal-400 text-xs font-bold rounded-lg">
                {DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].type} • {DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].topic}
              </span>
              <span className="text-xs text-slate-400">Click card to flip ↻</span>
            </div>

            <div className="my-8 text-center space-y-4">
              {!isFlipped ? (
                <h3 className="text-2xl font-bold tracking-tight">
                  "{DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].question}"
                </h3>
              ) : (
                <div className="space-y-3 text-left">
                  <div className="text-xs font-bold text-teal-400 uppercase tracking-wider">Key Concepts & Sample Points:</div>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].sampleKeyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-teal-400 font-bold">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="text-center text-xs text-slate-400 font-medium">
              {!isFlipped ? 'Reveal Answer & Key Points' : 'Back to Question'}
            </div>
          </div>

          {/* Mastery Rating Buttons */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Rate Your Concept Mastery:</span>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {(['Needs Work', 'Reviewing', 'Mastered'] as const).map((rating) => {
                const currentRating = masteryRatings[DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].id];
                const isSelected = currentRating === rating;
                return (
                  <button
                    key={rating}
                    onClick={() => handleSetMastery(DEFAULT_INTERVIEW_QUESTIONS[flashcardIndex].id, rating)}
                    className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition border ${
                      isSelected 
                        ? rating === 'Mastered' ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : rating === 'Reviewing' ? 'bg-amber-500 text-white border-amber-500 shadow-md' : 'bg-rose-600 text-white border-rose-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    {rating === 'Mastered' ? '🟢 Mastered' : rating === 'Reviewing' ? '🟡 Reviewing' : '🔴 Needs Work'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flashcard Navigation */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex(prev => (prev > 0 ? prev - 1 : DEFAULT_INTERVIEW_QUESTIONS.length - 1));
              }}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition"
            >
              Previous Card
            </button>
            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex(prev => (prev < DEFAULT_INTERVIEW_QUESTIONS.length - 1 ? prev + 1 : 0));
              }}
              className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center gap-2"
            >
              <span>Next Card</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
