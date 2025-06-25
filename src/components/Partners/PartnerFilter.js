import React from "react";
import Select from "react-select";
import { Row, Col } from "react-bootstrap";
import makeAnimated from "react-select/animated";

/*
  - Used for onboarding filter in list onboarding page
  - create partner form
*/
const PartnerFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  selectedOption,
  name,
  isMulti=false,
  isSearchable=false,  
  isDropdownIndicator = true,
  isDisabled = false,
  isLoading=false,
  components,
}) => {
  const animatedComponents = makeAnimated();

    const customComponentsOld = isDropdownIndicator
    ? animatedComponents
    : {
        ...animatedComponents,
        DropdownIndicator: () => null,
        IndicatorSeparator: null,
      };
    const customComponents =
    animatedComponents;
  const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap", /* Prevent text from wrapping */
      overflow: "hidden", /* Hide overflow text */
      textOverflow: "ellipsis",
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 10,
      transition: "background-color 0.3s ease"
    }),
    placeholder: (provided) => ({
    ...provided,
    fontSize: "11px",
    fontWeight: 200,
  }),
      control: (provided) => ({
      ...provided,
      minHeight: '45px', // Increase the height by 5px (default is 40px)
    }),
  };

  return (
    // <Card className="mt-3" style={{ zIndex: 1 }}>
    <div>
      <Row>
        <Col>
          <Select
            value={selectedOption}
            classNamePrefix="react-select"
            onChange={(value, action) => handleFilterChange(value, action)}
            options={filterOptions ? filterOptions: []}
            placeholder={placeholder}
            isClearable
            isSearchable={isSearchable}
            isMulti={isMulti}
            name={name}
            styles={customStyles}
            // // components={{ DropdownIndicator: () => null, IndicatorSeparator: null }}
            // components={isDropdownIndicator ? {} :{ DropdownIndicator: () => null, IndicatorSeparator: null }, components}
            components={customComponents}
            isDisabled={isDisabled}
            isLoading={isLoading}
          />
        </Col>
      </Row>
    </div>
  );
};

export default PartnerFilter;
