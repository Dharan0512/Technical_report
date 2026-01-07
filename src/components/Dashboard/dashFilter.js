import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Card, Row, Col } from "react-bootstrap";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import { useApiDashboardContext } from "../../context/apiDashboardContext/apiDashboardContext";
const DashFilter = ({
  placeholder,
  filterOptions,
  handleFilterChange,
  selectedOption,
  name,
  isMulti=false,
  isDisabledField=false,
  isClearable=true
}) => {
const {
  KPIBoxBackLogLoading,
  toBeStartedLoader,
  inProgressLoader,
  blockedLoader,
  cancelledLoader,
  noUpdateLoader,
  newRequestLoader,
  upcomingDeliveryLoader,
  deployedProjectsLoader,
  inUATLoader,
} = useDashboardContext();

const {
  newRequestCountLoading,
  completedCountLoading,
  TATCountLoading,
  backlogRequestCountLoading,
  toBeStartedCountLoading,
  inProgressCountLoading,
  blockedCountLoading,
  cancelledCountLoading,
  totalDocumentCountLoading,
  totalCustomerCountLoading,
  totalEnrichmentPlatformLoading,
} = useApiDashboardContext();


  const customStylesOld = {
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
  const customStyles = {
  valueContainer: (provided) => ({
    ...provided,
    width: "100%", // Take full width of parent
    maxWidth: "200px", // Constrain width on large screens
    minWidth: "80px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",

  //     flex: "1 1 auto", // flex-grow + shrink
  // minWidth: 0,
  // whiteSpace: "nowrap",
  // overflow: "hidden",
  // textOverflow: "ellipsis",
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: 10,
    transition: "background-color 0.3s ease",
  }),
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
            isClearable={isClearable}
            isDisabled={(KPIBoxBackLogLoading || toBeStartedLoader ||
              inProgressLoader ||
              blockedLoader ||
              cancelledLoader ||
              noUpdateLoader ||
              newRequestLoader ||
              upcomingDeliveryLoader ||
              deployedProjectsLoader || inUATLoader || 
              newRequestCountLoading ||
              completedCountLoading ||
              TATCountLoading ||
              backlogRequestCountLoading ||
              toBeStartedCountLoading ||
              inProgressCountLoading ||
              blockedCountLoading ||
              cancelledCountLoading ||
              totalDocumentCountLoading ||
              totalCustomerCountLoading ||
              totalEnrichmentPlatformLoading || 
              isDisabledField
            )} 
            name={name}
            styles={customStyles}
            isMulti={isMulti}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default DashFilter;
