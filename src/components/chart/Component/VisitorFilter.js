import React, { useState } from 'react';

const VisitorFilter = ({ onFilterChange, filterType = 'days' }) => {
  const [selectedOption, setSelectedOption] = useState(30);

  const handleOptionChange = (event) => {
    const selectedValue = event.target.value;
    setSelectedOption(selectedValue);
    onFilterChange(selectedValue);
  };

  return (
    <div>
      <select value={selectedOption} onChange={handleOptionChange} style={{
        padding: "5px",
        borderRadius: "10px"
        }}>
        <option value="7">7 {filterType}</option>
        <option value="15">15 {filterType}</option>
        <option value="30">30 {filterType}</option>
      </select>
    </div>
  );
};

export default VisitorFilter;
