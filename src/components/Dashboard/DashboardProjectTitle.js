import React, { memo, useState } from "react";
import { Row, Col, Button, Card, Spinner } from "react-bootstrap";
import {
  IconArrowLeft,
  IconInfoCircleFilled,
  IconSquareArrowLeftFilled,
} from "@tabler/icons-react"; // Replace with the correct import path
import FilterButton from "./filterButton";
import DownloadDashboardPNG from "./downloadDashboardPNG";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { saveAs } from "file-saver";
import { toast } from "react-toastify";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import { objectToQueryString } from "../../utils/urlSupports";

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
const DashboardProjectTitle = memo(
  ({
    title,
    setFilterTriggerOnce,
    handleClearFilter,
    handleFilterChange,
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
    filterOff = true,
    exportOn = false,
    type,
    dashboardListFilterQuery,
  }) => {
    const {
      getAllBacklogCount,
      getAllToBeStartedCount,
      getAllInProgressCount,
      getAllCancelledCount,
      getAllBlockedCount,
      getAllNoUpdateCount,
      getAllNewRequestCount,
      getAllUpcomingDeliveriesCount,
      getAllDeployedCount,
      getBacklogProductWiseCount,
      getBacklogMilestoneWise,
      getNewProjectsMonthWise,
      getDeployedProjectsMonthWise,
      dashboardFilterQuery,
      getAllInUATCount,
    //   loaders
    } = useDashboardContext();
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
      const filterString = searchParams.get("filter");

  function getQueryValue(queryString,key){
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }
  const queryChannelValue = getQueryValue(filterString, "Channel") || "EDI";
    const [isLoader, setIsLoader] = useState(false);
    const [isEDIProjectActive, setIsEDIProjectActive] = useState(queryChannelValue === "EDI");
    const [isAPIProjectActive, setIsAPIProjectActive] = useState(queryChannelValue === "API");

    const handleBack = () => {
      navigate(-1);
    };

    const date = new Date();
    const formattedDate = `${date.getDate()}_${
      date.getMonth() + 1
    }_${date.getFullYear()}`;

    const handleTitleForAPI = (str) => {
      const mapping = {
        "EDI Project Active List Page": "active",
        "EDI Project New Request List Page": "newrequest",
        "EDI Project Deployed Projects List Page": "deployed",
        "EDI Project Upcoming Deliveries List Page": "upcoming",
        "EDI Project To be Started List Page": "tobeStarted",
        "EDI Project In Progress List Page": "inprogress",
        "EDI Project Blocked List Page": "blocked",
        "EDI Project In UAT List Page": "inprogressUAT",
        "EDI Project Cancelled List Page": "cancelled",
        "EDI Project No Update List Page": "noupdate",

        "API Project Active List Page": "active",
        "API Project New Request List Page": "newrequest",
        "API Project Deployed Projects List Page": "deployed",
        "API Project Upcoming Deliveries List Page": "upcoming",
        "API Project To be Started List Page": "tobeStarted",
        "API Project In Progress List Page": "inprogress",
        "API Project Blocked List Page": "blocked",
        "API Project In UAT List Page": "inprogressUAT",
        "API Project Cancelled List Page": "cancelled",
        "API Project No Update List Page": "noupdate",
      };

      return mapping[str] || "default"; // Ensure a valid API call
    };

    const handleGenerateExport = async () => {
      try {
        // setValidated(false)
        setIsLoader(true);
        const response = await axios.get(
          // "http://localhost:4000/api/apienrichment/reports",
          `${
            process.env.REACT_APP_API_URL
          }/api/dashboard/edi/${handleTitleForAPI(title)}/lists/exports`,
          {
            responseType: "blob", // Ensure response is treated as a blob
            params: dashboardListFilterQuery,
            crossdomain: true,
          }
        );
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(blob, `${title}_Reports_${formattedDate}.xlsx`);
        // setIsLoading(false)
        setIsLoader(false);

        // setIsFileDownload(false)
      } catch (error) {
        notify(error.response.data, "red");
        console.error("Error downloading Excel file:", error);
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notify(jsonError.errors[0], "red");
        };
        reader.readAsText(error.response.data);
        setIsLoader(false);
      }
    };
    const dashboardAPICall = (type) => {
      if (dashboardFilterQuery.Month) {
        if (dashboardFilterQuery.Year) {
          getAllBacklogCount({ ...dashboardFilterQuery, Channel: type });
          getAllToBeStartedCount({ ...dashboardFilterQuery, Channel: type });
          getAllInProgressCount({ ...dashboardFilterQuery, Channel: type });
          getAllCancelledCount({ ...dashboardFilterQuery, Channel: type });
          getAllBlockedCount({ ...dashboardFilterQuery, Channel: type });
          getAllNoUpdateCount({ ...dashboardFilterQuery, Channel: type });
          getAllNewRequestCount({ ...dashboardFilterQuery, Channel: type });
          getAllUpcomingDeliveriesCount({
            ...dashboardFilterQuery,
            Channel: type,
          });
          getAllDeployedCount({ ...dashboardFilterQuery, Channel: type });
          getBacklogMilestoneWise({ ...dashboardFilterQuery, Channel: type });
          getBacklogProductWiseCount({
            ...dashboardFilterQuery,
            Channel: type,
          });
          getNewProjectsMonthWise({ ...dashboardFilterQuery, Channel: type });
          getDeployedProjectsMonthWise({
            ...dashboardFilterQuery,
            Channel: type,
          });
          // getDeployedProjectsList({ ...dashboardFilterQuery, Channel: type });
          // getUpcomingDeliveriesList({ ...dashboardFilterQuery, Channel: type });
          getAllInUATCount({ ...dashboardFilterQuery, Channel: type });
        } else {
          notify("Year is mandatory for month filter", "red");
        }
      } else if (!dashboardFilterQuery.Month) {
        getAllBacklogCount({ ...dashboardFilterQuery, Channel: type });
        getAllToBeStartedCount({ ...dashboardFilterQuery, Channel: type });
        getAllInProgressCount({ ...dashboardFilterQuery, Channel: type });
        getAllCancelledCount({ ...dashboardFilterQuery, Channel: type });
        getAllBlockedCount({ ...dashboardFilterQuery, Channel: type });
        getAllNoUpdateCount({ ...dashboardFilterQuery, Channel: type });
        getAllNewRequestCount({ ...dashboardFilterQuery, Channel: type });
        getAllUpcomingDeliveriesCount({
          ...dashboardFilterQuery,
          Channel: type,
        });
        getAllDeployedCount({ ...dashboardFilterQuery, Channel: type });
        getBacklogMilestoneWise({ ...dashboardFilterQuery, Channel: type });
        getBacklogProductWiseCount({ ...dashboardFilterQuery, Channel: type });
        getNewProjectsMonthWise({ ...dashboardFilterQuery, Channel: type });
        getDeployedProjectsMonthWise({
          ...dashboardFilterQuery,
          Channel: type,
        });
        // getDeployedProjectsList({ ...dashboardFilterQuery, Channel: type });
        // getUpcomingDeliveriesList({ ...dashboardFilterQuery, Channel: type });
        getAllInUATCount({ ...dashboardFilterQuery, Channel: type });
      }
    };
    const handleEDIProjectChannel = (e) => {
      e.stopPropagation();
      e.preventDefault();
      setIsEDIProjectActive(true);
      setIsAPIProjectActive(false);
      dashboardAPICall("EDI");
      handleFilterChange(
        { value: "EDI", label: "EDI" },
        { action: "select-option", name: "Channel" }
      );
      //set channel as EDI in url for api calls
      const filterQuery = objectToQueryString({...dashboardFilterQuery,Channel:"EDI"});
      const searchParams = new URLSearchParams(location.search);
      searchParams.set('filter',filterQuery);
      const newUrl = `${location.pathname}?${searchParams.toString()}`;
      navigate(newUrl, { replace: true });
    };
    const handleAPIProjectChannel = (e) => {
      e.stopPropagation();
      e.preventDefault();
      setIsEDIProjectActive(false);
      setIsAPIProjectActive(true);
      dashboardAPICall("API");
      handleFilterChange(
        { value: "API", label: "API" },
        { action: "select-option", name: "Channel" }
      );
      const filterQuery = objectToQueryString({...dashboardFilterQuery,Channel:"API"});
      const searchParams = new URLSearchParams(location.search);
      searchParams.set('filter',filterQuery);
      const newUrl = `${location.pathname}?${searchParams.toString()}`;
      navigate(newUrl, { replace: true });
    };

    return (
      <div>
        <Row className="Title & Buttons">
          <Col className="pt-3">
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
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

                  paddingLeft: "10px",
                  fontSize: "27px",
                  fontWeight: "bold",
                }}
              >
                {title}
              </h1>
            </div>
          </Col>
          {filterOff && (
            <Col>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "25px",
                  marginRight: "18px",
                }}
              >
                {/* start */}
                <div className="tab-container ml-2 mr-2">
                  <Row className=" d-flex tabs-header justify-content-center">
                    {/* <Col className="tab-item1 pr-0" id="1" name="1" onClick={(e)=>handleTabSelect(e)} */}
                    <Col
                      className="tab-item1 pr-0"
                      id="1"
                      name="1"
                      style={{ paddingRight: "0px" }}
                    >
                      <Button
                        variant={isEDIProjectActive ? "primary" : "secondary"}
                        className={
                          isEDIProjectActive
                            ? "tabs-header"
                            : "btn-block btn-lg"
                        }
                        style={{
                          marginLeft: "0",
                          borderTopRightRadius: "0px",
                          borderBottomRightRadius: "0px",
                        }}
                        onClick={(e) => {
                          handleEDIProjectChannel(e);
                        }}
                        size="lg"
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
                        EDI PROJECT
                      </Button>
                    </Col>
                    <Col
                      className="tab-item2"
                      id="2"
                      name="2"
                      style={{ marginLeft: "-9px" }}
                    >
                      <Button
                        variant={isAPIProjectActive ? "primary" : "secondary"}
                        id="2"
                        size="lg"
                        onClick={(e) => {
                          handleAPIProjectChannel(e);
                        }}
                        className={
                          isAPIProjectActive ? "tabs-header" : "btn-block"
                        }
                        style={{
                          marginRight: "0",
                          borderTopLeftRadius: "0px",
                          borderBottomLeftRadius: "0px",
                        }}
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
                        API PROJECT
                      </Button>
                    </Col>
                  </Row>
                </div>
                {/* end */}
              </div>
            </Col>
          )}
        </Row>
        <Row>
          <Col>
            <div>
              <div
                className="text-left"
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  maxWidth: "55%",
                }}
              >
                <Card className="mb-1" style={{ borderRadius: "8px" }}>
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
            {filterOff && (
              <>
                <Col>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: "25px",
                      marginRight: "18px",
                    }}
                  >
                    <div style={{ marginRight: "12px" }}>
                      <FilterButton
                        initalFilterState={() => setFilterTriggerOnce(true)}
                        type={type}
                      />
                    </div>
                    <div style={{ marginRight: "12px" }}>
                      <Button
                        variant="danger"
                        size="lg"
                        style={{ fontSize: "16px" }}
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
            )}
            {exportOn && (
              <>
                <Col>
                  <div className="d-flex mt-4 justify-content-end">
                    <Button
                      type="btn"
                      size="xl"
                      variant="danger"
                      onClick={handleGenerateExport}
                    >
                      <span className="px-2">Generate Report</span>
                      {isLoader ? <Spinner animation="border" /> : null}
                    </Button>
                  </div>
                </Col>
              </>
            )}
          </Col>
        </Row>
      </div>
    );
  }
);

export default DashboardProjectTitle;
