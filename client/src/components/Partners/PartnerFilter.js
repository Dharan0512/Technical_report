import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Card, Row, Col } from "react-bootstrap";
const PartnerFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  selectedOption,
  name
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
  })
  };

  return (
    <Card className="mt-3" style={{ zIndex: 1000 }}>
      <Row>
        <Col>
          <Select
            value={selectedOption}
            onChange={(value, action) => handleFilterChange(value, action)}
            options={filterOptions}
            placeholder={placeholder}
            isClearable
            // isDisabled={(KPIBoxBackLogLoading ||
            //  toBeStartedLoader ||
            //   inProgressLoader ||
            //   blockedLoader ||
            //   cancelledLoader ||
            //   noUpdateLoader ||
            //   newRequestLoader ||
            //   upcomingDeliveryLoader ||
            //   deployedProjectsLoader)} 
            name={name}
            styles={customStyles}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default PartnerFilter;
