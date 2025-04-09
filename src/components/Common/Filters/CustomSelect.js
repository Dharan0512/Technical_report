import React, { useState } from "react";
import AsyncSelect from "react-select/async";
import Select,{ components } from "react-select";
import { useProjectContext } from "../../../context/projectContext/projectContext";

// ✅ Custom ValueContainer to show count of selected items
const ValueContainer = ({ children, ...props }) => {
  const { getValue } = props;
  const selected = getValue();
  const count = selected.length;

  return (
    <components.ValueContainer {...props}>
      {count > 0 && (
        <span style={{ marginRight: 6, fontSize: 12, color: "#04246a" }}>
          {`${count} item${count > 1 ? "s" : ""} selected`}
        </span>
      )}
      {children}
    </components.ValueContainer>
  );
};

// ✅ Custom styling
const customStyles = {
  container: (provided) => ({
    ...provided,
    fontSize: "12px",
    minHeight: "30px",
  }),
  valueContainer: (provided) => ({
    ...provided,
    height: "30px",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
    whiteSpace: "nowrap",
  }),
  control: (provided, state) => ({
    ...provided,
    minHeight: "30px",
    borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
    boxShadow: state.isFocused
      ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
      : provided.boxShadow,
  }),
  input: (provided) => ({
    ...provided,
    margin: 0,
    padding: 0,
    fontSize: '12px',
  }),
  placeholder: (provided) => ({
    ...provided,
    fontSize: "12px",
  }),
    option: (provided, state) => ({
    ...provided,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
    color: state.isSelected ? "#04246a" : provided.color,
    fontWeight: state.isSelected ? "600" : "normal",
    padding: "8px 12px",
    cursor: "pointer",
    '&:hover': {
      backgroundColor: '#f0f8ff',
    }
  }),
//   multiValueLabel: (provided) => ({
//     ...provided,
//     fontSize: "11px",
//     color: "#04246a",
//   }),
//   multiValueRemove: (provided) => ({
//     ...provided,
//     color: "#888",
//     ':hover': {
//       backgroundColor: "#ddd",
//       color: "#000",
//     },
//   }),
   multiValue: () => ({
    display: 'none',
  }),
  multiValueLabel: () => ({
    display: 'none',
  }),
  multiValueRemove: () => ({
    display: 'none',
  }),
    dropdownIndicator: () => ({
    display: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
};

const CustomSelect = ({filterOptionsList}) => {
  const { projectStatusFilterList } = useProjectContext();


  const [selectedOptions, setSelectedOptions] = useState([]);

  // Filter matching options
  const filterOptions = (inputValue) => {
    return filterOptionsList.filter((opt) =>
      opt.label.toLowerCase().includes(inputValue.toLowerCase())
    );
  };

  // Load options asynchronously
  const loadOptions = (inputValue) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(filterOptions(inputValue));
      }, 500);
    });

  return (
    <Select
      isMulti
      isClearable
    //   cacheOptions
      defaultOptions={filterOptionsList} // show options initially
    //   value={selectedOptions}
      onChange={setSelectedOptions}
      options={filterOptionsList}
      components={{ ValueContainer }}
      styles={customStyles}
      placeholder="--"
      hideSelectedOptions={false}
      getOptionLabel={(e) => e.label} // ✅ ensures label is used for display
      getOptionValue={(e) => e.value} // ✅ ensures value is used for internal tracking
    />
  );
};

export default CustomSelect;