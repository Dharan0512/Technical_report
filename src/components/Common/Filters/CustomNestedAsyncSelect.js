// import React, { useState, useEffect } from 'react'
// import AsyncSelect from 'react-select/async'
// const CustomNestedAsyncSelect = ({optionsList,meta}) => {
//   const [dropdownOptions, setDropdownOptions] = useState(optionsList)
//   const [activeCategoriesOptions, setActiveCategoriesOptions] = useState([]);
//   const [selectedValues, setSelectedValues] = useState([]);


//   useEffect(() => {
//     console.log("dropdownOptions",dropdownOptions,optionsList)
//   if (!optionsList || optionsList.length === 0) return;

//   // Step 1: Separate parents and children
//   const parents = optionsList.filter((item) => !item.parentId);
//   const children = optionsList.filter((item) => item.parentId);

//   // Step 2: Group children under their parent
//   const structured = parents.map((parent) => {
//     const sub_categories = children.filter(
//       (child) => child.parentId === parent.id
//     );

//     return {
//       label: parent.name,
//       value: parent.id,
//       options: sub_categories.map((child) => ({
//         value: child.id,
//         label: child.name,
//       })),
//     };
//   });

//   setDropdownOptions(structured); // Make sure dropdownOptions = structured
// }, [optionsList]);

// useEffect(() => {
//   const options = dropdownOptions.map((parent) => ({
//     label: parent.label,
//     options: parent.options,
//   }));

//   setActiveCategoriesOptions(options);
// }, [dropdownOptions]);

//   const handleChange = (selectedOptions) => {
//     setSelectedValues(selectedOptions);
//   };


//       const handleParentCheckboxChange = (parentOption, checked) => {
//     let updatedSelectedValues = selectedValues.filter(
//       (item) =>
//         !parentOption.options.some((option) => option.value === item.value)
//     );

//     if (checked) {
//       updatedSelectedValues = [
//         ...updatedSelectedValues,
//         ...parentOption.options,
//       ];
//     }

//     setSelectedValues(updatedSelectedValues);
//     handleChange(updatedSelectedValues);
//   };

//   const handleChildCheckboxChange = (childOption, checked) => {
//     let updatedSelectedValues;
//     if (checked) {
//       updatedSelectedValues = [...selectedValues, childOption];
//     } else {
//       updatedSelectedValues = selectedValues.filter(
//         (item) => item.value !== childOption.value
//       );
//     }
//     setSelectedValues(updatedSelectedValues);
//     handleChange(updatedSelectedValues);
//   };
//       const customOption = ({ data, isSelected, onChange }) => (
//     <div
//       style={{ paddingLeft: "20px", paddingTop: "5px", paddingBottom: "5px" }}
//     >
//       <input
//         type="checkbox"
//         value={data.value}
//         checked={isSelected}
//         onChange={() => handleChildCheckboxChange(data, !isSelected)} // Use handleChildCheckboxChange here
//         style={{ marginRight: "8px" }}
//       />
//       {data.label}
//     </div>
//   );
//   const customParentOption = ({ data, isSelected, onChange }) => (
//     <div style={{ paddingTop: "5px", paddingBottom: "5px" }}>
//       <input
//         type="checkbox"
//         value={data.value}
//         checked={isSelected}
//         onChange={() => handleParentCheckboxChange(data, !isSelected)} // Use handleParentCheckboxChange here
//         style={{ marginRight: "8px" }}
//       />
//       <strong>{data.label}</strong>
//     </div>
//   );
//     const customStyles = {
//   container: (provided) => ({
//     ...provided,
//     fontSize: "11px",
//     minHeight: "32px",
//     height: "32px",
//     maxHeight: "32px",
//   }),
//   valueContainer: (provided) => ({
//     ...provided,

//       minHeight: "32px",
//   maxHeight: "32px",
//   height: "32px",
//   padding: "0px",
//   paddingLeft: "3px",
//   paddingRight: "3px", // important: don't crowd the clear button
//   display: "flex",
//   alignItems: "left",
//   overflow: "hidden",
//   flex: 1, // helps value container take remaining space
//   }),
//   control: (provided, state) => ({
//     ...provided,
//     minHeight: "30px",
//     borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
//     boxShadow: state.isFocused
//       ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
//       : provided.boxShadow,
//     minHeight: "32px",
//     height: "32px",
//     maxHeight: "32px",
//   }),
//   input: (provided) => ({
//     ...provided,
//     margin: 0,
//     padding: 0,
//     fontSize: '11px',
//     // Important: ensures input is always visible
//     position: "relative",
//     opacity: 1,
//     zIndex: 1,
//     height: "100%",
//   }),
//   menu: (provided) => ({
//     ...provided,
//     maxHeight: "300px",
//     overflowY: "auto",
//     width: "auto",
//     minWidth: "180px",
//     maxWidth: "400px",
//     zIndex: 10,
//     whiteSpace: 'nowrap',
//     justifyContent: 'flex-start',
//     left: 0,
//     right: "auto",
//   }),
//   menuList: (provided) => ({
//     ...provided,
//     '::-webkit-scrollbar': {
//       width: '4px',
//     },
//     '::-webkit-scrollbar-track': {
//       background: '#f1f1f1',
//     },
//     '::-webkit-scrollbar-thumb': {
//       background: '#888',
//     },
//   }),
//   placeholder: (provided) => ({
//     ...provided,
//     fontSize: "12px",
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     color: '#6c757d',
//   }),
//   option: (provided, state) => ({
//     ...provided,
//     whiteSpace: "nowrap",
//     overflow: "hidden",
//     textOverflow: "ellipsis",
//     backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
//     color: state.isSelected ? "#04246a" : provided.color,
//     fontWeight: state.isSelected ? "600" : "normal",
//     padding: "8px 12px",
//     cursor: "pointer",
//     '&:hover': {
//       backgroundColor: '#f0f8ff',
//     }
//   }),
//   // Still hiding the multi-value elements since we're showing our own counter
//   multiValue: () => ({
//     display: 'none',
//   }),
//   multiValueLabel: () => ({
//     display: 'none',
//   }),
//   multiValueRemove: () => ({
//     display: 'none',
//   }),
//   dropdownIndicator: () => ({
//     display: "none",
//   }),
//   indicatorSeparator: () => ({
//     display: "none",
//   }), 
//   multiValue: (base) => ({
//             ...base,
//             backgroundColor: "lightblue",
//             marginRight: "5px",
//   }),
//   groupHeading: (base) => ({ ...base, fontWeight: "bold" }),
//   option: (base) => ({ ...base, paddingLeft: "20px" }),

// };
//   const customStyles2 = {
//     valueContainer: (provided) => ({
//       ...provided,
//       width: "80px",
//       whiteSpace: "nowrap", /* Prevent text from wrapping */
//       overflow: "hidden", /* Hide overflow text */
//       textOverflow: "ellipsis",
//     }),
//     menu: (provided, state) => ({
//       ...provided,
//       zIndex: 10,
//       transition: "background-color 0.3s ease",
//       width: "auto",
//       minWidth: "180px",
//         left: 0,         // 👈 Align to left
//   right: "auto",   // 👈 Prevent right-alignment override
//   position: "absolute", // 👈 Make sure it's absolutely positioned
//     }),
//     placeholder: (provided) => ({
//     ...provided,
//     fontSize: "15px",
//     fontWeight: 200,
//   }),
//       control: (provided) => ({
//       ...provided,
//       minHeight: '45px', // Increase the height by 5px (default is 40px)
//     }),
//   };
//   return (
//     <div>
//     <AsyncSelect
//     cacheOptions={true}
//     defaultOptions={activeCategoriesOptions}
//     loadOptions={activeCategoriesOptions}
//     value={selectedValues}
//     onChange={handleChange}
//     isMulti
//     styles={customStyles}
//     placeholder={`--`}
//     closeMenuOnSelect={false}
//     components={{
//       Option: customOption,
//       GroupHeading: customParentOption,
//     }}
//       /></div>
//   )
// }

// export default CustomNestedAsyncSelect
// import React, { useState, useEffect } from 'react';
// import AsyncSelect from 'react-select/async';

// const CustomNestedAsyncSelect = ({ optionList = [] }) => {
//   const [dropdownOptions, setDropdownOptions] = useState([]);
//   const [activeCategoriesOptions, setActiveCategoriesOptions] = useState([]);
//   const [selectedValues, setSelectedValues] = useState([]);

//   // Process data into parent-child structure when initialData changes
//   useEffect(() => {
//     console.log("initialData",optionList)
//     if (!optionList || optionList.length === 0) return;

//     // Step 1: Separate parents and children
//     const parents = optionList.filter((item) => !item.parentId);
//     const children = optionList.filter((item) => item.parentId);

//     // Step 2: Group children under their parent
//     const structured = parents.map((parent) => {
//       const sub_categories = children.filter(
//         (child) => child.parentId === parent.id
//       );

//       return {
//         label: parent.name,
//         value: parent.id,
//         options: sub_categories.map((child) => ({
//           value: child.id,
//           label: child.name,
//         })),
//       };
//     });

//     setDropdownOptions(structured);
//   }, [optionList]);

//   // Set active options whenever dropdownOptions change
//   useEffect(() => {
//     const options = dropdownOptions.map((parent) => ({
//       label: parent.label,
//       options: parent.options,
//     }));

//     setActiveCategoriesOptions(options);
//   }, [dropdownOptions]);

//   const handleChange = (selectedOptions) => {
//     setSelectedValues(selectedOptions || []);
//   };

//   const handleParentCheckboxChange = (parentOption, checked) => {
//     let updatedSelectedValues = selectedValues.filter(
//       (item) =>
//         !parentOption.options.some((option) => option.value === item.value)
//     );

//     if (checked) {
//       updatedSelectedValues = [
//         ...updatedSelectedValues,
//         ...parentOption.options,
//       ];
//     }

//     setSelectedValues(updatedSelectedValues);
//   };

//   const handleChildCheckboxChange = (childOption, checked) => {
//     let updatedSelectedValues;
//     if (checked) {
//       updatedSelectedValues = [...selectedValues, childOption];
//     } else {
//       updatedSelectedValues = selectedValues.filter(
//         (item) => item.value !== childOption.value
//       );
//     }
//     setSelectedValues(updatedSelectedValues);
//   };

//   const isChildSelected = (childOption) => {
//     return selectedValues.some((item) => item.value === childOption.value);
//   };

//   const isParentSelected = (parentOption) => {
//     return parentOption.options.every((childOption) =>
//       selectedValues.some((item) => item.value === childOption.value)
//     );
//   };

//   const customOption = ({ data }) => (
//     <div
//       style={{ paddingLeft: "20px", paddingTop: "5px", paddingBottom: "5px" }}
//     >
//       <input
//         type="checkbox"
//         value={data.value}
//         checked={isChildSelected(data)}
//         onChange={() => handleChildCheckboxChange(data, !isChildSelected(data))}
//         style={{ marginRight: "8px" }}
//       />
//       {data.label}
//     </div>
//   );

//   const customParentOption = ({ data }) => (
//     <div style={{ paddingTop: "5px", paddingBottom: "5px" }}>
//       <input
//         type="checkbox"
//         value={data.value}
//         checked={isParentSelected(data)}
//         onChange={() => handleParentCheckboxChange(data, !isParentSelected(data))}
//         style={{ marginRight: "8px" }}
//       />
//       <strong>{data.label}</strong>
//     </div>
//   );

//   const customStyles = {
//     container: (provided) => ({
//       ...provided,
//       fontSize: "11px",
//       minHeight: "32px",
//       height: "32px",
//       maxHeight: "32px",
//     }),
//     valueContainer: (provided) => ({
//       ...provided,
//       minHeight: "32px",
//       maxHeight: "32px",
//       height: "32px",
//       padding: "0px",
//       paddingLeft: "3px",
//       paddingRight: "3px",
//       display: "flex",
//       alignItems: "left",
//       overflow: "hidden",
//       flex: 1,
//     }),
//     control: (provided, state) => ({
//       ...provided,
//       borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
//       boxShadow: state.isFocused
//         ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
//         : provided.boxShadow,
//       minHeight: "32px",
//       height: "32px",
//       maxHeight: "32px",
//     }),
//     input: (provided) => ({
//       ...provided,
//       margin: 0,
//       padding: 0,
//       fontSize: '11px',
//       position: "relative",
//       opacity: 1,
//       zIndex: 1,
//       height: "100%",
//     }),
//     menu: (provided) => ({
//       ...provided,
//       maxHeight: "300px",
//       overflowY: "auto",
//       width: "auto",
//       minWidth: "180px",
//       maxWidth: "400px",
//       zIndex: 10,
//       whiteSpace: 'nowrap',
//       justifyContent: 'flex-start',
//       paddingLeft: "10px",
//       textAlign: "left",
//     }),
//     menuList: (provided) => ({
//       ...provided,
//       '::-webkit-scrollbar': {
//         width: '4px',
//       },
//       '::-webkit-scrollbar-track': {
//         background: '#f1f1f1',
//       },
//       '::-webkit-scrollbar-thumb': {
//         background: '#888',
//       },
//     }),
//     placeholder: (provided) => ({
//       ...provided,
//       fontSize: "12px",
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       color: '#6c757d',
//     }),
//     option: (provided, state) => ({
//       ...provided,
//       whiteSpace: "nowrap",
//       overflow: "hidden",
//       textOverflow: "ellipsis",
//       backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
//       color: state.isSelected ? "#04246a" : provided.color,
//       fontWeight: state.isSelected ? "600" : "normal",
//       padding: "8px 12px",
//       cursor: "pointer",
//       '&:hover': {
//         backgroundColor: '#f0f8ff',
//       }
//     }),
//     dropdownIndicator: () => ({
//       display: "none", 
//     }),
//     indicatorSeparator: () => ({
//       display: "none",
//     }),
//     multiValue: (base) => ({
//       ...base,
//       backgroundColor: "lightblue",
//       marginRight: "5px",
//     }),
//     groupHeading: (base) => ({ 
//       ...base, 
//       fontWeight: "bold" 
//     }),
//   };

//   // Load options function for AsyncSelect
//   const loadOptions = (inputValue) => {
//     return Promise.resolve(
//       activeCategoriesOptions.filter(group => 
//         group.label.toLowerCase().includes(inputValue.toLowerCase()) ||
//         group.options.some(option => 
//           option.label.toLowerCase().includes(inputValue.toLowerCase())
//         )
//       )
//     );
//   };

//   return (
//     <div>
//       <AsyncSelect
//         cacheOptions={true}
//         defaultOptions={activeCategoriesOptions}
//         loadOptions={loadOptions}
//         value={selectedValues}
//         onChange={handleChange}
//         isMulti
//         styles={customStyles}
//         placeholder={` `}
//         closeMenuOnSelect={false}
//         components={{
//           Option: customOption,
//           GroupHeading: customParentOption,
//         }}
//         hideSelectedOptions={false}
//       />
//     </div>
//   );
// };

// export default CustomNestedAsyncSelect;

import React, { useState, useEffect } from 'react';
import AsyncSelect from 'react-select/async';
import { components } from 'react-select';

// Custom ValueContainer to show selection info
const ValueContainer = ({ children, ...props }) => {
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

const CustomNestedAsyncSelect = ({ initialData = [],meta,handleOnChange }) => {
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [activeCategoriesOptions, setActiveCategoriesOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState([]);

  // Process data into parent-child structure when initialData changes
  useEffect(() => {
    if (!initialData || initialData.length === 0) return;

    // Step 1: Separate parents and children
    const parents = initialData.filter((item) => !item.parentId);
    const children = initialData.filter((item) => item.parentId);

    // Step 2: Group children under their parent
    const structured = parents.map((parent) => {
      const sub_categories = children.filter(
        (child) => child.parentId === parent.id
      );

      return {
        label: parent.name,
        value: parent.id,
        options: sub_categories.map((child) => ({
          value: child.id,
          label: child.name,
        })),
      };
    });

    setDropdownOptions(structured);
  }, [initialData]);

  // Set active options whenever dropdownOptions change
  useEffect(() => {
    const options = dropdownOptions.map((parent) => ({
      label: parent.label,
      options: parent.options,
    }));

    setActiveCategoriesOptions(options);
  }, [dropdownOptions]);

  const handleChange = (selectedOptions,action,filterKey) => {
    console.log("selectedOptions",selectedOptions,action,filterKey)
    setSelectedValues(selectedOptions || []);
    handleOnChange(selectedOptions,action,filterKey)
  };

  const handleParentCheckboxChange = (parentOption, checked) => {
    let updatedSelectedValues = selectedValues.filter(
      (item) =>
        !parentOption.options.some((option) => option.value === item.value)
    );

    if (checked) {
      updatedSelectedValues = [
        ...updatedSelectedValues,
        ...parentOption.options,
      ];
    }
    handleChange(updatedSelectedValues,{action:"select-option",name:meta?.filterKey})

    setSelectedValues(updatedSelectedValues);
  };

  const handleChildCheckboxChange = (childOption, checked) => {
    let updatedSelectedValues;
    if (checked) {
      updatedSelectedValues = [...selectedValues, childOption];
    } else {
      updatedSelectedValues = selectedValues.filter(
        (item) => item.value !== childOption.value
      );
    }
    handleChange(updatedSelectedValues,{action:"select-option",name:meta?.filterKey})
    setSelectedValues(updatedSelectedValues);
  };

  const isChildSelected = (childOption) => {
    return selectedValues.some((item) => item.value === childOption.value);
  };

  const isParentSelected = (parentOption) => {
    return parentOption.options.every((childOption) =>
      selectedValues.some((item) => item.value === childOption.value)
    );
  };

  // Custom Option component with larger checkbox and clickable label
  const customOption = ({ data }) => (
    <div
      style={{ 
        paddingLeft: "20px", 
        paddingTop: "5px", 
        paddingBottom: "5px",
        cursor: "pointer"
      }}
      onClick={() => handleChildCheckboxChange(data, !isChildSelected(data))}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isChildSelected(data)}
        onChange={(e) => e.stopPropagation()} // Prevent double triggering when clicking checkbox directly
        style={{ 
          marginRight: "8px",
          width: "16px",
          height: "16px",
          cursor: "pointer"
        }}
      />
      {data.label}
    </div>
  );

  // Custom Parent Option component with larger checkbox and clickable label
  const customParentOption = ({ data }) => (
    <div 
      style={{ 
        paddingTop: "5px", 
        paddingBottom: "5px",
        cursor: "pointer"
      }}
      onClick={() => handleParentCheckboxChange(data, !isParentSelected(data))}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isParentSelected(data)}
        onChange={(e) => e.stopPropagation()} // Prevent double triggering when clicking checkbox directly
        style={{ 
          marginRight: "8px",
          width: "16px",
          height: "16px",
          cursor: "pointer"
        }}
      />
      <strong>{data.label}</strong>
    </div>
  );

  const customStyles = {
    container: (provided) => ({
      ...provided,
      fontSize: "11px",
      minHeight: "32px",
      height: "32px",
      maxHeight: "32px",
    }),
    valueContainer: (provided) => ({
      ...provided,
      minHeight: "32px",
      maxHeight: "32px",
      height: "32px",
      padding: "0px",
      paddingLeft: "3px",
      paddingRight: "3px",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      flex: 1,
    }),
    control: (provided, state) => ({
      ...provided,
      borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
      boxShadow: state.isFocused
        ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
        : provided.boxShadow,
      minHeight: "32px",
      height: "32px",
      maxHeight: "32px",
    }),
    input: (provided) => ({
      ...provided,
      margin: 0,
      padding: 0,
      fontSize: '11px',
      position: "relative",
      opacity: 1,
      zIndex: 1,
      height: "100%",
    }),
    menu: (provided) => ({
      ...provided,
      maxHeight: "300px",
      overflowY: "auto",
      width: "auto",
      minWidth: "180px",
      maxWidth: "400px",
      zIndex: 10,
      whiteSpace: 'nowrap',
      justifyContent: 'flex-start',
      left: 0,
      right: "auto",
      textAlign: "left",
      paddingLeft: "10px",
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
    // Hide default multi-value elements since we're showing our own in ValueContainer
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

  // Load options function for AsyncSelect
  const loadOptions = (inputValue) => {
    return Promise.resolve(
      activeCategoriesOptions.filter(group => 
        group.label.toLowerCase().includes(inputValue.toLowerCase()) ||
        group.options.some(option => 
          option.label.toLowerCase().includes(inputValue.toLowerCase())
        )
      )
    );
  };

  return (
    <div>
      <AsyncSelect
        cacheOptions={true}
        defaultOptions={activeCategoriesOptions}
        loadOptions={loadOptions}
        value={selectedValues}
        onChange={(value,action)=>handleChange(value,action,meta?.filterKey)}
        isMulti
        styles={customStyles}
        placeholder={`--`}
        closeMenuOnSelect={false}
        components={{
          Option: customOption,
          GroupHeading: customParentOption,
          ValueContainer: ValueContainer
        }}
        hideSelectedOptions={false}
        menuShouldBlockScroll={true}
        name={meta?.filterKey}
        isClearable={true}
      />
    </div>
  );
};

export default CustomNestedAsyncSelect;

