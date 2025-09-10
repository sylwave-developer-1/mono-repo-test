export const getDifficultyColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    case 'medium': return 'text-amber-700 bg-amber-50 border-amber-200';
    case 'hard': return 'text-red-700 bg-red-50 border-red-200';
    default: return 'text-gray-700 bg-gray-50 border-gray-200';
  }
};

export const getTypeColor = (type) => {
  return type === 'LLD' 
    ? 'text-emerald-700 bg-emerald-50 border-emerald-200' 
    : 'text-teal-700 bg-teal-50 border-teal-200';
};

export const formatDateString = (date) => {
  return date.toISOString().split('T')[0];
};

export const isToday = (date) => {
  const today = new Date();
  return date && date.toDateString() === today.toDateString();
};