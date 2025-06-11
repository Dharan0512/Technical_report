import React from 'react';
import Select from 'react-select';
import Button from 'react-bootstrap/Button';

const CustomSelect = ({
  suggestions,
  nameLabel,
  handleObjChange,
  handleApiType,
  thirdArgument,
}) => {
  return (
    <Select
      classNamePrefix="react-select"
      onChange={(newValue, type) => handleObjChange("name", newValue, type, thirdArgument)}
      onInputChange={(newValue, meta) => handleApiType(newValue, meta, "Partner")}
      options={suggestions}
      value={nameLabel}
      placeholder="Search.."
      name="customerName"
      isSearchable
      isClearable
      required={true}
      styles={customStyles}
      components={{
        DropdownIndicator: DropdownIndicatorCustoms,
      }}
      noOptionsMessage={(props) => {
        const noOptions = suggestions.length === 0;
        return (
          noOptions && (
            <span className="d-flex justify-content-between">
              <i>No options found</i>{" "}
              <Button variant="primary" size="sm">
                Create Customer
              </Button>
            </span>
          )
        );
      }}
    />
  );
};

export default CustomSelect;
