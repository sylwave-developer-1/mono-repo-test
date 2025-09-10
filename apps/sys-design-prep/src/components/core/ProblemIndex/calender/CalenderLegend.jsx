import React from 'react';

const CalendarLegend = () => {
  return (
    <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-4">
      <h4 className="text-sm font-semibold text-gray-900 mb-3">Legend</h4>
      <div className="space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-teal-500 rounded"></div>
          <span>HLD Solved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded"></div>
          <span>LLD Solved</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-200 rounded"></div>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarLegend;