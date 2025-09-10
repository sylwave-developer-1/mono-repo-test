import React from 'react';
import { Filter, Search } from 'lucide-react';
import ProblemCard from '../problems-cards/ProblemCard';
import Pagination from './Pagination';

const ProblemsList = ({ 
  problems, 
  onSolve, 
  solvedProblems,
  currentPage,
  setCurrentPage,
  totalPages,
  startIndex,
  endIndex
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
            <Filter className="w-4 h-4 text-emerald-600" />
          </div>
          All Problems ({problems.length})
        </h2>
        
        {totalPages > 1 && (
          <div className="text-sm text-gray-500">
            Showing {startIndex + 1}-{Math.min(endIndex, problems.length)} of {problems.length}
          </div>
        )}
      </div>
      
      {problems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-xl text-gray-500">No problems match your current filters</p>
          <p className="text-gray-400 mt-2">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <>
          <div className="grid gap-6">
            {problems.map(problem => (
              <ProblemCard 
                key={problem.id} 
                problem={problem} 
                onSolve={() => onSolve(problem.id)}
                isSolved={solvedProblems.has(problem.id)}
              />
            ))}
          </div>
          
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default ProblemsList;