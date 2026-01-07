import React from 'react'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import DashboardTitle from './DashboardTitle'
import { Row, Col } from 'react-bootstrap';
import DashFilter from './dashFilter';
const DashboardFilters = ({
  // edi dashboard
  yearFilterOptions,
  yearSelectOption,
  monthSelectOption,
  moduleFilterOptions,
  moduleSelectOption,
  filteredMonthOptions,
  teamFilterOptions,
  teamSelectOption,
  typeFilterOptions,
  typeSelectOption,
  productFilterOptions,
  productSelectOption,
  channelFilterOptions,
  channelSelectOption,
  segmentFilterOptions,
  segmentSelectOption,
  categoryFilterOptions,
  categorySelectOption,
  handleFilterChange,
  getCurrentYear,
  GAFilterOptions,
  GASelectOption,
  SAFilterOptions,
  SASelectOption,
  FILTERTYPE,
  // api dashboard

}) => {
  return (
    <Row className="Filters">
      <Col className="Year">
        <DashFilter
          placeholder={"Year"}
          name={"Year"}
          filterOptions={yearFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={yearSelectOption}
          isClearable={false}
        />
      </Col>
      <Col className="Month">
        <DashFilter
          placeholder={"Month"}
          name={"Month"}
          filterOptions={filteredMonthOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={monthSelectOption}
          isDisabledField={
            !yearSelectOption || yearSelectOption?.value > getCurrentYear()
          }
        />
      </Col>
      {FILTERTYPE === "API" && (
      <Col className="Module">
        <DashFilter
          placeholder={"Module"}
          name={"Module"}
          filterOptions={moduleFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={moduleSelectOption}
          isDisabledField={true}
          />
      </Col>
        )}
      <Col className="Team">
        <DashFilter
          placeholder={"Team"}
          name={"Team"}
          filterOptions={teamFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={teamSelectOption}
          isMulti={true}
        />
      </Col>
      {FILTERTYPE === "EDI" && (
      <Col className="Type">
        <DashFilter
          placeholder={"Type"}
          name={"Type"}
          filterOptions={typeFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={typeSelectOption}
          isMulti={true}
        />
      </Col>
      )}
      <Col className="Product">
        <DashFilter
          placeholder={"Product"}
          name={"Product"}
          filterOptions={productFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={productSelectOption}
          isMulti={true}
        />
      </Col>
      {FILTERTYPE === "EDI" && (
      <Col className="Channel">
        <DashFilter
          placeholder={"Channel Type"}
          name={"ChannelType"}
          filterOptions={channelFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={channelSelectOption}
          />
      </Col>
        )}
      <Col className="Category">
        <DashFilter
          placeholder={"Category"}
          name={"Category"}
          filterOptions={categoryFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={categorySelectOption}
          isMulti={true}
        />
      </Col>
      <Col className="Segment">
        <DashFilter
          placeholder={"Segment"}
          name={"Segment"}
          filterOptions={segmentFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={segmentSelectOption}
          isMulti={true}
        />
      </Col>
      {FILTERTYPE === "API" && (
      <>
      <Col className="Global Account">
        <DashFilter
          placeholder={"Global Account"}
          name={"GlobalAccount"}
          filterOptions={GAFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={GASelectOption}
        />
      </Col>
      <Col className="Strategic Account">
        <DashFilter
          placeholder={"Strategic Account"}
          name={"StrategicAccount"}
          filterOptions={SAFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={SASelectOption}
        />
      </Col>
      </>
      )}
    </Row>
  );
};



export default DashboardFilters