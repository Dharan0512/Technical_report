import React , { useState, useRef, useEffect } from 'react' 
import AsyncSelect from 'react-select/async';

const CustomAsyncFormInputSelect = ({ filterList, handleSearchInput, handleOnChange, meta,defaultValue,className,customStyles }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const[defaultValueTemp, setDefaultValue] = useState([]);
  const selectRef = useRef(null);

  const filterOptions = (inputValue) => {
  const lower = inputValue.toLowerCase();

  // ✅ Filtered matches
  const matched = filterList.filter(opt =>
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
  }, [selectedOptions,filterList]); // Re-focus when selections change

  useEffect(()=>{
    if(defaultValue){
      setDefaultValue(defaultValue)
    }
  },[defaultValue])


  return (
    <AsyncSelect
    //   ref={selectRef}
      isMulti={meta.isMulti}
      isClearable
      cacheOptions
      defaultOptions={filterList}
      onChange={(value,action)=>handleChange(value,action,meta.filterKey)}
      // onInputChange={(inputValue) => {
      //   if(handleSearchInput){
      //     if(inputValue.length > 3){
      //     handleSearchInput(inputValue,meta.filterKey)
      //     }
      //   }
      // }}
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
  );
};
export default CustomAsyncFormInputSelect