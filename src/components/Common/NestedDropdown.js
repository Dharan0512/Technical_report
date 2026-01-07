import React from 'react';
import Select from 'react-select';

const customStyles = {
  // Add custom styles here if needed
};

const NestedDropdown = ({ options, onChange }) => {
  return (
    <Select
      options={options}
      styles={customStyles}
      // isMulti
      // closeMenuOnSelect={false}
      components={{ Option: CustomOption }}
      onChange={onChange}
    />
  );
};

const CustomOption = ({ children, innerProps, label }) => (
  // <div {...innerProps} style={{ paddingLeft: label.length * 20 + 'px' }}>
  //   {children}
  // </div>
  <div {...innerProps}>
    {children}
  </div>
);

export default NestedDropdown;
