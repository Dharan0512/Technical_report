// utils/selectHelpers.js
export const getOptionFromValue = (options = [], selectedValue,name) => {
    if(name === "true"){
        console.log("options",options,selectedValue);
    }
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
    if(name === "true"){
  console.log("match",match);
    }
  return match ? [match] : [];
};

// Utility to extract a single option
export const getSingleSelectValue = (options, value) =>
  getOptionFromValue(options, value)[0] || null;

// Utility to extract multiple options
export const getMultiSelectValue = (options, value) =>
  getOptionFromValue(options, value);
