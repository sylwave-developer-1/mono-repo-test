export const  PROBLEMS_PER_PAGE = 30;

export const DIFFICULTY_LEVELS = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' }
];

export const PROBLEM_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'LLD', label: 'Low Level Design' },
  { value: 'HLD', label: 'High Level Design' }
];

export const CALENDAR_COLORS = {
  hld: {
    bg: 'bg-teal-100',
    solved: 'bg-teal-500',
    icon: 'text-teal-600'
  },
  lld: {
    bg: 'bg-emerald-100', 
    solved: 'bg-emerald-500',
    icon: 'text-emerald-600'
  }
};