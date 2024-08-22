import React from 'react'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import DashboardTitle from './DashboardTitle'
import { Row, Col } from 'react-bootstrap';
import DashFilter from './dashFilter';
const DashboardFilters = ({
  yearFilterOptions,
  yearSelectOption,
  monthSelectOption,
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
      <Col className="Channel">
        <DashFilter
          placeholder={"Channel"}
          name={"Channel"}
          filterOptions={channelFilterOptions}
          handleFilterChange={handleFilterChange}
          selectedOption={channelSelectOption}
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
    </Row>
  );
};



export default DashboardFilters