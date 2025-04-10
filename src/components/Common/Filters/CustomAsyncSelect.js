// import React, { useState } from "react";
// import AsyncSelect from "react-select/async";
// import Select,{ components } from "react-select";
// import { useProjectContext } from "../../../context/projectContext/projectContext";

// // ✅ Custom ValueContainer to show count of selected items
// const ValueContainer = ({ children, ...props }) => {
//   const { getValue } = props;
//   const selected = getValue();
//   const count = selected.length;

//   return (
//     <components.ValueContainer {...props}>
//       {count > 0 && (
//         <span style={{ marginRight: 6, fontSize: 12, color: "#04246a" }}>
//           {`${count} item${count > 1 ? "s" : ""} selected`}
//         </span>
//       )}
//       {children}
//     </components.ValueContainer>
//   );
// };

// // ✅ Custom styling
// const customStyles = {
//   container: (provided) => ({
//     ...provided,
//     fontSize: "11px",
//     minHeight: "32px",
//     maxHeight: "32px"
//   }),
//   valueContainer: (provided) => ({
//     ...provided,
//     height: "32px",
//     display: "flex",
//     alignItems: "center",
//     overflow: "hidden",
//     whiteSpace: "nowrap",
//   }),
//   control: (provided, state) => ({
//     ...provided,
//     minHeight: "30px",
//     borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
//     boxShadow: state.isFocused
//       ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
//       : provided.boxShadow,
//   }),
//   input: (provided) => ({
//     ...provided,
//     margin: 0,
//     padding: 0,
//     fontSize: '11px',
//   }),
//     menu: (provided) => ({
//     ...provided,
//     maxHeight: "300px",
//     overflowY: "auto",
//     width: "auto",
//     minWidth: "140px",
//     maxWidth: "400px",
//     zIndex: 10,
//     whiteSpace: 'nowrap'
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
//     option: (provided, state) => ({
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
// //   multiValueLabel: (provided) => ({
// //     ...provided,
// //     fontSize: "11px",
// //     color: "#04246a",
// //   }),
// //   multiValueRemove: (provided) => ({
// //     ...provided,
// //     color: "#888",
// //     ':hover': {
// //       backgroundColor: "#ddd",
// //       color: "#000",
// //     },
// //   }),
//    multiValue: () => ({
//     display: 'none',
//   }),
//   multiValueLabel: () => ({
//     display: 'none',
//   }),
//   multiValueRemove: () => ({
//     display: 'none',
//   }),
//     dropdownIndicator: () => ({
//     display: "none",
//   }),
//   indicatorSeparator: () => ({
//     display: "none",
//   }),
// };

// const CustomAsyncSelect = ({filterList}) => {
// console.log("filterList",filterList);
// //   const statusOptions = filterList?.map((s) => ({
// //     label: s.name,
// //     value: s.id,
// //   })) || [];

//   const [selectedOptions, setSelectedOptions] = useState([]);

//   // Filter matching options
//   const filterOptions = (inputValue) => {
//     return filterList.filter((opt) =>
//       opt.label.toLowerCase().includes(inputValue.toLowerCase())
//     );
//   };

//   // Load options asynchronously
//   const loadOptions = (inputValue) =>
//     new Promise((resolve) => {
//       setTimeout(() => {
//         resolve(filterOptions(inputValue));
//       }, 500);
//     });

//   return (
//     <AsyncSelect
//       isMulti
//       isClearable
//       cacheOptions
//       defaultOptions={filterList} // show options initially
//       value={selectedOptions}
//       onChange={setSelectedOptions}
//       loadOptions={loadOptions}
//       components={{ ValueContainer }}
//       styles={customStyles}
//       placeholder="--"
//       hideSelectedOptions={false}
//       getOptionLabel={(e) => e.label} // ✅ ensures label is used for display
//       getOptionValue={(e) => e.value} // ✅ ensures value is used for internal tracking
//     />
//   );
// };

// export default CustomAsyncSelect;

import React, { useState, useRef, useEffect } from "react";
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
  //   // minHeight: "32px",
  //   // // padding: "0 4px",
  //   // display: "flex",
  //   // alignItems: "center",
  //   // overflow: "visible", // Changed from hidden to visible
  //   // flexWrap: "nowrap",
  //   // minHeight: "32px",
  //   // height: "32px",
  //   // maxHeight: "auto",

  //     minHeight: "32px",
  // maxHeight: "32px",
  // height: "32px",
  // padding: "0px",
  // paddingLeft: "3px",
  // paddingRight: "3px", // important: don't crowd the clear button
  // display: "flex",
  // alignItems: "center",
  // overflow: "hidden",
  // flex: 1, // helps value container take remaining space
  // }),
  // control: (provided, state) => ({
  //   ...provided,
  //   minHeight: "30px",
  //   borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  //   boxShadow: state.isFocused
  //     ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
  //     : provided.boxShadow,
  //   minHeight: "32px",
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
    textAlign: "left",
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
    // color: '#6c757d',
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
//   clearIndicator: (provided) => ({
//   ...provided,
//       position: "absolute",
//   right: "6px", // slight space from right edge
//   top: "50%",
//   transform: "translateY(-50%)",
//   cursor: "pointer",
//   zIndex: 2,
//   backgroundColor: "white", // optional: to prevent overlap issues
//   padding: "2px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// }),

};

const CustomAsyncSelect = ({ filterList, handleOnChange,meta }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const selectRef = useRef(null);

  const defaultLists = filterList?.slice(0,100);
  const filterListss = filterList?.slice(100);

  // Filter matching options
  // const filterOptions = (inputValue) => {
  //   return filterList.filter((opt) =>
  //     opt.label.includes(inputValue.toLowerCase()).slice(0,100)
  //   );
  // };

  //   // Filter matching options
  const filterOptions = (inputValue) => {
    return filterList.filter((opt) =>
      opt.label.toLowerCase().includes(inputValue.toLowerCase())
    );
  };

  // Load options asynchronously
  const loadOptions = (inputValue) =>
    new Promise((resolve) => {
      setTimeout(() => {
        if (!inputValue) {
          resolve(defaultList); // show first 100 if no input
        } else {
          resolve(filterOptions(inputValue));
        }
      }, 0); // minimal delay for responsiveness
    });

  const firstChunk = filterList?.slice(0, 1000) || [];
  const restChunk = filterList?.slice(1000) || [];

  const defaultList = firstChunk.slice(0, 100); // Initial default dropdown

  // Filter matching options
  const filterOptionss = (inputValue) => {
    const matchesInFirstChunk = firstChunk.filter((opt) =>
      opt.label.toLowerCase().includes(inputValue.toLowerCase())
    );

    if (matchesInFirstChunk.length > 0) {
      return matchesInFirstChunk.slice(0, 100); // limit to 100 results
    }

    // If nothing matched in firstChunk, fallback to search in restChunk
    const matchesInRest = restChunk.filter((opt) =>
      opt.label.toLowerCase().includes(inputValue.toLowerCase())
    );

    return matchesInRest.slice(0, 100); // also limit here
  };

  // Load options asynchronously
  const loadOptionss = (inputValue) =>
    new Promise((resolve) => {
      setTimeout(() => {
        if (!inputValue) {
          resolve(defaultList); // show default 100
        } else {
          resolve(filterOptions(inputValue));
        }
      }, 200); // minimal delay
    });
    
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
  }, [selectedOptions]); // Re-focus when selections change



  return (
    <AsyncSelect
    //   ref={selectRef}
      isMulti
      isClearable
      cacheOptions
      defaultOptions={filterList}
    //   value={selectedOptions}
      onChange={(value,action)=>handleOnChange(value,action,meta?.key)}
      loadOptions={loadOptions}
      components={{ ValueContainer }}
      styles={customStyles}
      isLoading={meta?.isLoading}
      placeholder={"--"}
      hideSelectedOptions={false}
      getOptionLabel={(e) => e.label}
      getOptionValue={(e) => e.value}
      blurInputOnSelect={false} // Prevents losing focus when selecting
      closeMenuOnSelect={false} // Keeps menu open when selecting
      openMenuOnFocus={true} // Opens menu when component receives focus
      menuShouldBlockScroll={true}
      name={meta?.filterKey === "updatedAt" ? "fromDate" : meta?.filterKey}
    />
  );
};

export default CustomAsyncSelect;