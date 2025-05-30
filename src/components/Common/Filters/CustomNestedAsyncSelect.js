import React, { useState, useEffect, useMemo } from 'react';
import AsyncSelect from 'react-select/async';
import { components } from 'react-select';

// Custom ValueContainer to show selection info
const ValueContainerOld = ({ children, ...props }) => {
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

const ValueContainer = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  const isMenuOpen = selectProps.menuIsOpen;

  // Separate the input element from other children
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
          minWidth: 0,
        }}
      >
        {!isMenuOpen && hasValue && count > 0 && (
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



const ValueContainers = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  const isMenuOpen = selectProps.menuIsOpen;

  // Separate the input element from other children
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
          minWidth: 0,
        }}
      >
        {!isMenuOpen && hasValue && count > 0 && (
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

// customSingleParent issue fixed
const CustomNestedAsyncSelectOld = ({ initialData = [], meta, handleOnChange }) => {
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [activeProductOptions, setActiveProductOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState([]);

  // Process products into parent-child structure
  useEffect(() => {
    if (!initialData || initialData.length === 0) return;

    const structured = initialData.map((mainProduct) => {
      // If no subProducts, create a simple option without children
      if (!mainProduct.subProducts || mainProduct.subProducts.length === 0) {
        return {
          value: mainProduct.mainProductId,
          label: mainProduct.mainProductName,
          isParent: true,
          hasNoChildren: true
        };
      }
      
      // Otherwise create parent with children options
      return {
        label: mainProduct.mainProductName,
        value: mainProduct.mainProductId,
        isParent: true,
        options: mainProduct.subProducts.map((subProduct) => ({
          value: subProduct.id,
          label: subProduct.name,
          isParent: false,
          parentId: mainProduct.mainProductId,
          parentLabel: mainProduct.mainProductName
        })),
      };
    });

    setDropdownOptions(structured);
  }, [initialData]);

  // Set active options whenever dropdownOptions change
  useEffect(() => {
    // Split into options with children and standalone options
    const optionsWithChildren = dropdownOptions
      .filter(item => !item.hasNoChildren)
      .map((parent) => ({
        label: parent.label,
        value: parent.value,
        isParent: true,
        options: parent.options || [],
      }));
    
    const standaloneOptions = dropdownOptions
      .filter(item => item.hasNoChildren)
      .map(item => ({
        label: item.label,
        value: item.value,
        isParent: true,
        hasNoChildren: true
      }));
    
    // Combine both types of options
    setActiveProductOptions([...optionsWithChildren, ...standaloneOptions]);
  }, [dropdownOptions]);

  // Initialize selectedValues from meta.value if available
  useEffect(() => {
    if (meta?.value) {
      setSelectedValues(Array.isArray(meta.value) ? meta.value : []);
    }
  }, [meta?.value]);

  const handleChange = (selectedOptions, action, filterKey) => {
    const newValues = selectedOptions || [];
    setSelectedValues(newValues);
    handleOnChange(newValues, action, filterKey);
  };

  // Find the parent option for a given child option
  const findParentOption = (childValue) => {
    for (const parent of activeProductOptions) {
      if (parent.options) {
        const childExists = parent.options.some(child => child.value === childValue);
        if (childExists) return parent;
      }
    }
    return null;
  };

  const handleParentCheckboxChange = (parentOption, checked) => {
    let updatedSelectedValues = [...selectedValues];

    // Handle standalone options (no children)
    if (parentOption.hasNoChildren) {
      if (checked) {
        // Add if not already selected
        if (!updatedSelectedValues.some(item => item.value === parentOption.value)) {
          updatedSelectedValues = [...updatedSelectedValues, {
            value: parentOption.value,
            label: parentOption.label,
            isParent: true,
            hasNoChildren: true
          }];
        }
      } else {
        // Remove if selected
        updatedSelectedValues = updatedSelectedValues.filter(
          item => item.value !== parentOption.value
        );
      }
    } 
    // Handle parent with children
    else if (parentOption.options && parentOption.options.length > 0) {
      // First remove any existing child options of this parent
      updatedSelectedValues = updatedSelectedValues.filter(
        (item) => !parentOption.options.some((option) => option.value === item.value)
      );

      // If checked, add all child options
      if (checked) {
        // Add the parent option itself
        const parentData = {
          value: parentOption.value,
          label: parentOption.label,
          isParent: true
        };
        
        // Add all child options
        const childOptions = parentOption.options.map(child => ({
          value: child.value,
          label: child.label,
          isParent: false,
          parentId: parentOption.value,
          parentLabel: parentOption.label
        }));
        
        updatedSelectedValues = [
          ...updatedSelectedValues,
          ...childOptions
        ];
      }
    }

    handleChange(updatedSelectedValues, { action: "select-option", name: meta?.filterKey }, meta?.filterKey);
  };

  const handleChildCheckboxChange = (childOption, checked) => {
    let updatedSelectedValues = [...selectedValues];
    
    if (checked) {
      // Add child if not already selected
      if (!updatedSelectedValues.some(item => item.value === childOption.value)) {
        updatedSelectedValues = [...updatedSelectedValues, {
          value: childOption.value,
          label: childOption.label,
          isParent: false,
          parentId: childOption.parentId,
          parentLabel: childOption.parentLabel
        }];
      }
    } else {
      // Remove child if selected
      updatedSelectedValues = updatedSelectedValues.filter(
        (item) => item.value !== childOption.value
      );
    }
    
    handleChange(updatedSelectedValues, { action: "select-option", name: meta?.filterKey }, meta?.filterKey);
  };

  const isChildSelected = (childOption) => {
    return selectedValues.some((item) => item.value === childOption.value);
  };

  const isParentSelected = (parentOption) => {
    // For standalone options
    if (parentOption.hasNoChildren) {
      return selectedValues.some(item => item.value === parentOption.value);
    }
    
    // For parent with children, check if all children are selected
    if (!parentOption.options || parentOption.options.length === 0) return false;
    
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
      onClick={(e) => {
        e.stopPropagation();
        handleChildCheckboxChange(data, !isChildSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isChildSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleChildCheckboxChange(data, e.target.checked);
        }}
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
      onClick={(e) => {
        e.stopPropagation();
        handleParentCheckboxChange(data, !isParentSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isParentSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleParentCheckboxChange(data, e.target.checked);
        }}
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

  // Custom standalone option component
  const customStandaloneOption = ({ data }) => (
    <div 
      style={{ 
        paddingTop: "5px", 
        paddingBottom: "5px",
        cursor: "pointer"
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleParentCheckboxChange(data, !isParentSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isParentSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleParentCheckboxChange(data, e.target.checked);
        }}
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
      activeProductOptions.filter(item => {
        // For items with options (parent with children)
        if (item.options) {
          return item.label.toLowerCase().includes(inputValue.toLowerCase()) ||
            item.options.some(option => 
              option.label.toLowerCase().includes(inputValue.toLowerCase())
            );
        }
        // For standalone items
        return item.label.toLowerCase().includes(inputValue.toLowerCase());
      })
    );
  };

  // Custom component renderer based on option type
  const formatOptionLabel = (option, { context }) => {
    if (context === 'menu') {
      if (option.hasNoChildren) {
        return customStandaloneOption({ data: option });
      } else if (!option.options && !option.isParent) {
        return customOption({ data: option });
      } else if (option.isParent) {
        return customParentOption({ data: option });
      }
    }
    return option.label;
  };

  return (
    <div>
      <AsyncSelect
        cacheOptions={true}
        defaultOptions={activeProductOptions}
        loadOptions={loadOptions}
        value={selectedValues}
        onChange={(value, action) => handleChange(value, action, meta?.filterKey)}
        isMulti
        styles={customStyles}
        placeholder="--Select Products--"
        closeMenuOnSelect={false}
        components={{
          GroupHeading: customParentOption,
          ValueContainer: ValueContainer
        }}
        formatOptionLabel={formatOptionLabel}
        hideSelectedOptions={false}
        menuShouldBlockScroll={true}
        name={meta?.filterKey}
        isClearable={true}
      />
    </div>
  );
};

const CustomNestedAsyncSelect = ({ initialData = [], meta, handleOnChange,isLoading }) => {
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [activeProductOptions, setActiveProductOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState([]);

  // Process products into parent-child structure
  useEffect(() => {
    if (!initialData || initialData.length === 0) return;

    const structured = initialData.map((mainProduct) => {
      // If no subProducts, create a simple option without children
      if (!mainProduct.subProducts || mainProduct.subProducts.length === 0) {
        return {
          value: mainProduct.mainProductId,
          label: mainProduct.mainProductName,
          isParent: true,
          hasNoChildren: true
        };
      }
      
      // Otherwise create parent with children options
      return {
        label: mainProduct.mainProductName,
        value: mainProduct.mainProductId,
        isParent: true,
        options: mainProduct.subProducts.map((subProduct) => ({
          value: subProduct.id,
          label: subProduct.name,
          isParent: false,
          parentId: mainProduct.mainProductId,
          parentLabel: mainProduct.mainProductName
        })),
      };
    });

    setDropdownOptions(structured);
  }, [initialData]);

  // Set active options whenever dropdownOptions change
  useEffect(() => {
    // Split into options with children and standalone options
    const optionsWithChildren = dropdownOptions
      .filter(item => !item.hasNoChildren)
      .map((parent) => ({
        label: parent.label,
        value: parent.value,
        isParent: true,
        options: parent.options || [],
      }));
    
    const standaloneOptions = dropdownOptions
      .filter(item => item.hasNoChildren)
      .map(item => ({
        label: item.label,
        value: item.value,
        isParent: true,
        hasNoChildren: true
      }));
    
    // Combine both types of options
    setActiveProductOptions([...optionsWithChildren, ...standaloneOptions]);
  }, [dropdownOptions]);

  // Initialize selectedValues from meta.value if available
  useEffect(() => {
    if (meta?.value) {
      setSelectedValues(Array.isArray(meta.value) ? meta.value : []);
    }
  }, [meta?.value]);

  const handleChange = (selectedOptions, action, filterKey) => {
    const newValues = selectedOptions || [];
    setSelectedValues(newValues);
    handleOnChange(newValues, action, filterKey);
  };

  // Find the parent option for a given child option
  const findParentOption = (childValue) => {
    for (const parent of activeProductOptions) {
      if (parent.options) {
        const childExists = parent.options.some(child => child.value === childValue);
        if (childExists) return parent;
      }
    }
    return null;
  };

  const handleParentCheckboxChange = (parentOption, checked) => {
    let updatedSelectedValues = [...selectedValues];

    // Handle standalone options (no children)
    if (parentOption.hasNoChildren) {
      if (checked) {
        // Add if not already selected
        if (!updatedSelectedValues.some(item => item.value === parentOption.value)) {
          updatedSelectedValues = [...updatedSelectedValues, {
            value: parentOption.value,
            label: parentOption.label,
            isParent: true,
            hasNoChildren: true
          }];
        }
      } else {
        // Remove if selected
        updatedSelectedValues = updatedSelectedValues.filter(
          item => item.value !== parentOption.value
        );
      }
    } 
    // Handle parent with children
    else if (parentOption.options && parentOption.options.length > 0) {
      if (checked) {
        // First, make sure we're not adding duplicates
        const existingChildValues = new Set(updatedSelectedValues.map(item => item.value));
        
        // Add all child options that aren't already selected
        parentOption.options.forEach(childOption => {
          if (!existingChildValues.has(childOption.value)) {
            updatedSelectedValues.push({
              value: childOption.value,
              label: childOption.label,
              isParent: false,
              parentId: parentOption.value,
              parentLabel: parentOption.label
            });
          }
        });
      } else {
        // Remove all child options of this parent
        updatedSelectedValues = updatedSelectedValues.filter(
          item => !parentOption.options.some(option => option.value === item.value)
        );
      }
    }

    handleChange(updatedSelectedValues, { action: "select-option", name: meta?.filterKey }, meta?.filterKey);
  };
  const handleParentCheckboxChangeOld = (parentOption, checked) => {
  let updatedSelectedValues = [...selectedValues];

  // Standalone (no children)
  if (parentOption.hasNoChildren) {
    if (checked) {
      if (!updatedSelectedValues.some(item => item.value === parentOption.value)) {
        updatedSelectedValues.push({
          value: parentOption.value,
          label: parentOption.label,
          isParent: true,
          hasNoChildren: true,
        });
      }
    } else {
      updatedSelectedValues = updatedSelectedValues.filter(
        item => item.value !== parentOption.value
      );
    }
  } else {
    const childValues = parentOption.options.map(opt => opt.value);

    if (checked) {
      const existingChildValues = new Set(updatedSelectedValues.map(item => item.value));
      parentOption.options.forEach(childOption => {
        if (!existingChildValues.has(childOption.value)) {
          updatedSelectedValues.push({
            value: childOption.value,
            label: childOption.label,
            isParent: false,
            parentId: parentOption.value,
            parentLabel: parentOption.label,
          });
        }
      });
    } else {
      // ✅ Remove all child options belonging to this parent
      updatedSelectedValues = updatedSelectedValues.filter(
        item => !childValues.includes(item.value)
      );
    }
  }

  setSelectedValues(updatedSelectedValues);
  handleOnChange(updatedSelectedValues, 'select-option', meta?.name || '');
};

  const handleChildCheckboxChange = (childOption, checked) => {
    let updatedSelectedValues = [...selectedValues];
    
    if (checked) {
      // Add child if not already selected
      if (!updatedSelectedValues.some(item => item.value === childOption.value)) {
        updatedSelectedValues = [...updatedSelectedValues, {
          value: childOption.value,
          label: childOption.label,
          isParent: false,
          parentId: childOption.parentId,
          parentLabel: childOption.parentLabel
        }];
      }
    } else {
      // Remove child if selected
      updatedSelectedValues = updatedSelectedValues.filter(
        (item) => item.value !== childOption.value
      );
    }
    
    handleChange(updatedSelectedValues, { action: "select-option", name: meta?.filterKey }, meta?.filterKey);
  };

  const isChildSelected = (childOption) => {
    return selectedValues.some((item) => item.value === childOption.value);
  };

  const isParentSelected = (parentOption) => {
    // For standalone options
    if (parentOption.hasNoChildren) {
      return selectedValues.some(item => item.value === parentOption.value);
    }
    
    // For parent with children, check if all children are selected
    if (!parentOption.options || parentOption.options.length === 0) return false;
    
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
      onClick={(e) => {
        e.stopPropagation();
        handleChildCheckboxChange(data, !isChildSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isChildSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleChildCheckboxChange(data, e.target.checked);
        }}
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
      onClickCapture={(e) => {
        e.stopPropagation();
        e.preventDefault();
        handleParentCheckboxChange(data, !isParentSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isParentSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleParentCheckboxChange(data, e.target.checked);
        }}
        style={{ 
          marginRight: "8px",
          width: "16px",
          height: "16px",
          cursor: "pointer"
        }}
        onClick={(e) => e.stopPropagation()}
      />
      <strong>{data.label}</strong>
    </div>
  );

  // Custom standalone option component
  const customStandaloneOption = ({ data }) => (
    <div 
      style={{ 
        paddingTop: "5px", 
        paddingBottom: "5px",
        cursor: "pointer"
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleParentCheckboxChange(data, !isParentSelected(data));
      }}
    >
      <input
        type="checkbox"
        value={data.value}
        checked={isParentSelected(data)}
        onChange={(e) => {
          e.stopPropagation();
          handleParentCheckboxChange(data, e.target.checked);
        }}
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
      activeProductOptions.filter(item => {
        // For items with options (parent with children)
        if (item.options) {
          return item.label.toLowerCase().includes(inputValue.toLowerCase()) ||
            item.options.some(option => 
              option.label.toLowerCase().includes(inputValue.toLowerCase())
            );
        }
        // For standalone items
        return item.label.toLowerCase().includes(inputValue.toLowerCase());
      })
    );
  };

  // Custom component renderer based on option type
  const formatOptionLabel = (option, { context }) => {
    console.log("option",option);
    if (context === 'menu') {
      if (option.hasNoChildren) {
        return customStandaloneOption({ data: option });
      } else if (!option.isParent) {
        return customOption({ data: option });
      } else if (option.isParent) {
        return customParentOption({ data: option });
      }
    }
    return option.label;
  };

  useEffect(()=>{
    console.log("Selected values:", activeProductOptions);
  },[activeProductOptions])

  return (
    <div>
      <AsyncSelect
        cacheOptions={true}
        defaultOptions={activeProductOptions}
        loadOptions={loadOptions}
        value={selectedValues}
        onChange={(value, action) => handleChange(value, action, meta?.filterKey)}
        isMulti
        styles={customStyles}
        placeholder="--Select Products--"
        closeMenuOnSelect={false}
        components={{
          GroupHeading: customParentOption,
          ValueContainer: ValueContainer
        }}
        formatOptionLabel={formatOptionLabel}
        hideSelectedOptions={false}
        menuShouldBlockScroll={true}
        name={meta?.filterKey}
        isClearable={true}
        isLoading={ meta?.isLoading}
      />
    </div>
  );
};

export default CustomNestedAsyncSelect;

