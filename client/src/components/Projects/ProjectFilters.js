import React, { useState } from 'react'
import { PartnerFilter, PlatformFilter,LoaScopeFilter, DateFilter,SortByFilter,StatusFilter } from '../Common/Filters'
import { Card } from 'react-bootstrap'
// export const handleApiType = (input, meta, type) => {
//     if(input.length > 3){
//         ProjectSearchFilter(input,type)
//     }
// }
const ProjectFilters = () => {
  const [suggestions, setSuggestions] = useState([]);

  return (
    <Card className='mt-3'>
        <Row>
            <Col>Partner</Col>
            <Col>Platform</Col>
            <Col>LOA Scope</Col>
            <Col>Sort By</Col>
            <Col xs={2} style={{ display: "inline-block", width: "3%" }}></Col>
        </Row>
        <Row>
        <Col>
          <PartnerFilter
            suggestions={suggestions}
            handleChanges={handleChanges}
            handleApiType={handleApiType}
          />
        </Col>
        <Col>
          <PlatformFilter
            suggestions={suggestions}
            handleChanges={handleChanges}
            handleApiType={handleApiType}
          />
        </Col>
        <Col>
          <LoaScopeFilter
            loaScopeOptionList={loaScopeOptionList}
            handleChange={handleChange}
          />
        </Col>
        <Col>
          <SortByFilter
            SortByData={SortByData}
            handleSortBy={handleSortBy}
          />
        </Col>
      </Row>
      <Row className="mt-1">
        <Col>Status</Col>
        <Col>Filter By Date</Col>
      </Row>
      <Row>
        <Col>
          <StatusFilter
            statusOptionList={statusOptionList}
            handleChange={handleChange}
          />
        </Col>
        <Col>
          <DateFilter
            sortDateDefault={sortDateDefault}
            selected={selected}
            handleSortDateChange={handleSortDateChange}
            handleFromDateInput={handleFromDateInput}
            handleToDateInput={handleToDateInput}
            valueFrom={valueFrom}
            valueTo={valueTo}
          />
        </Col>
      </Row>
    </Card>
  )
}

export default ProjectFilters