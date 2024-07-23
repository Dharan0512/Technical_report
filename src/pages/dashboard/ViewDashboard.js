//ViewDashboardCopy.js

//imports to make it work
import React, { useEffect, useState, useRef } from "react";
import KpiBox from "../../components/Dashboard/kpiBox";
import ColumnChart from "../../components/Dashboard/columnChart";
import DashTable from "../../components/Dashboard/dashTable";
import LineChart from "../../components/Dashboard/lineChart";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import { Card, Container, Row, Col, OverlayTrigger, Tooltip, Button } from "react-bootstrap";
import DashFilter from "../../components/Dashboard/dashFilter";
import FilterButton from "../../components/Dashboard/filterButton";
import DownloadDashboardPNG from "../../components/Dashboard/downloadDashboardPNG";
import download from "downloadjs"
import html2canvas from 'html2canvas';
import {
  IconArrowBackUpDouble,
  IconRotate2,
  IconProgressCheck,
  IconBarrierBlockOff,
  IconBan,
  IconEditCircleOff,
  IconPlaylistAdd,
  IconDeviceDesktopCheck,
  IconBrowserCheck,
  IconBrandJuejin,
  IconTargetArrow,
  IconBrandCodepen,
  IconBrandCodesandbox,
  IconTopologyStarRing3,
  IconTruckDelivery,
} from "@tabler/icons-react";
import SkeletonLoading from "../../components/Common/SkeletonLoading";
import { formatDateString, getCurrentYear } from "../../utils/formatedDates";

const ViewDashboardCopy = () => {
  //declarations
  const {
    handleDashboardQueryClear,
    getAllBacklogCount,
    getAllToBeStartedCount,
    getAllInProgressCount,
    getAllCancelledCount,
    getAllBlockedCount,
    getAllNoUpdateCount,
    getAllNewRequestCount,
    getAllUpcomingDeliveriesCount,
    getAllDeployedCount,
    getBackLogCount,
    getToBeStartedCount,
    getInProgressCount,
    getBlockedCount,
    getCancelledCount,
    getNoUpdateCount,
    getNewRequestsCount,
    getUpcomingDeliveriesCount,
    getDeployedProjectsCount,
    getBacklogProductWiseCount,
    getProjectsByMilestone,
    getBacklogMilestoneWise,
    getNewProjectsMonthWise,
    getDeployedProjectsMonthWise,
    getDeployedProjectsList,
    getUpcomingDeliveriesList,
    getProductsFilter,
    getTeamsFilter,
    getTypeFilter,
    getChannelFilter,
    getSegmentFilter,
    getCategoryFilter,
    backLogCount,
    toBeStartedCount,
    inProgressCount,
    blockedCount,
    cancelledCount,
    noUpdateCount,
    newRequestCount,
    upcomingDeliveryCount,
    deployedProjectsCount,
    byProductChartX,
    byProductChartY,
    byMilestoneChartX,
    byMilestoneChartY,
    newProjectsChartX,
    newProjectsChartY,
    deployedChartX,
    deployedChartY,
    D_PROJECTID,
    D_TYPE,
    D_PRODUCT,
    D_PARTNER,
    D_PLATFORM,
    D_MILESTONE,
    D_STATUS,
    D_GOLIVEDATE,
    U_PROJECTID,
    U_TYPE,
    U_PRODUCT,
    U_PARTNER,
    U_PLATFORM,
    U_MILESTONE,
    U_STATUS,
    U_GOLIVEDATE,
    teamsFilter,
    productsFilter,
    typeFilter,
    channelFilter,
    segmentFilter,
    categoryFilter,
    // list data
    deployedDashboardList,
    upcommingDeliveriesList,
    selectedYear,
    dashAPIURL,
    dashboardFilterQuery,
    KPIBoxLoding,
    KPIBoxBackLogLoading,
    toBeStartedLoader,
    inProgressLoader,
    blockedLoader,
    cancelledLoader,
    noUpdateLoader,
    newRequestLoader,
    upcomingDeliveryLoader,
    deployedProjectsLoader,
    handleDashboardChange,

    upcommingDeliveriesListCount,
    deployedDashboardListCount,
    KPIBoxListLoading,
    deployedDashboardListTotalCount,
    upcommingDeliveriesListTotalCount,
    upCommingListLoading,
    deployedListLoading,
    getAllInUATCount,
    inUATLoader,
    inUATCount,
  } = useDashboardContext();
  
  const captureRef = useRef(null);
  const [pngLoader, setPngLoader] = useState(false)


  const handleDownload = () => {
    const element = captureRef.current;

    setPngLoader(true)
    // Capture the element using html2canvas
    html2canvas(element, {
      scrollX: 0,
      scrollY: 1300,
      useCORS: true, // Set useCORS to true to capture cross-origin content
      scale: 2, // Set scale to adjust the resolution of the captured image
    }).then((canvas) => {
      // Convert canvas data to a Blob object with image/png format and quality 1 (100%)
      canvas.toBlob((blob) => {
        // Download the image using downloadjs
        download(blob, 'ediDashboard.png');
      }, 'image/png', 1);
      setPngLoader(false)
    });
  };

  //selected option for the filter
  const [selectedOption, setSelectedOption] = useState(null);
  // filter state
  const [yearSelectOption, setYearSelectOption] = useState(null);
  const [monthSelectOption, setMonthSelectOption] = useState(null);
  const [teamSelectOption, setTeamSelectOption] = useState(null);
  const [typeSelectOption, setTypeSelectOption] = useState(null);
  const [productSelectOption, setProductSelectOption] = useState(null);
  const [channelSelectOption, setChannelSelectOption] = useState(null);
  const [segmentSelectOption, setSegmentSelectOption] = useState(null);
  const [categorySelectOption, setCategorySelectOption] = useState(null);
  // hovers state
  const [isHovered, setIsHovered] = useState(false);
  const [isDeployHovered, setDeployIsHovered] = useState(false);
  const [isUpcommingHovered, setIsUpcommingHovered] = useState(false);
  const [isBackLogsHovered, setIsBackLogsHovered] = useState(false);


    const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Simple tooltip
    </Tooltip>
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleDeployMouseEnter = () => {
    setDeployIsHovered(true);
  };

  const handleDeployMouseLeave = () => {
    setDeployIsHovered(false);
  };

  const handleUpcommingMouseEnter = () => {
    setIsUpcommingHovered(true);
  };

  const handleUpcommingMouseLeave = () => {
    setIsUpcommingHovered(false);
  }

  const handleBackLogsMouseEnter = () => {
    setIsBackLogsHovered(true);
  }
  const handleBackLogsMouseLeave = () => {
    setIsBackLogsHovered(false);
  }
  //options to dropdown for filters
  
  const yearFilterOptionsFunction = ()=>{
    const currentYear = getCurrentYear();
    const years = [];
    const startYear = "2023"
    for (let year = startYear; year <= currentYear; year++) {
      years.push({ value: year.toString(), label: year.toString() });
    }
    console.log("years",years)
    return years;
  }
  // const yearFilterOptions = [
  //   { value: "2023", label: "2023" },
  //   { value: "2024", label: "2024" },
  // ];
  const yearFilterOptions = yearFilterOptionsFunction();
  const monthFilterOptions = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];
  const [filteredMonthOptions, setFilteredMonthOptions] = useState(monthFilterOptions);

  const teamFilterOptions = teamsFilter;
  const typeFilterOptions = typeFilter;
  const productFilterOptions = productsFilter;
  const channelFilterOptions = channelFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;

  //handle the filter changes
  const handleFilterChange = (value, action) => {
    // setSelectedOption(value);
    handleDashboardChange(value, action);
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "Year":
          console.log("Handle Team Select Option Year:",value,"action",action)
          setYearSelectOption(value);
          break;
        case "Month":
          setMonthSelectOption(value);
          break;
        case "Team":
          console.log("Handle Team Select Option Team:",value,"action",action)
          setTeamSelectOption(value);
          break;
        case "Type":
          setTypeSelectOption(value);
          break;
        case "Product":
          setProductSelectOption(value);
          break;
        case "Channel":
          setChannelSelectOption(value);
          break;
        case "Segment":
          setSegmentSelectOption(value);
          break;
        case "Category":
          setCategorySelectOption(value);
          break;
        default:
          break;
      }
    } else if (action.action === "clear") {
      switch (action.name) {
        case "Year":
          setYearSelectOption(null);
          break;
        case "Month":
          setMonthSelectOption(null);
          break;
        case "Team":
          setTeamSelectOption(null);
          break;
        case "Type":
          setTypeSelectOption(null);
          break;
        case "Product":
          setProductSelectOption(null);
          break;
        case "Channel":
          setChannelSelectOption(null);
          break;
        case "Segment":
          setSegmentSelectOption(null);
          break;
        case "Category":
          setCategorySelectOption(null);
          break;
        default:
          break;
      }
    }

    // Implement logic to handle selected filter option
    // For example, fetch filtered data based on the selected option
  };

  const handleClearFilter = ()=>{
    setYearSelectOption(null);
    setMonthSelectOption(null);
    setTeamSelectOption(null);
    setTypeSelectOption(null);
    setProductSelectOption(null);
    setChannelSelectOption(null);
    setSegmentSelectOption(null);
    setCategorySelectOption(null);
    handleDashboardQueryClear()
    getAllBacklogCount({});
    getAllToBeStartedCount({});
    getAllInProgressCount({});
    getAllCancelledCount({});
    getAllBlockedCount({});
    getAllNoUpdateCount({});
    getAllNewRequestCount({});
    getAllUpcomingDeliveriesCount({});
    getAllDeployedCount({});
    getBacklogMilestoneWise({});
    getBacklogProductWiseCount({});
    getNewProjectsMonthWise({});
    getDeployedProjectsMonthWise({});
    getDeployedProjectsList({});
    getUpcomingDeliveriesList({});
    getAllInUATCount({})
  }

  const handleFilterDisable = ()=>{
    return (KPIBoxBackLogLoading || toBeStartedLoader ||
    inProgressLoader ||
    blockedLoader ||
    cancelledLoader ||
    noUpdateLoader ||
    newRequestLoader ||
    upcomingDeliveryLoader ||
    deployedProjectsLoader)
  }
  
  const getTodayDate = formatDateString(new Date())

  useEffect(() => {
    if (yearSelectOption?.value === "2024") {
      const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
      const filteredOptions = monthFilterOptions.filter(option => parseInt(option.value) <= currentMonth);
      setFilteredMonthOptions(filteredOptions);
    }else if(yearSelectOption?.value > getCurrentYear()){
      setFilteredMonthOptions([])
    } else {
      setFilteredMonthOptions(monthFilterOptions);
    }
  }, [yearSelectOption]);
  //calling the apis
  useEffect(() => {
    getTeamsFilter();
    getProductsFilter();
    getTypeFilter();
    getChannelFilter();
    getSegmentFilter();
    getCategoryFilter();
    window.scrollTo(0, 0);
  }, []);

  //passing param in api?
  useEffect(() => {
    getAllBacklogCount(dashboardFilterQuery);
    getAllToBeStartedCount(dashboardFilterQuery);
    getAllInProgressCount(dashboardFilterQuery);
    getAllCancelledCount(dashboardFilterQuery);
    getAllBlockedCount(dashboardFilterQuery);
    getAllNoUpdateCount(dashboardFilterQuery);
    getAllNewRequestCount(dashboardFilterQuery);
    getAllUpcomingDeliveriesCount(dashboardFilterQuery);
    getAllDeployedCount(dashboardFilterQuery);
    getBacklogMilestoneWise(dashboardFilterQuery);
    getBacklogProductWiseCount(dashboardFilterQuery);
    getNewProjectsMonthWise(dashboardFilterQuery);
    getDeployedProjectsMonthWise(dashboardFilterQuery);
    getDeployedProjectsList(dashboardFilterQuery);
    getUpcomingDeliveriesList(dashboardFilterQuery);
    getAllInUATCount(dashboardFilterQuery)
    // }, [dashboardFilterQuery]);
  }, []);



  //to render
  return (
    <div ref={captureRef}>
      <Row className="Title & Buttons">
        <Col>
          <div
            className="text-left"
            style={{
              paddingTop: "20px",
              //marginBottom: "10px",
              marginLeft: "20px",
              fontSize: "27px",
              fontWeight: "bold",
              marginTop: "5px"
            }}
          >
            EDI Dashboard
          </div>
        </Col>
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
              <FilterButton />
            </div>
            <div style={{ marginRight: "12px" }}>
              <Button variant="danger" size="lg" style={{ fontSize: '16px'}} onClick={()=>handleClearFilter()}
               disabled={
                KPIBoxBackLogLoading || toBeStartedLoader ||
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
            <div >
              <DownloadDashboardPNG handleDownload={handleDownload} loader={pngLoader}/>
            </div>
          </div>
        </Col>
      </Row>

      {/* <Container> */}
        <div>
          <Row className="Filters">
            <Col className="Year">
              <DashFilter
                placeholder={"Year"}
                name={"Year"}
                filterOptions={yearFilterOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={yearSelectOption}
              />
            </Col>
            <Col className="Month">
              <DashFilter
                placeholder={"Month"}
                name={"Month"}
                filterOptions={filteredMonthOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={monthSelectOption}
                isDisabledField={!yearSelectOption || yearSelectOption?.value > getCurrentYear()}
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
                // isDisabled={!teamsFilter}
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
           <Row className="kpiBox new-request-hightlighter">
            <Col xs={1} style={{width: "12%"}}
            className={`kpiBox ${isHovered ? 'highlight-new-request' : 'highlight-before'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllNewRequestCount(dashboardFilterQuery)}
                data={newRequestCount}
                heading="New Requests"
                icon={
                  <IconPlaylistAdd
                    color="#003FB9"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={newRequestLoader}
                minHeight={true}
              />
              {/* </Card> */}
            </Col>
            {/* new request line chart */}
            <Col className={`${isHovered ? 'highlight-new-request' : 'highlight-before'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            >
             <OverlayTrigger
               show={isHovered}
               placement="bottom"
               delay={{ show: 250, hide: 400 }}
               overlay={renderTooltip}
               trigger={['hover', 'focus']}
             >
              <Card>
                <div
                  style={{
                    position: "relative",
                    marginLeft: "15px",
                    marginTop: "5px",
                  }}
                >
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} // Adjust icon size
                    style={{ position: "absolute", top: "3px", left: "-5px" }}
                  />
                  <h3 style={{ marginLeft: "20px", fontSize: "13px" }}>
                    Monthly Progression - New Requests
                  </h3>
                </div>
                <LineChart
                  apiUrl={() => getNewProjectsMonthWise(dashboardFilterQuery)}
                  Xaxis={newProjectsChartX}
                  Yaxis={newProjectsChartY}
                />
              </Card>
              </OverlayTrigger>
            </Col>

             <Col xs={1} style={{width: "12%"}}
             className={`${isDeployHovered ? 'highlight-deploy' : 'highlight-before'}`}
            //  className={`highlight-deploy`}
            onMouseEnter={handleDeployMouseEnter}
            onMouseLeave={handleDeployMouseLeave}
             >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllDeployedCount(dashboardFilterQuery)}
                data={deployedProjectsCount}
                heading="Deployed Projects"
                icon={
                  <IconBrowserCheck
                    color="#348746"
                    size={19}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={deployedProjectsLoader}
                minHeight={true}

              />
              {/* </Card> */}
            </Col>
            {/* deployed projects line chart */}
            <Col  
            className={`${isDeployHovered ? 'highlight-deploy' : 'highlight-before'}`}
            onMouseEnter={handleDeployMouseEnter}
            onMouseLeave={handleDeployMouseLeave}
            >
            <OverlayTrigger
               show={isDeployHovered}
               placement="bottom"
               delay={{ show: 250, hide: 400 }}
               overlay={renderTooltip}
               trigger={['hover', 'focus']}
             >
              <Card>
                <div
                  style={{
                    position: "relative",
                    marginLeft: "15px",
                    marginTop: "5px",
                  }}
                >
                  <IconBrandCodepen
                    color="#348746"
                    size={19} // Adjust icon size
                    style={{ position: "absolute", top: "3px", left: "-5px" }}
                  />
                  <h3 style={{ marginLeft: "20px", fontSize: "13px" }}>
                    Monthly Progression - Deployed Projects
                  </h3>
                </div>
                <LineChart
                  apiUrl={() =>
                    getDeployedProjectsMonthWise(dashboardFilterQuery)
                  }
                  Xaxis={deployedChartX}
                  Yaxis={deployedChartY}
                />
              </Card>
               </OverlayTrigger>
            </Col>
            <OverlayTrigger
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip}
            trigger={['hover', 'focus']}
          >
            <Col xs={1} style={{width: "12%"}} 
            className={`${isUpcommingHovered ? 'highlight-upcomming' : 'highlight-before'}`}
            onMouseEnter={handleUpcommingMouseEnter}
            onMouseLeave={handleUpcommingMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() =>
                  getAllUpcomingDeliveriesCount(dashboardFilterQuery)
                }
                data={upcomingDeliveryCount}
                heading="Upcoming Delivery"
                icon={
                  <IconDeviceDesktopCheck
                    color="#6100FF"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={upcomingDeliveryLoader}
                minHeight={true}
              />
              {/* </Card> */}
            </Col>
             </OverlayTrigger>
          </Row>
    
          <Row className="kpiBox">
            <Col 
             className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllBacklogCount(dashboardFilterQuery)}
                data={backLogCount}
                heading="Backlog Projects"
                icon={
                  <IconArrowBackUpDouble
                    color="#F75431"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={KPIBoxBackLogLoading}
                className={`${isBackLogsHovered ? 'border-boxShadow-blue':""}`}
              />
              {/* </Card> */}
            </Col>
             <OverlayTrigger
               show={isBackLogsHovered}
               placement="bottom"
               delay={{ show: 250, hide: 400 }}
               overlay={renderTooltip}
               trigger={['hover', 'focus']}
             >
            <Col
               className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllToBeStartedCount(dashboardFilterQuery)}
                data={toBeStartedCount}
                heading="To Be Started"
                icon={
                  <IconRotate2
                    color="#0079BF"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={toBeStartedLoader}
              />
              {/* </Card> */}
            </Col>
             </OverlayTrigger>
            <Col
               className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllInProgressCount(dashboardFilterQuery)}
                data={inProgressCount}
                heading="In Progress"
                icon={
                  <IconProgressCheck
                    color="#44B400"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={inProgressLoader}
              />
              {/* </Card> */}
            </Col>
            <Col
               className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllBlockedCount(dashboardFilterQuery)}
                data={blockedCount}
                heading="Blocked"
                icon={
                  <IconBarrierBlockOff
                    color="#9E5500"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={blockedLoader}
                trigger={['hover', 'focus']}
              />
              {/* </Card> */}
            </Col>
              {/* </Card> */}
                <Col>
                  {/* <Card> */}
                  <KpiBox
                    apiUrl={() => getAllInUATCount(dashboardFilterQuery)}
                    data={inUATCount}
                    heading="In UAT"
                    icon={
                      <IconPlaylistAdd
                        color="#003FB9"
                        size={20}
                        style={{ marginTop: "-3px", marginRight: "3px" }}
                      />
                    }
                    loader={inUATLoader}
                  />
                  {/* </Card> */}
                </Col>
            <Col
            >
              {/* <Card> */}
              <KpiBox
                apiUrl={() => getAllNoUpdateCount(dashboardFilterQuery)}
                data={noUpdateCount}
                heading="No Update"
                icon={
                  <IconEditCircleOff
                  color="#C53B00"
                  size={16}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
                }
                loader={noUpdateLoader}
              />
              {/* </Card> */}
            </Col>
              <Col>
                    {/* <Card> */}
                <KpiBox
                      apiUrl={() => getAllCancelledCount(dashboardFilterQuery)}
                      data={cancelledCount}
                      heading="Cancelled"
                      icon={
                        <IconBan
                          color="#E20101"
                          size={17}
                          style={{ marginTop: "-3px", marginRight: "3px" }}
                        />
                      }
                      loader={cancelledLoader}
                    />
                  </Col>
          </Row>
        </div>
        <div className="ColumnChart highlight-before">
          <Row>
            <Col>
              <Card>
                <div
                  style={{
                    position: "relative",
                    marginLeft: "15px",
                    marginTop: "5px",
                  }}
                >
                  <IconBrandCodesandbox
                    color="#B8A922"
                    size={19} // Adjust icon size
                    style={{ position: "absolute", top: "3px", left: "-5px" }}
                  />
                  <h3 style={{ marginLeft: "15px", fontSize: "12px" }}>
                    Backlog Projects by products
                  </h3>
                </div>

                <ColumnChart
                  apiUrl={() =>
                    getBacklogProductWiseCount(dashboardFilterQuery)
                  }
                  Xaxis={byProductChartX}
                  Yaxis={byProductChartY}
                  fileName={`BacklogProjectsbyProducts_${getTodayDate}`}
                  // adjust as needed
                />
              </Card>
            </Col>
            <Col>
              <Card>
                <div
                  style={{
                    position: "relative",
                    marginLeft: "15px",
                    marginTop: "5px",
                  }}
                >
                  <IconTargetArrow
                    color="#9B0834"
                    size={19} // Adjust icon size
                    style={{ position: "absolute", top: "3px", left: "-5px" }}
                  />
                  <h3 style={{ marginLeft: "15px", fontSize: "12px" }}>
                    Backlog Projects by milestones
                  </h3>
                </div>
                <ColumnChart
                  apiUrl={() => getBacklogMilestoneWise(dashboardFilterQuery)}
                  Xaxis={byMilestoneChartX}
                  Yaxis={byMilestoneChartY}
                  fileName={`BacklogProjectsbyMilestones_${getTodayDate}`}
                />
              </Card>
            </Col>
          </Row>
        </div>
        <div className="Table">
          <Row className="justify-content-center">
              <Card>
                <DashTable
                  apiUrl={(query,rangeValue) => getDeployedProjectsList(dashboardFilterQuery,rangeValue)}
                  dataList={deployedDashboardList}
                  queryList={dashboardFilterQuery}
                  dataListCount={deployedDashboardListCount}
                  dataTotalListCount={deployedDashboardListTotalCount}
                  loader={deployedListLoading}
                  project_id={D_PROJECTID}
                  type={D_TYPE}
                  product={D_PRODUCT}
                  partner={D_PARTNER}
                  platform={D_PLATFORM}
                  milestone={D_MILESTONE}
                  status={D_STATUS}
                  goliveDate={D_GOLIVEDATE}
                  heading="Deployed Projects in the last period"
                  icon={
                    <IconTopologyStarRing3
                      color="#038710"
                      size={19}
                      style={{ marginTop: "-3px", marginRight: "3px" }}
                    />
                  }
                  fileName={`DeployedProjects_${getTodayDate}`}
                />
              </Card>
          </Row>
        </div>
           <div className="Table">
          <Row className="justify-content-center">
              <Card>
                <DashTable
                  apiUrl={(query,rangeValue) => getUpcomingDeliveriesList(dashboardFilterQuery,rangeValue)}
                  queryList={dashboardFilterQuery}
                  dataList={upcommingDeliveriesList}
                  dataListCount={upcommingDeliveriesListCount}
                  dataTotalListCount={upcommingDeliveriesListTotalCount}
                  loader={upCommingListLoading}
                  project_id={U_PROJECTID}
                  type={U_TYPE}
                  product={U_PRODUCT}
                  partner={U_PARTNER}
                  platform={U_PLATFORM}
                  milestone={U_MILESTONE}
                  status={U_STATUS}
                  goliveDate={U_GOLIVEDATE}
                  heading="Upcoming Deliveries in the next period"
                  icon={
                    <IconTruckDelivery
                      color="#A8008D"
                      size={19}
                      style={{ marginTop: "-3px", marginRight: "3px" }}
                    />
                  }
                  fileName={`UpcomingDeliveries_${getTodayDate}`}
                />
              </Card>
          </Row>
        </div>
      {/* </Container> */}
    </div>
  );
};

export default ViewDashboardCopy;
