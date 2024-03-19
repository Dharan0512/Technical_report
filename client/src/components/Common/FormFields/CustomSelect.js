import React from 'react';
import Select from 'react-select';

const CustomSelect = ({ field, handleObjChange, customStyles, DropdownIndicatorCustoms,formData,isRequired=true }) => {
    console.log(" handleObjChange select",field)
  return (
    <Select
      onChange={(newValue, { action }) => handleObjChange(field.name, newValue, action)}
      options={field.options}
      value={field.value }
    //   value={formData.loaScope === null ? field.value : formData.loaScope}
      placeholder={"Select"}
      name={field.label}
      defaultValue={field.defaultValue}
      isClearable
      isSearchable={false}
      required={isRequired}
      styles={customStyles}
      components={{ DropdownIndicator: DropdownIndicatorCustoms }}
    />
  );
}

export default CustomSelect;
