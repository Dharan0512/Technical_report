//ViewDashboardCopy.js

//imports to make it work
import React, { useEffect, useState, useRef } from "react";
import KpiBox from "../../components/Dashboard/kpiBox";
import ColumnChart from "../../components/Dashboard/columnChart";
import LineChart from "../../components/Dashboard/lineChart";
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import {
  Card,
  Row,
  Col,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import DashFilter from "../../components/Dashboard/dashFilter";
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
import {
  formatDateString,
  getCurrentMonth,
  getCurrentYear,
  getSelectedMonthLastDate,
} from "../../utils/formatedDates";
import styled from "styled-components";
import DashboardTitle from "../../components/Dashboard/DashboardTitle";
import { Link, useLocation } from "react-router-dom";
import OopsPage from "../../utils/OopsPage";
import useApiDashboardFilter from "../../CustomHooks/FilterHooks/useAPIDashboardFilter";
import DashboardProjectTitle from "../../components/Dashboard/DashboardProjectTitle";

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
    // getBackLogCount,
    // getToBeStartedCount,
    // getInProgressCount,
    // getBlockedCount,
    // getCancelledCount,
    // getNoUpdateCount,
    // getNewRequestsCount,
    // getUpcomingDeliveriesCount,
    // getDeployedProjectsCount,
    getBacklogProductWiseCount,
    getProjectsByMilestone,
    getBacklogMilestoneWise,
    getNewProjectsMonthWise,
    getDeployedProjectsMonthWise,
    getDeployedProjectsList,
    getUpcomingDeliveriesList,
    getProductsFilter,
    // getTeamsFilter,
    // getTypeFilter,
    // getChannelFilter,
    // getSegmentFilter,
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
    // list data
    // deployedDashboardList,
    // upcommingDeliveriesList,
    // selectedYear,
    // dashAPIURL,
    dashboardFilterQuery,
    // KPIBoxLoding,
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

    // upcommingDeliveriesListCount,
    // deployedDashboardListCount,
    // KPIBoxListLoading,
    // deployedDashboardListTotalCount,
    // upcommingDeliveriesListTotalCount,
    // upCommingListLoading,
    // deployedListLoading,
    getAllInUATCount,
    inUATLoader,
    inUATCount,
    triggerPageNotFound
  } = useDashboardContext();

  const location = useLocation();
  const {teamsFilter, productsFilterEDI, typeFilter, channelFilter, segmentFilter, categoryFilter} = useApiDashboardFilter("EDI");

  const captureRef = useRef(null);
  const isMonthRef = useRef(null);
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
      // canvas.toBlob(
      //   (blob) => {
      //     // Download the image using downloadjs
      //     download(blob, "ediDashboard.png");
      //   },
      //   "image/png",
      //   1
      // );

      //  ------------
  const padding = 20; // Adjust this value for the desired padding

  // Create a new canvas with additional space for the padding
  const paddedCanvas = document.createElement('canvas');
  paddedCanvas.width = canvas.width + padding * 2;
  paddedCanvas.height = canvas.height + padding * 2;

  const ctx = paddedCanvas.getContext('2d');

  // Optional: Fill the background with a color (e.g., white)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, paddedCanvas.width, paddedCanvas.height);

  // Draw the original canvas content onto the padded canvas
  ctx.drawImage(canvas, padding, padding);

  // Convert the padded canvas data to a Blob object with image/png format and quality 1 (100%)
  paddedCanvas.toBlob(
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
  // filter state
  // const [periodText,setPeriodText] = useState(`Period from 01 January ${getCurrentYear()} until ${formatDateString(new Date(),true)}`)
  const newDate = new Date()
  const [periodText, setPeriodText] = useState(
    `Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
      newDate,
      true
    )}`
  );
  
const getPeriodText = (filterString) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // JS months are 0-based

  let year = currentYear;
  let month = currentMonth; // Default to current month if filter is missing

  if (filterString) {
    const filters = new URLSearchParams(filterString);
    year = filters.get("Year") || null;
    month = filters.get("Month") || null; // Null means full year range
  }

  if (month) {
    // If Month exists, return specific month range
    const date = new Date(year, month - 1);
    const newDate = new Date()
    const monthName = date.toLocaleString("en-US", { month: "long" });
    return `Period from 01 ${monthName} ${year} until ${newDate.getDate()} ${monthName} ${year}`;
  } else {
    // If only Year exists, return full year range
    return `Period from 01 January ${year} until 31 December ${year}`;
  }
};

  const searchParams = new URLSearchParams(location.search);

  const filterString = searchParams.get("filter");
  const periodTexts = getPeriodText(filterString);

  function getQueryValue(queryString,key){
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }

  // const [periodText,setPeriodText] = useState("")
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
  const mouseLeaveTimeout = useRef(null);

   const [params, setParams] = useState(()=>{
      const parsedURL = decodeURIComponent(new URLSearchParams(window.location.search).get("filter")) || null;
    
    const params = parsedURL ? Object.fromEntries(new URLSearchParams(parsedURL).entries()) : null;

    return params.hasOwnProperty(null) ? null : params;
  });
  const checkParams = decodeURIComponent(new URLSearchParams(window.location.search).get("filter"))?.split("&")

  const renderTooltip = ({ props, text }) => (
    <Tooltip id="button-tooltip" {...props}>
      {/* Projects with status "To be Started" + "In-Progess" + "Blocked" in the selected period   */}
      {text}
    </Tooltip>
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = (event) => {
    event.stopPropagation();
    clearTimeout(mouseLeaveTimeout.current);
    mouseLeaveTimeout.current = setTimeout(() => {
        // setIsMouseLeft(true); // Trigger mouse leave event after verification
        setIsHovered(false);
    },100)  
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
    function getQueryValue(queryString,key){
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }
  const query = new URLSearchParams(location.search);
  const filterQueryString = query.get('filter');

  // const checkParams = filterQueryString?.split('&');

  function getMatchedTypes(transformedArray, labelToMatch, filterArray) {
    if (!filterArray || filterArray.length === 0) {
        return []; // Return an empty array if filterArray is not yet available
    }
    // Find the object in transformedArray with the specified label
    const matchingObject = transformedArray.find(item => item.label === labelToMatch);

    // If the label is found, process its value
    if (matchingObject && filterArray.length > 0) {
        // Decode the value (in case it's URL-encoded) and split by commas
        let valueCodes = decodeURIComponent(matchingObject.value).split(',');

         valueCodes = valueCodes.map(code => (isNaN(code) ? code : parseInt(code, 10)));
        // Filter the filterArray to find matching codes
        const matchedValues = filterArray.filter(filterItem =>
            valueCodes.includes(isNaN(filterItem.value) ? filterItem.value : parseInt(filterItem.value, 10))
        );
        
        return matchedValues;
      }

    // If the label is not found, return an empty array
    return [];
}
function convertArrayToObject(array) {
    return array.reduce((acc, item) => {
        // Decode the value in case it's URL-encoded
        const decodedValue = decodeURIComponent(item.value);
        acc[item.label] = decodedValue; // Add label as key and value as the object property
        return acc;
    }, {});
}

  function transformArray(arr) {
    return arr.map(item => {
        // Split the string into label and value parts
        const [label, value] = item.split('=');
        // Return the object in the desired format
        return { value: value, label: label };
    });
  }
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
  const productFilterOptions = productsFilterEDI;
  const channelFilterOptions = channelFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;
  const queryChannelValue = getQueryValue(filterString, "Channel") || "EDI";
  //handle the filter changes
  const handleFilterChange = (value, action) => {
    // setSelectedOption(value);
    handleDashboardChange({value:queryChannelValue,label:queryChannelValue},{action:"select-option",name:"Channel"});
    handleDashboardChange(value, action);
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "Year":
          setYearSelectOption(value);
          if(monthSelectOption){
            const intLabel = yearSelectOption?.label || yearSelectOption[0]?.label;
            setPeriodText(
              `Period from 01 ${monthSelectOption?.label} ${
                value.label
              } until ${getSelectedMonthLastDate(
                parseInt(intLabel),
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
          if (
            parseInt(yearSelectOption?.value) === getCurrentYear() &&
            getCurrentMonth() === value?.label
          ) {
            setPeriodText(
              `Period from 01 ${value.label} ${
                yearSelectOption.label
              } until ${newDate.getDate() < 10 ? '0'+newDate.getDate(): newDate.getDate()} ${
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
        case "ChannelType":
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
          if (parseInt(yearSelectOption?.label) === getCurrentYear() || parseInt(yearSelectOption[0]?.label) === getCurrentYear()) {
            setPeriodText(
              `Period from 01 January ${getCurrentYear()} until ${formatDateString(
                new Date(),
                true
              )}`
            );
          } else {
            setPeriodText(
              `Period from 01 January ${yearSelectOption?.label || yearSelectOption[0].label} until 31 December ${yearSelectOption.label || yearSelectOption[0].label}`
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
        case "ChannelType":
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

 const handleURLSearchParams = async () => {
    // const parsedURL = JSON.parse(new URLSearchParams(window.location.search).get("Module")) || null;
    const parsedURL = decodeURIComponent(new URLSearchParams(window.location.search).get("filter")) || null;
    const params = parsedURL ? Object.fromEntries(new URLSearchParams(parsedURL).entries()) : null;
    if(params?.Year){
      setYearSelectOption({value: params?.Year, label: params?.Year})
    }
  if(params?.Month){
    const findMonthOption = monthFilterOptions.find((option) => option.value === params?.Month);
    setMonthSelectOption(findMonthOption)
  }
  if(params?.Team){
    const TeamSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Team",teamsFilter);
    setTeamSelectOption(TeamSelectedFilter)
    handleFilterChange(TeamSelectedFilter,{name:"Team",action:"select-option"})
  }
  if(params?.Type){
    const TypeSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Type",typeFilter);
    setTypeSelectOption(TypeSelectedFilter)
    handleFilterChange(TypeSelectedFilter,{name:"Type",action:"select-option"})
  }
  if(params?.Product){
    const ProductSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Product",productsFilterEDI);
    setProductSelectOption(ProductSelectedFilter)
    handleFilterChange(ProductSelectedFilter,{name:"Product",action:"select-option"})
  }
  if(params?.ChannelType){
    const ChannelSelectedFilter = await getMatchedTypes(transformArray(checkParams),"ChannelType",channelFilter);
    setChannelSelectOption(ChannelSelectedFilter)
    handleFilterChange(ChannelSelectedFilter,{name:"ChannelType",action:"select-option"})
  }
  if(params?.Category){
    const CategorySelectedFilter = await getMatchedTypes(transformArray(checkParams),"Category",categoryFilter);
    setCategorySelectOption(CategorySelectedFilter)
    handleFilterChange(CategorySelectedFilter,{name:"Category",action:"select-option"})
  }
  if(params?.Segment){
    const SegmentSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Segment",segmentFilter);
    setSegmentSelectOption(SegmentSelectedFilter)
    handleFilterChange(SegmentSelectedFilter,{name:"Segment",action:"select-option"})
  }
  }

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
    // getDeployedProjectsList({});
    // getUpcomingDeliveriesList({});
    getAllInUATCount({});
    setYearSelectOption(yearFilterOptions[yearFilterOptions.length-1]);
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
  };

  // const handleFilterDisable = () => {
  //   return (
  //     KPIBoxBackLogLoading ||
  //     toBeStartedLoader ||
  //     inProgressLoader ||
  //     blockedLoader ||
  //     cancelledLoader ||
  //     noUpdateLoader ||
  //     newRequestLoader ||
  //     upcomingDeliveryLoader ||
  //     deployedProjectsLoader
  //   );
  // };

  const getTodayDate = formatDateString(new Date());

  //dashbaord list page

// function objectToQueryString(obj) {
//   // console.log("Obj to string",obj,periodText);
//     // Create an array to hold key-value pairs
//     const queryString = Object.keys(obj)
//         .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
//         .join('&');
    
//     return queryString;
// }

function objectToQueryString(obj) {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit month format

    // Ensure obj is initialized
    if (!obj || typeof obj !== 'object') {
        obj = {};
    }

    return Object.keys(obj)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
        .join('&');
}


  useEffect(() => {
    // yearSelection value is default getting the current year.
    if (parseInt(yearSelectOption?.value) === getCurrentYear()) {
      const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
      const filteredOptions = monthFilterOptions.filter(
        (option) => parseInt(option.value) <= currentMonth
      );
      setFilteredMonthOptions(filteredOptions);
    } else if (yearSelectOption?.value > getCurrentYear()) {
      setFilteredMonthOptions([]);
    } else {
      setFilteredMonthOptions(monthFilterOptions);
    }
  }, [yearSelectOption]);
  //calling the apis
  useEffect(() => {
    handleDashboardQueryClear();
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    if(!filterString){
      handleFilterChange(
        { value: getCurrentYear(), label: getCurrentYear() },
        { action: "select-option", name: "Year" }
      );
      handleFilterChange(filteredOptions[filteredOptions.length - 1], {
          action: "select-option",
          name: "Month",
        });
      setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
    }
    handleURLSearchParams()
    window.scrollTo(0, 0);
  }, []);

  //passing param in api?
  useEffect(() => {
    getAllBacklogCount({...params,Channel:queryChannelValue});
    getAllToBeStartedCount({...params,Channel:queryChannelValue});
    getAllInProgressCount({...params,Channel:queryChannelValue});
    getAllCancelledCount({...params,Channel:queryChannelValue});
    getAllBlockedCount({...params,Channel:queryChannelValue});
    getAllNoUpdateCount({...params,Channel:queryChannelValue});
    getAllNewRequestCount({...params,Channel:queryChannelValue} );
    getAllUpcomingDeliveriesCount({...params,Channel:queryChannelValue});
    getAllDeployedCount({...params,Channel:queryChannelValue});
    getBacklogMilestoneWise({...params,Channel:queryChannelValue});
    getBacklogProductWiseCount({...params,Channel:queryChannelValue});
    getNewProjectsMonthWise({...params,Channel:queryChannelValue} );
    getDeployedProjectsMonthWise({...params,Channel:queryChannelValue});
    // getDeployedProjectsList(dashboardFilterQuery);
    // getUpcomingDeliveriesList(dashboardFilterQuery);
    getAllInUATCount({...params,Channel:queryChannelValue});
    // }, [dashboardFilterQuery]);
    document.title = "EDI Dashboard - Niya | CMA CGM Group"
  }, []);

  useEffect(()=>{
     
    if(filterString){
      const getMonthString = getQueryValue(filterString,"Month")
      const getYearString = getQueryValue(filterString,"Year")
        const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) === Number(getMonthString)
    );

    const yearFilteredOptions = yearFilterOptions.filter((option)=>
      option.value === getYearString
    )
      
      handleFilterChange(yearFilteredOptions[0],
      { action: "select-option", name: "Year" }
    );
      handleFilterChange(filteredOptions[filteredOptions.length - 1], {
          action: "select-option",
          name: "Month",
        });
      setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
    }
    setPeriodText(periodTexts);
  },[])

  if(triggerPageNotFound){
    return <OopsPage/>
  }
  return (
    <div ref={captureRef}>
      <DashboardProjectTitle
      title={"PROJECT DASHBOARD"}
      setFilterTriggerOnce={setFilterTriggerOnce}
      handleClearFilter={handleClearFilter}
      handleDownload={handleDownload}
      handleFilterChange={handleFilterChange}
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
      type={"EDI"}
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
          <Col className="Channel Type">
            <DashFilter
              placeholder={"Channel Type"}
              name={"ChannelType"}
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
           <OverlayTrigger
              show={isHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `Projects with Estimated Start date in the selected period.`,
              })}
              trigger={["hover", "focus"]}
            >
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
            <KpiBox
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
          </OverlayTrigger>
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
                  <span style={{ marginLeft: "20px", fontWeight: 600 }}>
                    Monthly Progression - New Requests
                  </span>
                  <LineChart
                    apiUrl={() => getNewProjectsMonthWise({...params,Channel:queryChannelValue})}
                    Xaxis={newProjectsChartX}
                    Yaxis={newProjectsChartY}
                    loader={newProjectsChartLoading}
                  />
                </div>
              </Card>
            {/* )} */}
          </div>
           <OverlayTrigger
              show={isDeployHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `Projects with "Go Live" in the selected period.`,
              })}
              trigger={["hover", "focus"]}
            >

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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
            <KpiBox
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
          </OverlayTrigger>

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
                  <span style={{ marginLeft: "20px", fontWeight: 600}}>
                    Monthly Progression - Deployed Projects
                  </span>
                </div>
                <LineChart
                  apiUrl={() =>
                    getDeployedProjectsMonthWise({...params,Channel:queryChannelValue})
                  }
                  Xaxis={deployedChartX}
                  Yaxis={deployedChartY}
                  loader={deployedChartLoading}
                />
              </Card>
          </div>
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
              <KpiBox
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
            // onClick={handleBackLogProjectList} 
          >
            <Link
              to={{
                pathname: `/v2/dashboard/active/projects/show/`,
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
            <KpiBox
              data={backLogCount}
              heading="Active Projects"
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
          </OverlayTrigger>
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
              <KpiBox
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
            <KpiBox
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
            <KpiBox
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
              <KpiBox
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
              // text: `Projects in status “Cancelled“ with Cancellation Date in the selected period`,
              text: `Projects in status “Cancelled“ as on last date of the period`,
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
              <KpiBox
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
                search: `?filter=${encodeURIComponent(objectToQueryString({Channel:queryChannelValue,...dashboardFilterQuery}))}`,
              }}
              target="_top"
            >
              <KpiBox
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
                apiUrl={() => getBacklogProductWiseCount({...params,Channel:queryChannelValue})}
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
                apiUrl={() => getBacklogMilestoneWise({...params,Channel:queryChannelValue})}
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
