import React, { memo } from 'react';
import { Row, Col, Button, Card } from 'react-bootstrap';
import {IconInfoCircleFilled} from '@tabler/icons-react'; // Replace with the correct import path
import FilterButton from './filterButton';
import DownloadDashboardPNG from './downloadDashboardPNG';
import { useLocation } from 'react-router-dom';

const DashboardTitle = memo(({
  title,
  setFilterTriggerOnce,
  handleClearFilter,
  handleDownload,
  periodText,
  KPIBoxBackLogLoading,
  toBeStartedLoader,
  inProgressLoader,
  blockedLoader,
  cancelledLoader,
  noUpdateLoader,
  newRequestLoader,
  upcomingDeliveryLoader,
  deployedProjectsLoader,
  pngLoader,
  filterOff=true,
  type,
}) => {
 const location = useLocation();

  const isEdiDashboardActive = location.pathname === '/v2/dashboard';
  const isApiDashboardActive = location.pathname === '/v2/api/dashboard';


  return (
    <div>
      <Row className="Title & Buttons">
        <Col>
          <div
            className="text-left"
            style={{
              paddingTop: '20px',
              fontSize: '27px',
              fontWeight: 'bold',
              marginTop: '5px',
            }}
          >
            {title}
          </div>
        </Col>
       {filterOff &&
        <Col>
        <div
          style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '25px',
              marginRight: '18px',
            }}
         >
          {/* start */}
                <div className="tab-container ml-2 mr-2">
            <Row className=" d-flex tabs-header justify-content-center">
                {/* <Col className="tab-item1 pr-0" id="1" name="1" onClick={(e)=>handleTabSelect(e)} */}
                <Col className="tab-item1 pr-0" id="1" name="1"
                  style={{paddingRight:"0px"}}
                >
                 <Button
                 variant = {isEdiDashboardActive ? "primary" : "secondary"}
                  // className={"1"=== "1"? "tabs-header" : "btn-block btn-lg "}
                  className={isEdiDashboardActive ? "tabs-header" : "btn-block btn-lg"}
                  style={{marginLeft:"0",borderTopRightRadius: "0px",borderBottomRightRadius: "0px"}}
                  // style={{marginLeft:"-10px"}}
                  size="lg"
                  href='/v2/dashboard'
                  >
                   EDI Dashboard 
                  </Button>
                </Col>
                <Col className="tab-item2" id="2" name="2"
                                  style={{marginLeft:"-8px"}}>
                  <Button
                  // variant={ "2"=== "2"? "primary" : "secondary"}
                  variant={isApiDashboardActive ? "primary" : "secondary"}
                  id="2"
                  size="lg"
                  className={isApiDashboardActive ? "tabs-header" : "btn-block"}
                  style={{marginRight:"0",borderTopLeftRadius: "0px",borderBottomLeftRadius: "0px"}}
                  // className={"2"=== "2"? "tabs-header" : "btn-block"}
                  href='/v2/api/dashboard'
                  >
                   API Dashboard 
                  </Button>
                </Col>
             </Row>
          </div>
          {/* end */}
        </div>
        </Col>
}  
      </Row>
      <Row>
        <Col>
      <div>
        <div
          className="text-left"
          style={{ fontSize: '12px', fontWeight: 'bold', maxWidth: '55%' }}
        >
          <Card className="mb-1" style={{ borderRadius: '8px' }}>
            <Card.Body>
              <Card.Text>
                <div className="d-flex align-items-center">
                  <span className="info-icon">
                    <IconInfoCircleFilled color="#ff6666" size={34} />
                  </span>
                  &nbsp;
                  <span>{periodText}</span>
                </div>
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
      </div>
        </Col>
      <Col>
       {filterOff &&
              <>
        <Col>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '25px',
              marginRight: '18px',
            }}
          >
            <div style={{ marginRight: '12px' }}>
              <FilterButton initalFilterState={() => setFilterTriggerOnce(true)} type={type}/>
            </div>
            <div style={{ marginRight: '12px' }}>
              <Button
                variant="danger"
                size="lg"
                style={{ fontSize: '16px' }}
                onClick={handleClearFilter}
                disabled={
                  KPIBoxBackLogLoading ||
                  toBeStartedLoader ||
                  inProgressLoader ||
                  blockedLoader ||
                  cancelledLoader ||
                  noUpdateLoader ||
                  newRequestLoader ||
                  upcomingDeliveryLoader ||
                  deployedProjectsLoader
                }
                >
                Clear
              </Button>
            </div>
            <div>
              <DownloadDashboardPNG
                handleDownload={handleDownload}
                loader={pngLoader}
                />
            </div>
          </div>
        </Col>
                </>
      }
      </Col>
      </Row>
    </div>
  );
});


export default DashboardTitle