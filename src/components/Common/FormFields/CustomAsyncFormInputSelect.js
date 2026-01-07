import React, { useState, useRef, useEffect } from "react";
import { Button } from "react-bootstrap";
import AsyncSelect from "react-select/async";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
const currentDomain = REDIRECTDOMAIN;
const CustomAsyncFormInputSelect = ({
  filterList,
  handleSearchInput,
  handleOnChange,
  meta,
  defaultValue,
  className,
  customStyles,
  isPartnerNotExist=false,
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [defaultValueTemp, setDefaultValue] = useState([]);
  const selectRef = useRef(null);

  const filterOptions = (inputValue) => {
    const lower = inputValue.toLowerCase();

    // ✅ Filtered matches
    const matched = filterList.filter((opt) =>
      opt.label.toLowerCase().includes(lower)
    );

    // ✅ Ensure selected items are still in dropdown
    const allSelected = selectedOptions || filterList;
    // const selectedNotInMatched = allSelected?.filter(sel =>
    // !matched.some(m => m.value === sel.value)
    // );

    // ✅ Merge both to show full list with selected items
    return [...matched];
  };

  const handleChange = (value, action, filterKey) => {
    setSelectedOptions(value);
    if (action.action === "clear") {
      setDefaultValue(null);
    } else {
      setDefaultValue(value);
    }
    handleOnChange(value, action, filterKey);
  };

  // Load options asynchronously
  const loadOptions = (inputValue) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(filterOptions(inputValue));
      }, 300); // Reduced timeout for better responsiveness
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
  }, [selectedOptions, filterList]); // Re-focus when selections change

  useEffect(() => {
    if (defaultValue) {
      setDefaultValue(defaultValue);
    }
  }, [defaultValue]);

  return (
    <>
    {isPartnerNotExist && (
    <AsyncSelect
      isMulti={meta.isMulti}
      isClearable
      cacheOptions
      defaultOptions={filterList}
      onChange={(value, action) => handleChange(value, action, meta.filterKey)}
      loadOptions={loadOptions}
      options={filterList}
      styles={customStyles}
      placeholder={"--"}
      hideSelectedOptions={false}
      defaultValue={defaultValueTemp || meta.value}
      value={meta.value || defaultValueTemp}
      getOptionLabel={(e) => e.label}
      getOptionValue={(e) => e.value}
      blurInputOnSelect={false} // Prevents losing focus when selecting
      closeMenuOnSelect={true} // Keeps menu open when selecting
      openMenuOnFocus={true} // Opens menu when component receives focus
      menuShouldBlockScroll={true}
      name={meta.filterKey}
      className={className}
      required={meta.required}
      menuPlacement={meta.isMenuPlacement}
      isDisabled={meta?.disabled}
      noOptionsMessage={(props) => {
        // const noOptions = filterList.length === 0;
        return (
            <span className="d-flex justify-content-between">
              <i>No options found</i>{" "}
              <Button
                variant="primary"
                size="sm"
                href={`https://${currentDomain}/v2/partners/show/new`}
                target="_blank"
              >
                Create Partner
              </Button>
            </span>
        );
      }}
      // noOptionsMessage={(props)=>{
      //   const noOptions = filterList.length === 0;
      //   return(
      //     <span>No option found</span>
      //   )
      // }}
    />
    )}
        {!isPartnerNotExist && (
    <AsyncSelect
      isMulti={meta.isMulti}
      isClearable
      cacheOptions
      defaultOptions={filterList}
      onChange={(value, action) => handleChange(value, action, meta.filterKey)}
      loadOptions={loadOptions}
      options={filterList}
      styles={customStyles}
      placeholder={"--"}
      hideSelectedOptions={false}
      defaultValue={defaultValueTemp}
      value={meta.value || defaultValueTemp}
      getOptionLabel={(e) => e.label}
      getOptionValue={(e) => e.value}
      blurInputOnSelect={false} // Prevents losing focus when selecting
      closeMenuOnSelect={true} // Keeps menu open when selecting
      openMenuOnFocus={true} // Opens menu when component receives focus
      menuShouldBlockScroll={true}
      name={meta.filterKey}
      className={className}
      required={meta.required}
      menuPlacement={meta.isMenuPlacement}
      isDisabled={meta?.disabled}
    />
    )}
    </>
  );
};
export default CustomAsyncFormInputSelect;
