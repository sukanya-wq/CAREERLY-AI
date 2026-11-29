import React, { useState, useEffect } from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREER_PROFILES } from '../data/careerData';
import { QuizQuestion, AssessmentResult } from '../types';
import { ClipboardCheck, Sparkles, CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';

export const SkillAssessment: React.FC = () => {
  const { profile, saveAssessmentResult, setActiveTab } = useCareer();
  const targetCareer = CAREER_PROFILES.find(c => c.title.toLowerCase() === profile.preferredCareer.toLowerCase()) || CAREER_PROFILES[0];

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    // Shuffle questions or take built-in questions
    const shuffled = [...targetCareer.builtInQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
  }, [profile.preferredCareer]);

  if (questions.length === 0) return <div>Loading assessment questions...</div>;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    const skillBreakdown: { [skill: string]: { correct: number; total: number } } = {};

    questions.forEach(q => {
      const userAns = selectedAnswers[q.id];
      const isCorrect = userAns === q.correctAnswerIndex;
      if (isCorrect) correctCount++;

      if (!skillBreakdown[q.skillTag]) {
        skillBreakdown[q.skillTag] = { correct: 0, total: 0 };
      }
      skillBreakdown[q.skillTag].total++;
      if (isCorrect) {
        skillBreakdown[q.skillTag].correct++;
      }
    });

    const scorePct = Math.round((correctCount / questions.length) * 100);

    const assessmentRes: AssessmentResult = {
      roleId: targetCareer.id,
      roleTitle: targetCareer.title,
      date: new Date().toLocaleDateString(),
      score: scorePct,
      totalQuestions: questions.length,
      correctCount,
      skillBreakdown,
      answers: selectedAnswers
    };

    saveAssessmentResult(assessmentRes);
    setResult(assessmentRes);
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    const shuffled = [...targetCareer.builtInQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-xs font-semibold">
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Interactive Skill Assessment</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">{targetCareer.title} Evaluation</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Test your core competency across 10 randomized technical questions. Answers are evaluated upon final submission to generate your skill gap analysis.
          </p>
        </div>
        <div className="bg-slate-800 px-5 py-3 rounded-2xl border border-slate-700 text-center">
          <div className="text-xs text-slate-400">Target Role</div>
          <div className="text-sm font-bold text-teal-400">{targetCareer.title}</div>
        </div>
      </div>

      {/* Quiz Completion Result View */}
      {isSubmitted && result ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-8 animate-fadeIn">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-3xl flex items-center justify-center mx-auto border border-teal-200 shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">Assessment Completed!</h2>
            <p className="text-slate-600 text-sm">Here is your performance breakdown for {targetCareer.title}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="text-xs font-bold text-slate-500 uppercase">Final Score</div>
              <div className="text-4xl font-extrabold text-teal-600 mt-2">{result.score}%</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="text-xs font-bold text-slate-500 uppercase">Correct Answers</div>
              <div className="text-4xl font-extrabold text-slate-900 mt-2">{result.correctCount} / {result.totalQuestions}</div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="text-xs font-bold text-slate-500 uppercase">Readiness Impact</div>
              <div className="text-4xl font-extrabold text-emerald-600 mt-2">+{Math.round(result.score * 0.4)}%</div>
            </div>
          </div>

          {/* Skill Wise Breakdown */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-slate-900">Skill-wise Performance Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(result.skillBreakdown).map(([skill, data]: [string, any], idx) => {
                const pct = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{skill}</span>
                      <span className={pct >= 70 ? 'text-emerald-600' : 'text-amber-600'}>{data.correct}/{data.total} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${pct >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="font-bold text-lg text-slate-900">Question & Explanation Review</h3>
            <div className="space-y-4">
              {questions.map((q, qIdx) => {
                const userAns = selectedAnswers[q.id];
                const isCorrect = userAns === q.correctAnswerIndex;
                return (
                  <div key={q.id} className={`p-5 rounded-2xl border ${isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'}`}>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <span className="text-xs font-bold text-slate-500">Question {qIdx + 1} • {q.skillTag}</span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md">
                          <XCircle className="w-3.5 h-3.5" /> Incorrect
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-slate-900 text-sm mb-3">{q.question}</p>
                    <div className="text-xs space-y-1 text-slate-700 mb-3">
                      <div>Your Answer: <span className={isCorrect ? 'font-bold text-emerald-700' : 'font-bold text-rose-700'}>{q.options[userAns] ?? 'No Answer'}</span></div>
                      {!isCorrect && <div>Correct Answer: <span className="font-bold text-emerald-700">{q.options[q.correctAnswerIndex]}</span></div>}
                    </div>
                    <div className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                      <span className="font-bold text-slate-800">Explanation:</span> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-200 justify-end">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl transition flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
            <button
              onClick={() => setActiveTab('gaps')}
              className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-teal-600/20 transition flex items-center justify-center gap-2"
            >
              <span>View Skill Gap Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Active Quiz View */
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-8">
          
          {/* Progress Bar & Counter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-teal-600 h-full rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
            </div>
          </div>

          {/* Question Card */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-teal-50 text-teal-800 text-xs font-bold rounded-lg border border-teal-200">
              Skill Focus: {currentQ.skillTag}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h2>

            <div className="space-y-3">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentQ.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-center gap-4 ${
                      isSelected 
                        ? 'bg-teal-50 border-teal-500 ring-2 ring-teal-500/20 text-teal-950 font-semibold' 
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${isSelected ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-100 text-slate-600 border-slate-300'}`}>
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span className="text-sm flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-200">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-sm rounded-xl transition"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center gap-2"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center gap-2"
              >
                <span>Submit Assessment</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
