import React, { useState, useRef, useEffect, useCallback } from "react";
import AsyncSelect from "react-select/async";
import Select, { components } from "react-select";
import { useProjectContext } from "../../../context/projectContext/projectContext";

// Improved Custom ValueContainer to show count of selected items
const ValueContainers = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selected = getValue();
  const count = selected.length;
  
  // Separate the input element from other children
  const inputChild = React.Children.toArray(children).find(
    child => React.isValidElement(child) && child.type.name === 'Input'
  );
  
  // Other children that aren't the input
  const valueChildren = React.Children.toArray(children).filter(
    child => React.isValidElement(child) && child.type.name !== 'Input'
  );

  return (
    <components.ValueContainer {...props}>
      {count > 0 && (
        <span style={{ 
          marginRight: 6, 
          fontSize: 12, 
          color: "#04246a",
          display: "flex", 
          alignItems: "center" 
        }}>
          {`${count} item${count > 1 ? "s" : ""}`}
        </span>
      )}
      {inputChild}
    </components.ValueContainer>
  );
};
const ValueContainerss = ({ children, ...props }) => {
  const { getValue, hasValue } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  
  // Separate the input element from other children
  const inputChild = React.Children.toArray(children).find(
    child => React.isValidElement(child) && child.type.name === 'Input'
  );

  return (
    <components.ValueContainer {...props}>
      {hasValue && count > 0 && (
        <span style={{ 
          marginRight: 6, 
          fontSize: 12, 
          color: "#04246a",
          display: "flex", 
          alignItems: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }}>
          {count === 1 
            ? selectedValues[0].label 
            : `${count} items`}
        </span>
      )}
      {inputChild}
    </components.ValueContainer>
  );
};
const ValueContainersss = ({ children, ...props }) => {
  const { getValue, hasValue } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;

  const inputChild = React.Children.toArray(children).find(
    (child) =>
      React.isValidElement(child) && child.type?.name === "Input"
  );

  return (
    <components.ValueContainer {...props}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flex: 1,
          minWidth: 0, // 🔑 enables ellipsis
        }}
      >
        {hasValue && count > 0 && (
          <span
            style={{
              marginRight: 6,
              fontSize: 12,
              color: "#04246a",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
              minWidth: 0,
              flex: 9,
            }}
            title={count === 1 ? selectedValues[0].label : `${count} items`}
          >
            {count === 1 ? selectedValues[0].label : `${count} items`}
          </span>
        )}
        {inputChild}
      </div>
    </components.ValueContainer>
  );
};

const ValueContainer = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  const menuIsOpen = selectProps.menuIsOpen;

  // Find input node to render
  const inputChild = React.Children.toArray(children).find(
    (child) => React.isValidElement(child) && child.type?.name === "Input"
  );

  return (
    <components.ValueContainer {...props}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flex: 1,
          minWidth: 0, // enables ellipsis
        }}
      >
        {/* Show count only when menu is closed */}
        {!menuIsOpen && hasValue && count > 0 && (
          <span
            style={{
              marginRight: 6,
              fontSize: 12,
              color: "#04246a",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
              minWidth: 0,
              flex: 9,
            }}
            title={count === 1 ? selectedValues[0].label : `${count} items`}
          >
            {count === 1 ? selectedValues[0].label : `${count} items`}
          </span>
        )}
        {/* Always show input */}
        {inputChild}
      </div>
    </components.ValueContainer>
  );
};
// Updated styling with fixed issues
const customStyles = {
  container: (provided) => ({
    ...provided,
    fontSize: "11px",
    minHeight: "32px",
    height: "32px",
    maxHeight: "32px",

  }),
  // valueContainer: (provided) => ({
  //   ...provided,
  //   minHeight: "32px",
  //   maxHeight: "32px",
  //   // padding: "0 3px",
  //   padding: "0px",
  //   display: "flex",
  //   alignItems: "center",
  //   overflow: "visible", // Changed from hidden to visible
  //   flexWrap: "nowrap",
  // }),
  // control: (provided, state) => ({
  //   ...provided,
  //   minHeight: "30px",
  //   borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  //   boxShadow: state.isFocused
  //     ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
  //     : provided.boxShadow,
  //   height: "32px",
  //   maxHeight: "32px",
  // }),
  input: (provided) => ({
    ...provided,
    margin: 0,
    padding: 0,
    fontSize: '11px',
    // Important: ensures input is always visible
    position: "relative",
    opacity: 1,
    zIndex: 1,
    height: "100%"
  }),
  menu: (provided) => ({
    ...provided,
    maxHeight: "300px",
    overflowY: "auto",
    width: "auto",
    minWidth: "180px",
    // maxWidth: "auto",
    maxWidth: "400px",
    zIndex: 10,
    whiteSpace: 'nowrap',
    textAlign: "left",
    marginTop: "14px"
  }),
  menuList: (provided) => ({
    ...provided,
    '::-webkit-scrollbar': {
      width: '4px',
    },
    '::-webkit-scrollbar-track': {
      background: '#f1f1f1',
    },
    '::-webkit-scrollbar-thumb': {
      background: '#888',
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    fontSize: "12px",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6c757d',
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
  // Still hiding the multi-value elements since we're showing our own counter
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
  clearIndicator: (provided) => ({
  ...provided,
  padding: 0,
  marginLeft: 'auto',
  marginRight: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#999',
  cursor: 'pointer',
  ':hover': {
    color: '#000',
  },
}),
control: (provided, state) => ({
  ...provided,
  minHeight: "30px",
  height: "32px",
  maxHeight: "32px",
  borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  boxShadow: state.isFocused
    ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
    : provided.boxShadow,
  display: "flex", // Make sure layout is flex
  alignItems: "center",
  paddingRight: "4px", // Space for X button
}),
valueContainer: (provided) => ({
  ...provided,
  padding: "0 6px",
  minHeight: "32px",
  maxHeight: "32px",
  display: "flex",
  alignItems: "center",
  flex: 1,
  overflow: "hidden",
  flexWrap: "nowrap",
}),
};



const CustomInputAsyncSelect = ({ filterList, handleSearchInput, handleOnChange, meta,defaultValue, enableTextFilter=false, }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const[defaultValueTemp, setDefaultValue] = useState([]);
  const selectRef = useRef(null);
  const {projectListColumnQuery} = useProjectContext();
  // Filter matching options

  const filterOptions = (inputValue) => {
  const lower = inputValue.toLowerCase();

  // ✅ Filtered matches
  const matched = filterList.filter(opt =>
    opt.label.toLowerCase().includes(lower)
  );

  // ✅ Ensure selected items are still in dropdown
  const allSelected = selectedOptions || [];
  const selectedNotInMatched = allSelected.filter(sel =>
    !matched.some(m => m.value === sel.value)
  );

  // ✅ Merge both to show full list with selected items
  return [...selectedNotInMatched, ...matched];
};

const handleChange = (value,action,filterKey) => {
    setSelectedOptions(value);
    if(action.action === "clear"){
      setDefaultValue(null)
    }else{
      setDefaultValue(value)
    }
    handleOnChange(value,action,filterKey)
}

  // Load options asynchronously
  // const loadOptions = (inputValue) =>
  //   new Promise((resolve) => {
  //     setImmediate(() => {
  //       resolve(filterOptions(inputValue));
  //     }, 0); // Reduced timeout for better responsiveness
  //   });
  const loadOptionsOld = (inputValue) =>
  // Filter options immediately and return as Promise
  Promise.resolve(filterOptions(inputValue));



const loadOptions = useCallback((inputValue) => {
  return new Promise((resolve) => {
    const filtered = filterList.filter((opt) =>
      opt.label.toLowerCase().includes(inputValue.toLowerCase())
    );
    resolve(filtered);
  });
}, [filterList]);
    
const loadOptionsWithText = useCallback(
  async (inputValue) => {
    // Step 1: Make the first option as the typed text (search keyword)
    const firstOption =
      inputValue && inputValue.trim() !== ""
        ? [{ label: inputValue, value: inputValue }]
        : [];

    // Step 2: Get filtered list (or API results)
    const filtered =
      filterList?.filter((opt) =>
        opt.label.toLowerCase().includes(inputValue.toLowerCase())
      ) || [];

    // Step 3: Merge and remove duplicates if any
    const mergedOptions = [
      ...firstOption,
      ...filtered.filter(
        (item) =>
          !firstOption.some(
            (first) => first.value.toLowerCase() === item.value.toLowerCase()
          )
      ),
    ];

    // Step 4: Return combined result
    return mergedOptions;
  },
  [filterList]
);

  // Focus the input whenever it needs to be focused
  useEffect(() => {
    if (selectRef.current && selectRef.current.focus) {
      const focusInput = () => {
        if (selectRef.current) {
          selectRef.current.focus();
        }
      };
      
      // Set a small timeout to let React finish rendering
      setTimeout(focusInput, 10);
    }
  }, [selectedOptions]);// Re-focus when selections change


  useEffect(()=>{
    if(defaultValue){
      setDefaultValue(defaultValue)
    }
  },[defaultValue])
// console.log("meta data",filterList,meta?.value);

  return (
    <AsyncSelect
    //   ref={selectRef}
      classNamePrefix="react-select"
      key={meta.filterKey}
      isMulti={meta?.isMulti}
      isClearable
      cacheOptions={true}
      defaultOptions={filterList}
      onChange={(value,action)=>handleChange(value,action,meta.filterKey)}
      onInputChange={(inputValue) => {
        handleSearchInput(inputValue,meta.filterKey)
      }}
      loadOptions={enableTextFilter ? loadOptionsWithText : loadOptions}
      // options={filterList}
      components={{ ValueContainer }}
      styles={customStyles}
      placeholder={"--"}
      hideSelectedOptions={false}
      defaultValue={defaultValueTemp}
      // value={meta?.value||defaultValueTemp}
      value={meta?.value || selectedOptions || defaultValueTemp}
      getOptionLabel={(e) => e.label}
      getOptionValue={(e) => e.value}
      blurInputOnSelect={false} // Prevents losing focus when selecting
      closeMenuOnSelect={true} // Keeps menu open when selecting
      openMenuOnFocus={true} // Opens menu when component receives focus
      menuShouldBlockScroll={true}
      name={meta?.filterKey === "updatedAt" ? "fromDate" : meta?.filterKey}
      onKeyDown={(e) => {
    // ⌨️ Press Enter to select text as value
    if (e.key === "Enter" && enableTextFilter) {
      e.preventDefault();
      const inputValue = e.target.value?.trim();
      if (inputValue) {
        const newOption = { label: inputValue, value: inputValue };

        // Merge with existing selections
        const newValue = meta?.value
          ? Array.isArray(meta.value)
            ? [...meta.value, newOption]
            : [meta.value, newOption]
          : [newOption];

        // Trigger your existing change handler
        handleChange(newValue, { action: "select-option", name: meta?.filterKey, option: newValue }, meta?.filterKey);
      }
    }
  }}
    />
  );
};

export default CustomInputAsyncSelect;