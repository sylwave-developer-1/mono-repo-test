import { useState, useEffect } from 'react';
import { problemsData, initialSolvedProblems, initialDailySolved } from '../testdata/problemsData';

export const useProblemsData = () => {
  const [problems] = useState(problemsData);
  const [solvedProblems, setSolvedProblems] = useState(initialSolvedProblems);
  const [dailySolved, setDailySolved] = useState(initialDailySolved);

  const handleSolve = (problemId) => {
    const newSolvedProblems = new Set(solvedProblems);
    if (newSolvedProblems.has(problemId)) {
      newSolvedProblems.delete(problemId);
    } else {
      newSolvedProblems.add(problemId);
    }
    setSolvedProblems(newSolvedProblems);
  };

  const handleDailySolve = (type) => {
    const today = new Date().toISOString().split('T')[0];
    const newDailySolved = { ...dailySolved };
    
    if (newDailySolved[type].has(today)) {
      newDailySolved[type].delete(today);
    } else {
      newDailySolved[type].add(today);
    }
    
    setDailySolved(newDailySolved);
  };

  return {
    problems,
    solvedProblems,
    dailySolved,
    handleSolve,
    handleDailySolve
  };
};