import React from "react";
import Select from "react-select";
import { Card, Row, Col } from "react-bootstrap";
const PartnerFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  selectedOption,
  name,
  isMulti=false,
  isSearchable=false,  
  isDropdownIndicator = true,
  isDisabled = false
}) => {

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
    fontSize: "15px",
    fontWeight: 200,
  }),
      control: (provided) => ({
      ...provided,
      minHeight: '45px', // Increase the height by 5px (default is 40px)
    }),
  };

  return (
    // <Card className="mt-3" style={{ zIndex: 1 }}>
    <Card className="mt-2">
      <Row>
        <Col>
          <Select
            value={selectedOption}
            onChange={(value, action) => handleFilterChange(value, action)}
            options={filterOptions ? filterOptions: []}
            placeholder={placeholder}
            isClearable
            isSearchable={isSearchable}
            isMulti={isMulti}
            name={name}
            styles={customStyles}
            // components={{ DropdownIndicator: () => null, IndicatorSeparator: null }}
            components={isDropdownIndicator ? {} :{ DropdownIndicator: () => null, IndicatorSeparator: null }}
            isDisabled={isDisabled}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default PartnerFilter;
