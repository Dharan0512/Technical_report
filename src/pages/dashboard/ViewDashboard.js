//ViewDashboardCopy.js

//imports to make it work
import React, { useEffect, useState, useRef } from "react";
import KpiBox from "../../components/Dashboard/kpiBox";
import ColumnChart from "../../components/Dashboard/columnChart";
import DashTable from "../../components/Dashboard/dashTable";
import LineChart from "../../components/Dashboard/lineChart";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import {
  Card,
  Container,
  Row,
  Col,
  OverlayTrigger,
  Tooltip,
  Button,
} from "react-bootstrap";
import DashFilter from "../../components/Dashboard/dashFilter";
import FilterButton from "../../components/Dashboard/filterButton";
import DownloadDashboardPNG from "../../components/Dashboard/downloadDashboardPNG";
import download from "downloadjs";
import html2canvas from "html2canvas";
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
  IconInfoCircleFilled,
} from "@tabler/icons-react";
import SkeletonLoading from "../../components/Common/SkeletonLoading";
import {
  formatDateString,
  getCurrentDate,
  getCurrentMonth,
  getCurrentYear,
  getSelectedMonthLastDate,
} from "../../utils/formatedDates";
import styled from "styled-components";
import DashboardTitle from "../../components/Dashboard/DashboardTitle";
import { Link } from "react-router-dom";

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

    deployedChartLoading,
    newProjectsChartLoading,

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
  const [pngLoader, setPngLoader] = useState(false);

  const handleDownload = () => {
    const element = captureRef.current;

    setPngLoader(true);
    // Capture the element using html2canvas
    html2canvas(element, {
      scrollX: 0,
      scrollY: 1300,
      useCORS: true, // Set useCORS to true to capture cross-origin content
      scale: 2, // Set scale to adjust the resolution of the captured image
    }).then((canvas) => {
      // Convert canvas data to a Blob object with image/png format and quality 1 (100%)
      canvas.toBlob(
        (blob) => {
          // Download the image using downloadjs
          download(blob, "ediDashboard.png");
        },
        "image/png",
        1
      );
      setPngLoader(false);
    });
  };

  //selected option for the filter
  const [selectedOption, setSelectedOption] = useState(null);
  // filter state
  // const [periodText,setPeriodText] = useState(`Period from 01 January ${getCurrentYear()} until ${formatDateString(new Date(),true)}`)
  const [periodText, setPeriodText] = useState(
    `Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
      new Date(),
      true
    )}`
  );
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
  const [isUATLogsHovered, setIsUATLogsHovered] = useState(false);
  const [isNoUpdateHovered, setNoUpdateHovered] = useState(false);
  const [isCancelledHovered, setCancelledHovered] = useState(false);

  const renderTooltip = ({ props, text }) => (
    <Tooltip id="button-tooltip" {...props}>
      {/* Projects with status "To be Started" + "In-Progess" + "Blocked" in the selected period   */}
      {text}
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
  };

  const handleBackLogsMouseEnter = () => {
    setIsBackLogsHovered(true);
  };
  const handleBackLogsMouseLeave = () => {
    setIsBackLogsHovered(false);
  };
  //options to dropdown for filters

  const yearFilterOptionsFunction = () => {
    const currentYear = getCurrentYear();
    const years = [];
    const startYear = "2023";
    for (let year = startYear; year <= currentYear; year++) {
      years.push({ value: year.toString(), label: year.toString() });
    }
    return years;
  };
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
  const [filteredMonthOptions, setFilteredMonthOptions] =
    useState(monthFilterOptions);
  const [yearSelectOption, setYearSelectOption] = useState(
    yearFilterOptions[yearFilterOptions.length - 1]
  );
  const [monthSelectOption, setMonthSelectOption] = useState(null);
  const [filterTriggeredOnce, setFilterTriggerOnce] = useState(false);

  const teamFilterOptions = teamsFilter;
  const typeFilterOptions = typeFilter;
  const productFilterOptions = productsFilter;
  const channelFilterOptions = channelFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;

  //handle the filter changes
  const handleFilterChange = (value, action) => {
    // setSelectedOption(value);
    console.log("handleFilterChange", value, action);
    handleDashboardChange(value, action);
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "Year":
          console.log(
            "Handle Team Select Option Year:",
            value,
            "action",
            action,
            "checkMonth",
            monthSelectOption,
            "checkIf",
            value.label === getCurrentYear()
          );
          setYearSelectOption(value);
          if(monthSelectOption){
            setPeriodText(
              `Period from 01 ${monthSelectOption?.label} ${
                value.label
              } until ${getSelectedMonthLastDate(
                parseInt(yearSelectOption.label),
                parseInt(value.value)
              )} ${monthSelectOption?.label || getCurrentMonth()} ${
                value.value
              }`
            );
          } else {
            if (parseInt(value.label) === getCurrentYear()&& monthSelectOption === null) {
              // setPeriodText(`Period from 01 January ${value.label} until 31 December ${value.value}`)
                setPeriodText(
                  // `Period from 01 January ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
                  `Period from 01 January ${getCurrentYear()} until ${formatDateString(
                    new Date(),
                    true
                  )}`
                );
            } else {
              setPeriodText(
                `Period from 01 January ${value.label} until 31 December ${value.value}`
              );
            }
          }
          break;
        case "Month":
          setMonthSelectOption(value);
          console.log(
            "Year Match",
            yearSelectOption.value,
            getCurrentYear(),
            "Month match",
            getCurrentMonth(),
            value.label,
            parseInt(yearSelectOption?.value) === getCurrentYear() &&
              getCurrentMonth() === value.label
          );
          if (
            parseInt(yearSelectOption?.value) === getCurrentYear() &&
            getCurrentMonth() === value?.label
          ) {
            setPeriodText(
              `Period from 01 ${value.label} ${
                yearSelectOption.label
              } until ${new Date().getDate()} ${
                value.label || getCurrentMonth()
              } ${yearSelectOption.label}`
            );
          } else {
            setPeriodText(
              `Period from 01 ${value.label} ${
                yearSelectOption.label
              } until ${getSelectedMonthLastDate(
                parseInt(yearSelectOption.label),
                parseInt(value.value)
              )} ${value?.label} ${yearSelectOption?.label}`
            );
          }
          break;
        case "Team":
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
          if (parseInt(yearSelectOption.label) === getCurrentYear()) {
            setPeriodText(
              `Period from 01 January ${getCurrentYear()} until ${formatDateString(
                new Date(),
                true
              )}`
            );
          } else {
            setPeriodText(
              `Period from 01 January ${yearSelectOption.label} until 31 December ${yearSelectOption.label}`
            );
          }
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

  const handleClearFilter = () => {
    setPeriodText(`Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
      new Date(),
      true
    )}`);

    setYearSelectOption(null);
    setMonthSelectOption(null);
    setTeamSelectOption(null);
    setTypeSelectOption(null);
    setProductSelectOption(null);
    setChannelSelectOption(null);
    setSegmentSelectOption(null);
    setCategorySelectOption(null);
    handleDashboardQueryClear();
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
    getAllInUATCount({});
    setYearSelectOption(yearFilterOptions[yearFilterOptions.length-1]);
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    console.log("getCurrentYear", getCurrentYear(), typeof getCurrentYear());
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
  };

  const handleFilterDisable = () => {
    return (
      KPIBoxBackLogLoading ||
      toBeStartedLoader ||
      inProgressLoader ||
      blockedLoader ||
      cancelledLoader ||
      noUpdateLoader ||
      newRequestLoader ||
      upcomingDeliveryLoader ||
      deployedProjectsLoader
    );
  };

  const getTodayDate = formatDateString(new Date());

  //dashbaord list page
  const handleBackLogProjectList = () => {
  // Replace 'your-list-page-url' with the actual URL you want to open
  const listPageUrl = "https://example.com/backlog-projects";
  
  // Open the list page in a new tab
  window.open(listPageUrl, "_blank");
};

function objectToQueryString(obj) {
    // Create an array to hold key-value pairs
    const queryString = Object.keys(obj)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
        .join('&');
    
    return btoa(queryString);
}


  useEffect(() => {
    // yearSelection value is default getting the current year.
    if (parseInt(yearSelectOption?.value) === getCurrentYear()) {
      const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
      const filteredOptions = monthFilterOptions.filter(
        (option) => parseInt(option.value) <= currentMonth
      );
      console.log("filteredOptions", filteredOptions);
      setFilteredMonthOptions(filteredOptions);
    } else if (yearSelectOption?.value > getCurrentYear()) {
      setFilteredMonthOptions([]);
    } else {
      setFilteredMonthOptions(monthFilterOptions);
    }
  }, [yearSelectOption]);
  //calling the apis
  useEffect(() => {
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    console.log("getCurrentYear", getCurrentYear(), typeof getCurrentYear());
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
    handleFilterChange(
      { value: getCurrentYear(), label: getCurrentYear() },
      { action: "select-option", name: "Year" }
    );
    handleFilterChange(filteredOptions[filteredOptions.length - 1], {
      action: "select-option",
      name: "Month",
    });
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
    getAllInUATCount(dashboardFilterQuery);
    // }, [dashboardFilterQuery]);
  }, []);

  return (
    <div ref={captureRef}>
      {/* <Row className="Title & Buttons">
        <Col>
          <div
            className="text-left"
            style={{
              paddingTop: "20px",
              //marginBottom: "10px",
              fontSize: "27px",
              fontWeight: "bold",
              marginTop: "5px",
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
              <FilterButton
                initalFilterState={() => setFilterTriggerOnce(true)}
              />
            </div>
            <div style={{ marginRight: "12px" }}>
              <Button
                variant="danger"
                size="lg"
                style={{ fontSize: "16px" }}
                onClick={() => handleClearFilter()}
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
      </Row> */}
      <DashboardTitle
      title={"EDI Dashboard"}
      setFilterTriggerOnce={setFilterTriggerOnce}
      handleClearFilter={handleClearFilter}
      handleDownload={handleDownload}
      periodText={periodText}
      KPIBoxBackLogLoading={KPIBoxBackLogLoading}
      toBeStartedLoader={toBeStartedLoader}
      inProgressLoader={inProgressLoader}
      blockedLoader={blockedLoader}
      cancelledLoader={cancelledLoader}
      noUpdateLoader={noUpdateLoader}
      newRequestLoader={newRequestLoader}
      upcomingDeliveryLoader={upcomingDeliveryLoader}
      deployedProjectsLoader={deployedChartLoading}
      pngLoader={pngLoader}
      />
      {/* <div>
        <div
          className="text-left"
          style={{ fontSize: "12px", fontWeight: "bold", maxWidth: "29%" }}
        >
          <Card className="mb-1" style={{ borderRadius: "8px" }}>
            <Card.Body>
              <Card.Text>
                <div className="d-flex align-items-center">
                  <span className="info-icon">
                    <IconInfoCircleFilled color="#ff6666" size={34}/>
                  </span>
                  &nbsp;
                  <span>{periodText}</span>
                </div>
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
      </div> */}
  
      {/* Filter Container */}
      <div>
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
        <GridLayout>
          <div
            className={`${
              isHovered ? "" : "highlight-before"
            } small highlight-new-request`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to={{
                pathname: `/v2/dashboard/newrequest/projects/show/`,
                // search: `?filter=${objectToQueryString(dashboardFilterQuery)}`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
          </div>
          <div
            className={`box large ${
              isHovered ? "" : "highlight-before"
            } highlight-new-request`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* { newProjectsChartLoading ? (
              <div>
              <SkeletonLoading count={1} height={209} width={"100%"} baseColor={"white"} />
              </div>
              ):( */}
            <OverlayTrigger
              show={isHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `Projects with Estimated Start date in the selected period.`,
              })}
              trigger={["hover", "focus"]}
            >
            <Link
              to={{
                pathname: `/v2/dashboard/newrequest/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
              <Card className="px-1">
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
                  <LineChart
                    apiUrl={() => getNewProjectsMonthWise(dashboardFilterQuery)}
                    Xaxis={newProjectsChartX}
                    Yaxis={newProjectsChartY}
                    loader={newProjectsChartLoading}
                  />
                </div>
              </Card>
              </Link>
            </OverlayTrigger>
            {/* )} */}
          </div>
          <div
            className={`${
              isDeployHovered ? "" : "highlight-before"
            }  small highlight-deploy`}
            onMouseEnter={handleDeployMouseEnter}
            onMouseLeave={handleDeployMouseLeave}
          >
            <Link
              to={{
                pathname: `/v2/dashboard/deployedprojects/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
          </div>

          {/* {deployedChartLoading ? (
              <div className={`${isDeployHovered ? '' : 'highlight-before'} box large`}>
                  <SkeletonLoading count={1} height={209} width={"100%"} baseColor={"white"} />
              </div>
              ):( */}
          <div
            className={`${
              isDeployHovered ? "" : "highlight-before"
            } box large highlight-deploy`}
            onMouseEnter={handleDeployMouseEnter}
            onMouseLeave={handleDeployMouseLeave}
          >
            <OverlayTrigger
              show={isDeployHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `Projects with "Go Live" in the selected period.`,
              })}
              trigger={["hover", "focus"]}
            >
            <Link
              to={{
                pathname: `/v2/dashboard/deployedprojects/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
              <Card className="px-1">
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
                  loader={deployedChartLoading}
                />
              </Card>
              </Link>
            </OverlayTrigger>
          </div>
          {/* )} */}
          <OverlayTrigger
            show={isUpcommingHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `Projects with Estimated end date in the next period`,
            })}
            trigger={["hover", "focus"]}
          >
            <div
              className={`${
                isUpcommingHovered ? "" : "highlight-before"
              }  small highlight-upcomming`}
              onMouseEnter={handleUpcommingMouseEnter}
              onMouseLeave={handleUpcommingMouseLeave}
            >
            <Link
              to={{
                pathname: `/v2/dashboard/upcomingdeliveries/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
              </Link>
            </div>
          </OverlayTrigger>
          <div
            className={`${
              isBackLogsHovered ? "" : "hightlight-before"
            }  small highlight-backlogs`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            // onClick={handleBackLogProjectList} 
          >
            <Link
              to={{
                pathname: `/v2/dashboard/backlog/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
              className={`${isBackLogsHovered ? "border-boxShadow-blue" : ""}`}
            />
          </Link>
          </div>
          <OverlayTrigger
            show={isBackLogsHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            //  overlay={renderTooltip({text=`Projects with status "To be Started" + "In-Progess" + "Blocked" in the selected period`})}
            overlay={renderTooltip({
              text: `Projects with status "To be Started"  "In-Progress" + "Blocked" in the selected period`,
            })}
            trigger={["hover", "focus"]}
          >
            <div
              className={`${
                isBackLogsHovered ? "" : "hightlight-before"
              }  small highlight-backlogs`}
              onMouseEnter={handleBackLogsMouseEnter}
              onMouseLeave={handleBackLogsMouseLeave}
            >
          <Link
              to={{
                pathname: `/v2/dashboard/tobestarted/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
            </div>
          </OverlayTrigger>
          <div
            className={`${
              isBackLogsHovered ? "highlight-backlogs" : "hightlight-before"
            }  small highlight-backlogs`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
          >
          <Link
              to={{
                pathname: `/v2/dashboard/inprogress/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
          </div>
          <div
            className={`${
              isBackLogsHovered ? "" : "hightlight-before"
            }  small highlight-backlogs`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
          >
          <Link
              to={{
                pathname: `/v2/dashboard/blocked/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
              trigger={["hover", "focus"]}
            />
            </Link>
          </div>
          <OverlayTrigger
            show={isUATLogsHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `Projects in milestone "UAT - To Be Started" + "UAT - In Progress" in the selected period.`,
            })}
            trigger={["hover", "focus"]}
          >
            <div
              className={`small ${
                isUATLogsHovered ? "" : "hightlight-before"
              } highlight-uat`}
              onMouseEnter={() => setIsUATLogsHovered(true)}
              onMouseLeave={() => setIsUATLogsHovered(false)}
            >
          <Link
              to={{
                pathname: `/v2/dashboard/inuat/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
            </div>
          </OverlayTrigger>
       
          <OverlayTrigger
            show={isCancelledHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `Projects in status “Cancelled“ with Cancellation Date in the selected period`,
            })}
            trigger={["hover", "focus"]}
          >
            <div
              className={`small ${
                isCancelledHovered ? "highlight-backlogs" : "hightlight-before"
              } highlight-cancelled`}
              onMouseEnter={() => setCancelledHovered(true)}
              onMouseLeave={() => setCancelledHovered(false)}
            >
          <Link
              to={{
                pathname: `/v2/dashboard/cancelled/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
              </Link>
            </div>
            
          </OverlayTrigger>   
          <OverlayTrigger
            show={isNoUpdateHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `Project with no update for more than 30 days at the end of the selected period`,
            })}
            trigger={["hover", "focus"]}
          >
            <div
              className={`small ${
                isNoUpdateHovered ? "highlight-backlogs" : "hightlight-before"
              } highlight-noUpdate`}
              onMouseEnter={() => setNoUpdateHovered(true)}
              onMouseLeave={() => setNoUpdateHovered(false)}
            >
          <Link
              to={{
                pathname: `/v2/dashboard/noupdate/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString(dashboardFilterQuery))}`,
              }}
              target="_blank"
            >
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
            </Link>
            </div>
          </OverlayTrigger>
        </GridLayout>
        {/* <Row className="kpiBox new-request-hightlighter mt-2">
            <Col xs={1} style={{width: "12%"}}
            className={`kpiBox ${isHovered ? 'highlight-new-request' : 'highlight-before'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            >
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
            </Col>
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
            onMouseEnter={handleDeployMouseEnter}
            onMouseLeave={handleDeployMouseLeave}
             >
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
            </Col>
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
            </Col>
             </OverlayTrigger>
          </Row>
          <Row className="kpiBox">
            <Col 
             className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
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
            </Col>
             </OverlayTrigger>
            <Col
               className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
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
            </Col>
            <Col
               className={`${isBackLogsHovered? 'highlight-backlogs' : ''}`}
            onMouseEnter={handleBackLogsMouseEnter}
            onMouseLeave={handleBackLogsMouseLeave}
            >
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
            </Col>
                <Col>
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
                </Col>
            <Col
            >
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
            </Col>
              <Col>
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
          </Row> */}
      </div>
      <div className="ColumnChart highlight-before mt-2">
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
                apiUrl={() => getBacklogProductWiseCount(dashboardFilterQuery)}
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
      {/* <div className="Table">
        <Row className="justify-content-center">
          <Card>
            <DashTable
              apiUrl={(query, rangeValue) =>
                getDeployedProjectsList(dashboardFilterQuery, rangeValue)
              }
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
              apiUrl={(query, rangeValue) =>
                getUpcomingDeliveriesList(dashboardFilterQuery, rangeValue)
              }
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
      </div> */}
      {/* </Container> */}
    </div>
  );
};

const GridLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;

  .box {
    // background-color: white;
    // border-radius: 8px;
    // box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    // display: flex;
    // flex-direction: column;
    // justify-content: space-between;
    // border: 2px solid transparent;

    // &.highlight-new-request {
    //   border: 2px solid #ffcc00;
    //   background-color: #f9f9f9;
    // }

    // &.highlight-deploy {
    //     border: 2px solid blue;
    //   background-color: #f9f9f9;
    // }

    &.small {
      grid-column: span 1;
    }

    &.large {
      grid-column: span 2;
    }

    .title {
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .content {
      display: flex;
      flex-direction: column;
      align-items: center;

      .number {
        font-size: 36px;
        font-weight: bold;
      }

      .change {
        font-size: 14px;

        &.positive {
          color: #4caf50; /* Positive change color */
        }

        &.negative {
          color: #f44336; /* Negative change color */
        }

        &.neutral {
          color: #ff9800; /* Neutral change color */
        }
      }
    }
  }
`;

export default ViewDashboardCopy;
