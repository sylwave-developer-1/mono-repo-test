import React from 'react';
import { Globe, Zap } from 'lucide-react';
import CustomButton from '../../../common/CustomButton';

const ProblemOfDayCard = ({ problem, type, onSolve, isSolved }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'medium': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'hard': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-emerald-200 hover:shadow-lg transition-all duration-300 ring-1 ring-emerald-100">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-8 h-8 ${type === 'HLD' ? 'bg-teal-100' : 'bg-emerald-100'} rounded-lg flex items-center justify-center`}>
            {type === 'HLD' ? <Globe className="w-4 h-4 text-teal-600" /> : <Zap className="w-4 h-4 text-emerald-600" />}
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            {type === 'HLD' ? 'High Level Design' : 'Low Level Design'}
          </h3>
        </div>
        
        <h4 className="text-lg font-semibold text-gray-900 hover:text-emerald-600 cursor-pointer mb-3">
          {problem.title}
        </h4>
        
        <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
          {problem.description}
        </p>

        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
          
          <CustomButton
            onClick={onSolve}
            title={isSolved ? 'Solved' : 'Solve'}
            className={isSolved ? '!from-gray-200 !to-gray-300 !text-gray-600 hover:!from-gray-300 hover:!to-gray-400' : ''}
          />
        </div>
      </div>
    </div>
  );
};

export default ProblemOfDayCard;