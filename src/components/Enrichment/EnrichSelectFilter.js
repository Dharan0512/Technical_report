import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Card, Row, Col } from "react-bootstrap";

const EnrichSelectFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  selectedOption,
  name,
  isMulti,
  defaultValue,
  isClearable,
  isSearchable,
}) => {



  const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap", /* Prevent text from wrapping */
      overflow: "hidden", /* Hide overflow text */
      textOverflow: "ellipsis"
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 10,
      transition: "background-color 0.3s ease"
    })
  };

  return (
    <Card className="mt-3" style={{ zIndex: 99 }}>
      <Row>
        <Col>
          <Select
            value={selectedOption}
            onChange={(value, action) => handleFilterChange(value, action)}
            options={filterOptions}
            placeholder={placeholder}
            isClearable
            isDisabled={false} 
            name={name}
            styles={customStyles}
            isMulti={isMulti}
            defaultValue={defaultValue}
            isSearchable={isSearchable}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default EnrichSelectFilter;
