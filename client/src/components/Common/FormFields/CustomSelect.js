import React from 'react';
import Select from 'react-select';

const CustomSelect = ({ isClearable=true,field, handleObjChange, handleInputChange, customStyles, DropdownIndicatorCustoms,formData,isRequired=true,isSearchable=false }) => {
    console.log(" handleObjChange select",field)
  return (
    <Select
      onChange={(newValue, { action }) => handleObjChange(field.name, newValue, action)}
      // onInputChange={(newValue, meta) => handleInputChange(field.name, newValue, meta)}
      options={field.options }
      value={field.value }
    //   value={formData.loaScope === null ? field.value : formData.loaScope}
      placeholder={"Select"}
      name={field.label}
      defaultValue={field.defaultValue}
      isClearable={isClearable}
      isSearchable={isSearchable}
      required={isRequired}
      styles={customStyles}
      components={{ DropdownIndicator: DropdownIndicatorCustoms }}
    />
  );
}

export default CustomSelect;
