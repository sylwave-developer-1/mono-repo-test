import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import CalendarLegend from './CalenderLegend';

const ProgressTracker = ({ 
  calendarMonth, 
  setCalendarMonth, 
  dailySolved 
}) => {
  const navigateMonth = (direction) => {
    const newDate = new Date(calendarMonth);
    newDate.setMonth(newDate.getMonth() + direction);
    setCalendarMonth(newDate);
  };

  return (
    <div className="w-80 space-y-6 overflow-auto">
      <div className="sticky top-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-emerald-600" />
            Progress Tracker
          </h3>
          <div className="flex gap-1">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <CalendarGrid 
          type="hld" 
          title="High Level Design" 
          color={{ bg: 'bg-teal-100', solved: 'bg-teal-500' }}
          calendarMonth={calendarMonth}
          solvedDates={dailySolved.hld}
        />
        
        <div className="mt-6">
          <CalendarGrid 
            type="lld" 
            title="Low Level Design" 
            color={{ bg: 'bg-emerald-100', solved: 'bg-emerald-500' }}
            calendarMonth={calendarMonth}
            solvedDates={dailySolved.lld}
          />
        </div>
        
        {/* Legend Component */}
        <CalendarLegend />
      </div>
    </div>
  );
};

export default ProgressTracker;