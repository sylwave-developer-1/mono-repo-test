import React, { useState, useEffect } from 'react';
import { problemOfTheDayData } from '../components/core/ProblemIndex/testdata/problemsData';
import { PROBLEMS_PER_PAGE } from '../components/core/ProblemIndex/testdata/constants';
import ProblemOfTheDay from '../components/core/ProblemIndex/problem-list/ProblemOfTheDay';
import SearchAndFilters from '../components/core/ProblemIndex/filters/SearchAndFilters';
import ProgressTracker from '../components/core/ProblemIndex/calender/ProgressTracker';
import ProblemsList from '../components/core/ProblemIndex/problem-list/ProblemList';
import { useProblemsData } from '../components/core/ProblemIndex/hooks/useProblemsData';

const ProblemIndex = () => {
  // Filter states
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  // Data and handlers from custom hook
  const { 
    problems, 
    solvedProblems, 
    dailySolved, 
    handleSolve, 
    handleDailySolve 
  } = useProblemsData();

  // Filter problems
  const filteredProblems = problems.filter(problem => {
    const matchesDifficulty = selectedDifficulty === 'all' || 
      problem.difficulty.toLowerCase() === selectedDifficulty;
    const matchesType = selectedType === 'all' || problem.type === selectedType;
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesDifficulty && matchesType && matchesSearch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProblems.length / PROBLEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROBLEMS_PER_PAGE;
  const endIndex = startIndex + PROBLEMS_PER_PAGE;
  const currentProblems = filteredProblems.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedDifficulty, selectedType, searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          {/* Main Content */}
          <div className="flex-1 w-full">
            <div className="space-y-4 sm:space-y-6">
              <ProblemOfTheDay 
                problems={problemOfTheDayData}
                onSolve={handleDailySolve}
                dailySolved={dailySolved}
              />
              
              <SearchAndFilters 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                selectedDifficulty={selectedDifficulty}
                setSelectedDifficulty={setSelectedDifficulty}
              />
              
              <ProblemsList 
                problems={currentProblems}
                filteredProblems={filteredProblems}
                onSolve={handleSolve}
                solvedProblems={solvedProblems}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                startIndex={startIndex}
                endIndex={endIndex}
              />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block">
            <ProgressTracker 
              calendarMonth={calendarMonth}
              setCalendarMonth={setCalendarMonth}
              dailySolved={dailySolved}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemIndex;