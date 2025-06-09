import React, { memo, useState } from 'react';
import { Row, Col, Button, Card,Spinner } from 'react-bootstrap';
import {IconArrowLeft, IconInfoCircleFilled, IconSquareArrowLeftFilled} from '@tabler/icons-react'; // Replace with the correct import path
import FilterButton from './filterButton';
import DownloadDashboardPNG from './downloadDashboardPNG';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { saveAs } from 'file-saver';
import { toast } from 'react-toastify';

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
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
  exportOn=false,
  type,
  dashboardListFilterQuery
}) => {
 const location = useLocation();
 const navigate = useNavigate();
 const [isLoader,setIsLoader] = useState(false);

 const handleBack = () => {
   navigate(-1);
 }

   const date = new Date();
  const formattedDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;


 const handleTitleForAPI = (str) => {
  const mapping = {
    "EDI Active List Page": "active",
    "EDI New Request List Page": "newrequest",
    "EDI Deployed Projects List Page": "deployed",
    "EDI Upcoming Deliveries List Page": "upcoming",
    "EDI To be Started List Page": "tobeStarted",
    "EDI In Progress List Page": "inprogress",
    "EDI Blocked List Page": "blocked",
    "EDI In UAT List Page": "inprogressUAT",
    "EDI Cancelled List Page": "cancelled",
    "EDI No Update List Page": "noupdate"
  };

  return mapping[str] || "default"; // Ensure a valid API call
};


 const handleGenerateExport = async ()=>{
       try {
        // setValidated(false)
        setIsLoader(true)
        const response = await axios.get(
          // "http://localhost:4000/api/apienrichment/reports",
          `${process.env.REACT_APP_API_URL}/api/dashboard/edi/${handleTitleForAPI(title)}/lists/exports`,
          {
            responseType: "blob", // Ensure response is treated as a blob
            params: dashboardListFilterQuery,
            crossdomain: true,
          }
        );
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(
          blob,
          `${title}_Reports_${formattedDate}.xlsx`
        );
        // setIsLoading(false)
        setIsLoader(false)

        
        // setIsFileDownload(false)
      } catch (error) {
        notify(error.response.data,"red")
        console.error("Error downloading Excel file:", error);
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notify(jsonError.errors[0], "red");
        };
        reader.readAsText(error.response.data);
        setIsLoader(false)
      }

 }
  const isEdiDashboardActive = location.pathname === '/v2/dashboard';
  const isApiDashboardActive = location.pathname === '/v2/api/dashboard';

  return (
    <div>
      <Row className="Title & Buttons">
        <Col className='pt-3'>
          <div style={{ display: 'flex', justifyContent: 'flex-start',alignItems:"center" }}>
            {!filterOff && (
              <IconSquareArrowLeftFilled
                onClick={handleBack}
                size={30}
                stroke={2}
                color="#206BC4"
                cursor={"pointer"}
              />
            )}
          <h1
            className="text-left top-title"
            style={{
              // paddingTop: '20px',
              // fontSize: '27px',
              // fontWeight: 'bold',
              // marginTop: '5px',

               paddingLeft: '10px',
                        fontSize: '27px',
                        fontWeight: 'bold'
            }}
          >
            {title}
          </h1>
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
                  <Link
                  to="/v2/dashboard">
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
                  </Link>
                </Col>
                <Col className="tab-item2" id="2" name="2"
                                  style={{marginLeft:"-9px"}}>
                  <Link
                  to="/v2/api/dashboard">
                  <Button
                  // variant={ "2"=== "2"? "primary" : "secondary"}
                  variant={isApiDashboardActive ? "primary" : "secondary"}
                  id="2"
                  size="lg"
                  className={isApiDashboardActive ? "tabs-header" : "btn-block"}
                  style={{marginRight:"0",borderTopLeftRadius: "0px",borderBottomLeftRadius: "0px"}}
                  >
                   API Dashboard 
                  </Button>
                  </Link>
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
      {exportOn &&
      <>
      <Col>
        <div className="d-flex mt-4 justify-content-end">
            <Button type='btn' size='xl' variant="danger" onClick={handleGenerateExport}>
            <span className="px-2">
              Generate Report 
            </span>
            {isLoader ? <Spinner animation="border" /> : null}
              </Button>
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