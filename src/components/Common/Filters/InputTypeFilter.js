import React from "react";
import Select from "react-select";
import { Row, Col } from "react-bootstrap";

/*
  - Get data after 2 character input
*/
const InputTypeFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  handleInputChange,
  selectedOption,
  name,
  isMulti = false,
  isSearchable = false,
  isDropdownIndicator = true,
  isDisabled = false,
  isLoading = false,
}) => {
  const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap" /* Prevent text from wrapping */,
      overflow: "hidden" /* Hide overflow text */,
      textOverflow: "ellipsis",
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 10,
      transition: "background-color 0.3s ease",
    }),
    placeholder: (provided) => ({
      ...provided,
      fontSize: "11px",
      fontWeight: 200,
    }),
    control: (provided) => ({
      ...provided,
      minHeight: "45px", // Increase the height by 5px (default is 40px)
    }),
  };

  return (
    // <Card className="mt-3" style={{ zIndex: 1 }}>
    <div>
      <Row>
        <Col>
          <Select
            value={selectedOption}
            onChange={(value, action) => handleFilterChange(value, action)}
            onInputChange={(value, meta) => handleInputChange(value, meta)}
            options={filterOptions ? filterOptions : []}
            placeholder={placeholder}
            isClearable
            isSearchable={isSearchable}
            isMulti={isMulti}
            name={name}
            styles={customStyles}
            // components={{ DropdownIndicator: () => null, IndicatorSeparator: null }}
            components={
              isDropdownIndicator
                ? {}
                : { DropdownIndicator: () => null, IndicatorSeparator: null }
            }
            isDisabled={isDisabled}
            isLoading={isLoading}
          />
        </Col>
      </Row>
    </div>
  );
};

export default InputTypeFilter;
