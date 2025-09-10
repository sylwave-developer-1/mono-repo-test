import React from 'react';
import { Globe, Zap } from 'lucide-react';

const CalendarGrid = ({ type, title, color, calendarMonth, solvedDates }) => {
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const formatDateString = (date) => {
    return date.toISOString().split('T')[0];
  };

  const isToday = (date) => {
    const today = new Date();
    return date && date.toDateString() === today.toDateString();
  };

  const days = getDaysInMonth(calendarMonth);
  const monthName = calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 ${color.bg} rounded-lg flex items-center justify-center`}>
            {type === 'hld' ? <Globe className="w-3 h-3 text-teal-600" /> : <Zap className="w-3 h-3 text-emerald-600" />}
          </div>
          <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
        </div>
      </div>
      
      <div className="text-xs font-medium text-gray-600 mb-3 text-center">
        {monthName}
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-xs font-medium text-gray-500 text-center py-1">
            {day[0]}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) {
            return <div key={index} className="h-7"></div>;
          }
          
          const dateString = formatDateString(day);
          const isSolved = solvedDates.has(dateString);
          const isCurrentDay = isToday(day);
          
          return (
            <div
              key={index}
              className={`h-7 w-7 rounded-md flex items-center justify-center text-xs font-medium cursor-pointer transition-colors ${
                isSolved
                  ? `${color.solved} text-white`
                  : isCurrentDay
                  ? 'bg-gray-200 text-gray-800'
                  : 'hover:bg-gray-50 text-gray-600'
              }`}
              title={`${day.toLocaleDateString()} - ${isSolved ? 'Solved' : 'Not solved'}`}
            >
              {day.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;