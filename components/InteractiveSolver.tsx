import React, { useState } from 'react';
import { MentalModel } from '../types';
import { solveProblemWithModel } from '../services/geminiService';
import { Sparkles, Send, ArrowRight } from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';

interface InteractiveSolverProps {
  model: MentalModel;
}

export const InteractiveSolver: React.FC<InteractiveSolverProps> = ({ model }) => {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim()) return;

    setIsLoading(true);
    const result = await solveProblemWithModel(model.name, problem);
    setSolution(result);
    setIsLoading(false);
  };

  return (
    <div className="mt-12 bg-slate-800/30 border border-slate-700 rounded-2xl overflow-hidden">
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
             <Sparkles className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Apply {model.name}</h3>
            <p className="text-slate-400 text-sm">Describe a situation or decision you're facing. The AI will analyze it using this model.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="E.g., I'm trying to decide whether to quit my job to start a business, but I'm worried about the salary loss..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-[120px] resize-none"
            disabled={isLoading}
          />
          <div className="absolute bottom-4 right-4">
            <button
              type="submit"
              disabled={isLoading || !problem.trim()}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all
                ${isLoading || !problem.trim() 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/20'
                }
              `}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">Thinking...</span>
              ) : (
                <>Analyze <Send className="w-3 h-3" /></>
              )}
            </button>
          </div>
        </form>

        {solution && (
          <div className="mt-8 pt-8 border-t border-slate-700/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <ArrowRight className="w-4 h-4" /> Analysis Result
            </h4>
            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
              <MarkdownRenderer content={solution} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
