import React from 'react';
import ProblemOfDayCard from '../problems-cards/ProblemOfTheDayCard';

const ProblemOfTheDay = ({ problems, onSolve, dailySolved }) => {
  return (
    <div className="mb-16">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Problems of the Day</h2>
      </div>
      
      <div className="space-y-6">
        <ProblemOfDayCard 
          problem={problems.hld} 
          type="HLD" 
          onSolve={() => onSolve('hld')}
          isSolved={dailySolved.hld.has(new Date().toISOString().split('T')[0])}
        />
        <ProblemOfDayCard 
          problem={problems.lld} 
          type="LLD" 
          onSolve={() => onSolve('lld')}
          isSolved={dailySolved.lld.has(new Date().toISOString().split('T')[0])}
        />
      </div>
    </div>
  );
};

export default ProblemOfTheDay;