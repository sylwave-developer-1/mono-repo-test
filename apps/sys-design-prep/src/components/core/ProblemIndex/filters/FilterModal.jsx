import React from 'react';
import CustomButton from '../../../common/CustomButton';

const FilterModal = ({ 
  isOpen, 
  onClose,
  selectedType,
  setSelectedType,
  selectedDifficulty,
  setSelectedDifficulty
}) => {
  if (!isOpen) return null;

  const handleReset = () => {
    setSelectedType('all');
    setSelectedDifficulty('all');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex min-h-screen items-end justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
          aria-hidden="true"
          onClick={onClose}
        ></div>

        {/* Modal panel */}
        <div className="inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 w-full sm:mt-0 sm:text-left">
                <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Filter Problems</h3>
                
                <div className="space-y-4">
                  {/* Problem Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Problem Type</label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-base bg-white"
                    >
                      <option value="all">All Types</option>
                      <option value="LLD">Low Level Design</option>
                      <option value="HLD">High Level Design</option>
                    </select>
                  </div>

                  {/* Difficulty Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-base bg-white"
                    >
                      <option value="all">All Difficulties</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <CustomButton
              onClick={onClose}
              className="w-full sm:ml-3 sm:w-auto"
              title="Apply"
            />
            <CustomButton
              onClick={handleReset}
              variant="outline"
              className="mt-3 w-full sm:mt-0 sm:w-auto"
              title="Reset"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
