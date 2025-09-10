import React, { useState } from 'react';
import CustomInputField from '../../../common/CustomInputField';
import CustomButton from '../../../common/CustomButton';
import FilterModal from './FilterModal';

const SearchAndFilters = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedType, 
  setSelectedType, 
  selectedDifficulty, 
  setSelectedDifficulty 
}) => {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const activeFiltersCount = 
    (selectedType !== 'all' ? 1 : 0) + 
    (selectedDifficulty !== 'all' ? 1 : 0);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 mb-8 sm:mb-12 shadow-sm">
      <div className="flex gap-4">
        {/* Search */}
        <div className="flex-1">
          <CustomInputField
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIconName="Search"
            className="w-full"
          />
        </div>

        {/* Filter Button */}
        <CustomButton
          onClick={() => setIsFilterModalOpen(true)}
          className="flex items-center justify-center gap-2"
          iconName="Filter"
        />
      </div>

      {/* Filter Modal */}
      <FilterModal 
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedDifficulty={selectedDifficulty}
        setSelectedDifficulty={setSelectedDifficulty}
      />
    </div>
  );
};

export default SearchAndFilters;