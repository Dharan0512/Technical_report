import React, { useState } from 'react';
import Select from 'react-select/creatable';

const MultiSelectCreatable = () => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  
  // Predefined options
  const options = [
    { label: 'mdr.drb@cma-cgm.com', value: 'option1' },
    { label: 'mdr.rb@cma-cgm.com', value: 'option2' },
    { label: 'mdr.rb@cma-cgm.com', value: 'option3' },
  ];

  // Handle selection change
  const handleChange = (newSelectedOptions) => {
    setSelectedOptions(newSelectedOptions);
  };

  // Handle creation of new options
  const handleCreateOption = (inputValue) => {
    const newOption = { label: inputValue, value: inputValue.toLowerCase().replace(/\s+/g, '') };
    setSelectedOptions([...selectedOptions, newOption]);
  };
  const handleStyles = {
     control: (base, state) => ({
      ...base,
      border: 'none', // Remove the default border
      borderBottom: '2px solid #ccc', // Add only bottom border
      boxShadow: 'none', // Remove the box-shadow for focus state
      '&:hover': {
        borderBottom: '2px solid #ccc', // Keep the bottom border on hover
      },
      '&:focus': {
        borderBottom: '2px solid #ccc', // Keep the bottom border when focused
        outline: 'none', // Remove the default outline
      },
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: '#e0e0e0', // Optional: customize background color of selected items
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: '#333', // Customize label color
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: '#ff0000', // Customize remove button color
      '&:hover': {
        backgroundColor: '#ff0000', // Remove button hover effect
        color: '#fff',
      },
    }),
  }

  return (
    <div>
      <Select
        isMulti
        value={selectedOptions}
        onChange={handleChange}
        onCreateOption={handleCreateOption} // Function to handle new option creation
        options={options}
        placeholder="Type and press Enter to create new option"
        styles={handleStyles}
      />
    </div>
  );
};

export default MultiSelectCreatable;
