import React from 'react';
import { Star } from 'lucide-react';
import CustomButton from '../../../common/CustomButton';

const ProblemCard = ({ problem, onSolve, isSolved }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'medium': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'hard': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const getTypeColor = (type) => {
    return type === 'LLD' 
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200' 
      : 'text-teal-700 bg-teal-50 border-teal-200';
  };

  return (
    <div className="bg-white rounded-2xl border border-emerald-200 hover:shadow-lg transition-all duration-300">
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-900 hover:text-emerald-600 cursor-pointer leading-tight">
            {problem.title}
          </h3>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getTypeColor(problem.type)}`}>
              {problem.type}
            </span>
            <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
          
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

export default ProblemCard;