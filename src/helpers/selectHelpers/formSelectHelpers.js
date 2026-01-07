// utils/selectHelpers.js
export const getOptionFromValue = (options = [], selectedValue,) => {

  if (!selectedValue) return [];

  if (Array.isArray(selectedValue)) {
    return selectedValue
      .map((val) => options.find((option) => option.value === val))
      .filter(Boolean);
  }

  if (typeof selectedValue === "string") {
    if (selectedValue.includes(",")) {
      return selectedValue
        .split(",")
        .map((v) => v.trim())
        .map((val) => options.find((option) => option.value === val))
        .filter(Boolean);
    }
    const single = options.find((option) => option.value === selectedValue);
    return single ? [single] : [];
  }


  const match = options.find((option) => option.value === selectedValue);
  return match ? [match] : [];
};

export const getOptionFromLabel = (options = [], selectedValue,name) => {

  if (!selectedValue) return [];
  if (Array.isArray(selectedValue)) {
    return selectedValue
      .map((val) => options?.find((option) => option.label === val))
      .filter(Boolean) || [];
  }

  if (typeof selectedValue === "string") {
    if (selectedValue.includes(",")) {
      return selectedValue
        .split(",")
        .map((v) => v.trim())
        .map((val) => options.find((option) => option.label === val))
        .filter(Boolean);
    }
    const single = options.find((option) => option.label === selectedValue);
    return single ? [single] : [];
  }


  const match = options.find((option) => option.label === selectedValue);
  return match ? [match] : [];
};

// Utility to extract a single option
/*
  isValueSearch: true => search by value in react select
  isValueSearch: false => search by label in react select 
*/ 
export const getSingleSelectValue = (options, value,isValueSearch=true) => {
  if(isValueSearch){
   return getOptionFromValue(options, value)[0] || null;
  }else{
    return getOptionFromLabel(options, value)[0] || null;
  }
}

// Utility to extract multiple options
export const getMultiSelectValue = (options, value,isValueSearch) => {
  if(isValueSearch){
    return getOptionFromValue(options, value);
  }else{
    return getOptionFromLabel(options, value);
  }
}

export const getSelectedOptionsByLabels = (options,value,isValueSearch)=>{
  let selectedOptions = [];
   if(isValueSearch){
    selectedOptions = getOptionFromValue(options, value)[0] || null;
  }else{
    selectedOptions = getOptionFromLabel(options, value)[0] || null;
  } 
  return selectedOptions?.label || "";
}

export const getSelectedOptionsByValue = (options,value,isValueSearch)=>{
  let selectedOptions = [];
   if(isValueSearch){
    selectedOptions = getOptionFromValue(options, value)[0] || null;
  }else{
    selectedOptions = getOptionFromLabel(options, value)[0] || null;
  } 
  // console.log("selectedOptions",selectedOptions,options,value);
  return selectedOptions?.value || "";

}



export const getSelectedOptionsByMultiLabels = (options, value, isValueSearch) => {
  let selectedOptions = [];

  if (isValueSearch) {
    selectedOptions = getOptionFromValue(options, value) || [];
  } else {
    selectedOptions = getOptionFromLabel(options, value) || [];
  }

  return selectedOptions.length > 0
    ? selectedOptions.map((val) => val?.label).join(", ")
    : "";
};

export const getSelectedOptionsByMultiValue = (options, value, isValueSearch) => {
  let selectedOptions = [];

  if (isValueSearch) {
    selectedOptions = getOptionFromValue(options, value) || [];
  } else {
    selectedOptions = getOptionFromLabel(options, value) || [];
  }

  return selectedOptions.length > 0
    ? selectedOptions.map((val) => val?.value).join(", ")
    : "";
};
