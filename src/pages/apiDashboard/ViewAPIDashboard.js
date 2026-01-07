import React, { useEffect, useRef, useState} from 'react'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import { Card, Col, OverlayTrigger, Row, Tooltip } from 'react-bootstrap'
import DashFilter from '../../components/Dashboard/dashFilter'
import styled from 'styled-components'
import KpiBox from '../../components/Dashboard/kpiBox'
import { IconArrowBackUpDouble, IconBan, IconBarrierBlockOff, IconBrandJuejin, IconBrowserCheck, IconFileCheck, IconPlaylistAdd, IconProgressCheck, IconRotate2, IconUsers, IconUsersGroup } from '@tabler/icons-react'
import LineChart from '../../components/Dashboard/lineChart'
import PieChart from '../../components/Dashboard/pieChart'
import { useApiDashboardContext } from '../../context/apiDashboardContext/apiDashboardContext'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import { formatDateString,getCurrentMonth,getCurrentYear,getSelectedMonthLastDate } from '../../utils/formatedDates'
import OopsPage from '../../utils/OopsPage'
import ColumnChart from '../../components/Dashboard/columnChart'
import { Link, useSearchParams } from 'react-router-dom'
import html2canvas from 'html2canvas'
import download from 'downloadjs'
import { objectToQueryString } from '../../utils/urlSupports'
import useApiDashboardFilter from '../../CustomHooks/FilterHooks/useAPIDashboardFilter'

const ViewAPIDashboard = () => {
 const {
  chartIsVisable,
  getProductsFilter,
  // productsFilter,
  getAllNewRequestAPICount,
  newRequestCountLoading,
  newRequestCountData,

  getAllNewRequestList,
  newRequestListLoading,
  newRequestListData,

  getAllCompletedCount,
  completedCountLoading,
  completedCountData,

  getAllTATCount,
  TATCountLoading,
  TATCountData,

  getAllBackLogRequestCount,
  backlogRequestCountLoading,
  backlogRequestCountData,

  getToBeStartedCount,
  toBeStartedCountLoading,
  toBeStartedCountData,

  getTotalDocumentCount,
  totalDocumentCountLoading,
  totalDocumentCountData,

  getTotalCustomerCount,
  totalCustomerCountLoading,
  totalCustomerCountData,

  getTotalEnrichmentPlatformCount,
  totalEnrichmentPlatformLoading,
  totalEnrichmentPlatformCountData,

  getAllNewRequestMonthlyWiseRequestCount,
  getAllCompletedMonthlyWiseRequestCount,

  getInProgressCount,
  inProgressCountLoading,
  inProgressCountData,

  getBlockedCount,
  blockedCountLoading,
  blockedCountData,

  getCancelledCount,
  cancelledCountLoading,
  cancelledCountData,

  newRequestMonthlyWiseLoading,
  newRequestMonthlyWiseYaxis,
  newRequestMonthlyWiseXaxis,

  completedMonthlyWiseLoading,
  completedMonthlyWiseXaxis,
  completedMonthlyWiseYaxis,

  handleApiDashboardFilterChange,
  handleApiDashboardQueryClear,
  triggerPageNotFound,
  apiDashboardFilterQuery,

  getLoaByScopePIEChart,
  loaByScopeLoading,
  loaByScopeXaxisData,
  loaByScopeYaxisData,

  getEnrichmentByLayerPIEChart,
  enrichmentByLayer,
  enrichmentByLayerXaxisData,
  enrichmentByLayerYaxisData,

  getEnrichmentByTeamPIEChart,
  enrichmentByTeam,
  enrichmentByTeamXaxisData,
  enrichmentByTeamYaxisData,

  // bar charts
  backLogByProductsLoading,
  backLogByProductsXaxisData,
  backLogByProductsYaxisData,

  backLogOnboardingByProductsLoading,
  backLogOnboardingByProductsXaxisData,
  backLogOnboardingByProductsYaxisData,

  backLogEnrichmentPlatformLoading,
  backLogEnrichmentPlatformXaxisData,
  backLogEnrichmentPlatformYaxisData,

  getBackLogByProducts,
  getBackLogOnboardingByProducts,
  getBackLogEnrichmentPlatformChart,
  handleChartVisible,
  handleChartVisibleClear
} = useApiDashboardContext(); 
const {teamsFilter,productsFilter,categoryFilter,segmentFilter} = useApiDashboardFilter("API");
  const newDate = new Date()
  const [periodText, setPeriodText] = useState(
    `Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
      new Date(),
      true
    )}`
  );
  const [searchParams, setSearchParams] = useSearchParams();

  const [params, setParams] = useState(()=>{
      const parsedURL = decodeURIComponent(new URLSearchParams(window.location.search).get("filter")) || null;
    
    const params = parsedURL ? Object.fromEntries(new URLSearchParams(parsedURL).entries()) : null;

    return params.hasOwnProperty(null) ? null : params;
  });
  const checkParams = decodeURIComponent(new URLSearchParams(window.location.search).get("filter"))?.split("&")

  const yearFilterOptionsFunction = () => {
    const currentYear = getCurrentYear();
    const years = [];
    const startYear = "2023";
    for (let year = startYear; year <= currentYear; year++) {
      years.push({ value: year.toString(), label: year.toString() });
    }
    return years;
  };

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
  const [yearSelectOption, setYearSelectOption] = useState(
    yearFilterOptions[yearFilterOptions.length - 1]
  );
  const [monthSelectOption, setMonthSelectOption] = useState(null);
  const [typeSelectOption, setTypeSelectOption] = useState(null);
  const [teamSelectOption, setTeamSelectOption] = useState(null);
  const [productSelectOption, setProductSelectOption] = useState(null);
  const [categorySelectOption, setCategorySelectOption] = useState(null);
  const [segmentSelectOption, setSegmentSelectOption] = useState(null);
  const [gobalAccountSelectOption, setGobalAccountSelectOption] = useState(null);
  const [strategicAccountSelectOption, setStrategicAccountSelectOption] = useState(null);


  const typeFilterOptions = [{label:"Enrichment",value:"Enrichment"},{label:"Onboarding",value:"Onboarding"}];
  const teamFilterOptions = teamsFilter;
  const productFilterOptions = productsFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;

  const globalFilterOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]
  const strategicAccountOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]

  const [isHovered, setIsHovered] = useState(false);
  const [isCompletedHovered, setCompletedIsHovered] = useState(false);
  const [isTATHovered,setTATHovered] = useState(false);
  const [isBackLogsHovered,setBackLogsHovered] = useState(false);
  const [tobeStartedHovered,setTobeStartedHovered] = useState(false);
  const [inProgressHovered,setInProgressHovered] = useState(false)
  const [blockedHovered,setBlockedHovered] = useState(false)
  const [isCancelledHovered, setCancelledHovered] = useState(false);
  const [totalDocumentsHovered, setTotalDocumentsHovered] = useState(false);
  const [totalCustomersHovered, setTotalCustomersHovered] = useState(false);
  const [enrichmentPlatformsHovered, setEnrichmentPlatformsHovered] = useState(false);
  function getMatchedTypes(transformedArray, labelToMatch, filterArray) {
  if (!filterArray || filterArray.length === 0) {
    return []; // Return an empty array if filterArray is not yet available
  }
  
  // Find the object in transformedArray with the specified label
  // const matchingObject = transformedArray.find(item => item.label === labelToMatch);

  //   // If the label is found, process its value
  //   if (matchingObject && filterArray.length > 0) {
  //       // Decode the value (in case it's URL-encoded) and split by commas
  //       let valueCodes = decodeURIComponent(matchingObject.value).split(',');

  //        valueCodes = valueCodes.map(code => (isNaN(code) ? code : parseInt(code, 10)));
  //       // Filter the filterArray to find matching codes
  //       const matchedValues = filterArray.filter(filterItem =>
  //           valueCodes.includes(isNaN(filterItem.value) ? filterItem.value : parseInt(filterItem.value, 10))
  //       );
        
  //       return matchedValues;
  //     }
      // Check if we're matching against a product filter
    if (labelToMatch === 'Product') {
        // Find the object in transformedArray with the specified product label
        const productCategory = transformedArray.find(item => item.label === labelToMatch);
        const filterArrayOptions = filterArray.map(code => code.options).flat();
        if (productCategory) {
            // Collect all option values for the matching label
            const allOptions = productCategory;
            const valuesToMatch = allOptions?.value.split(',').map(Number); // => [1,2]
            // Decode and parse the filter values if necessary
            const matchedObjects = filterArrayOptions?.filter(item => valuesToMatch.includes(item.value));
            const resultMatchedObjects = matchedObjects.length === 1 ? matchedObjects[0] : matchedObjects
            // let valueCodes = filterArrayOptions.map(code => isNaN(code) ? code : parseInt(code, 10));

          // console.log("allOptions",allOptions,"filterArray",filterArrayOptions, "labelToMatch", valuesToMatch);


            return resultMatchedObjects;
        }
    } else {
        // Handle the team filter format (single level with `label` and `value` properties)
        const matchingObject = transformedArray.find(item => item.label === labelToMatch);

        if (matchingObject) {
            // Decode the value (in case it's URL-encoded) and split by commas
            let valueCodes = decodeURIComponent(matchingObject.value).split(',');
            valueCodes = valueCodes.map(code => (isNaN(code) ? code : parseInt(code, 10)));

            // Filter the filterArray to find matching codes
            const matchedValues = filterArray.filter(filterItem =>
                valueCodes.includes(isNaN(filterItem.value) ? filterItem.value : parseInt(filterItem.value, 10))
            );

            return matchedValues;
        }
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


  const handleURLSearchParams = async () => {
    // const parsedURL = JSON.parse(new URLSearchParams(window.location.search).get("Module")) || null;
    const parsedURL = decodeURIComponent(new URLSearchParams(window.location.search).get("filter")) || null;
    const params = parsedURL ? Object.fromEntries(new URLSearchParams(parsedURL).entries()) : null;
    if(params?.Year){
      // handleFilterChange(
      // { value: params.Year, label: params.Year },
      // { action: "select-option", name: "Year" }
      // );
      setYearSelectOption({value: params?.Year, label: params?.Year})
    }
  if(params?.Month){
    const findMonthOption = monthFilterOptions.find((option) => option.value === params?.Month);
    setMonthSelectOption(findMonthOption)
    // handleFilterChange(findMonthOption, {
    //   action: "select-option",
    //   name: "Month",
    // });
  }
  if(params?.Team){
    const TeamSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Team",teamsFilter);
    setTeamSelectOption(TeamSelectedFilter)
    handleFilterChange(TeamSelectedFilter,{name:"Team",action:"select-option"})
  }
  if(params?.Product){
    const ProductSelectedFilter = await getMatchedTypes(transformArray(checkParams),"Product",productsFilter);
    setProductSelectOption(ProductSelectedFilter)
    handleFilterChange(ProductSelectedFilter,{name:"Product",action:"select-option"})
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

  if(params?.globalAccount){
    setGobalAccountSelectOption({value: params?.globalAccount, label: params?.globalAccount})
    handleFilterChange({value: params?.globalAccount, label: params?.globalAccount},{name:"globalAccount",action:"select-option"})
  }
  if(params?.strategicAccount){
    setStrategicAccountSelectOption({value: params?.strategicAccount, label: params?.strategicAccount})
    handleFilterChange({value: params?.strategicAccount, label: params?.strategicAccount},{name:"strategicAccount",action:"select-option"})
  }
  if (params?.Module) {
      setTypeSelectOption({value: params?.Module, label: params?.Module})

      handleFilterChange({value: params?.Module, label: params?.Module},{name:"Module",action:"select-option"})
      if(params?.Module === "Enrichment"){
          handleChartVisible("1")
          getLoaByScopePIEChart(params)
          getEnrichmentByLayerPIEChart(params)
          getEnrichmentByTeamPIEChart(params)
          getBackLogEnrichmentPlatformChart(params)
      }else if(params?.Module === "Onboarding"){
          handleChartVisible("2")
          getBackLogByProducts(params)
          getBackLogOnboardingByProducts(params)
      }else{
          handleChartVisible("0")
      }
    }
  }

  const handleMouseEnter = (setState) => {
    setState(()=>true);
  };

  const handleMouseLeave = (event,setState) => {
    event.stopPropagation();
    setState(()=> false);
  };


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
      // canvas.toBlob(
      //   (blob) => {
      //     // Download the image using downloadjs
      //     download(blob, `${chartIsVisable === "1" ? "apiDashboard-enrichment.png" : chartIsVisable === "2"? "apiDashboard-onboarding.png":"apiDashboard.png"}`);
      //   },
      //   "image/png",
      //   1
      // );
      // -------------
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
      download(
        blob,
        `${
          chartIsVisable === "1"
            ? "apiDashboard-enrichment.png"
            : chartIsVisable === "2"
            ? "apiDashboard-onboarding.png"
            : "apiDashboard.png"
        }`
      );
    },
    "image/png",
    1
  );
      setPngLoader(false);
    });
  };
  const handleFilterChange = (value,action)=>{
    handleApiDashboardFilterChange(value,action);
    if(action.action === "select-option" || action.action === "remove-value"){
      switch (action.name) {
        case "Year":
          setYearSelectOption(value); 
          if(monthSelectOption){
            setPeriodText(`Period from 01 ${monthSelectOption?.label} ${value.label} until ${getSelectedMonthLastDate(parseInt(yearSelectOption.label),parseInt(value.value))} ${monthSelectOption?.label} ${value.value}`)
          }else if(parseInt(value.label) === getCurrentYear()&& monthSelectOption === null){
              setPeriodText(`Period from 01 January ${value.label} until ${formatDateString(new Date(),true)}`)
          }else{
            setPeriodText(`Period from 01 January ${value.label} until 31 December ${value.value}`)
          }
          break;
        case "Month":
          setMonthSelectOption(value);
          if(parseInt(yearSelectOption.value) === getCurrentYear() && getCurrentMonth() === value?.label){
            setPeriodText(
              `Period from 01 ${value.label} ${
                yearSelectOption.label
              } until ${newDate.getDate() < 10 ? '0'+newDate.getDate(): newDate.getDate()} ${
                value.label || getCurrentMonth()
              } ${yearSelectOption.label}`
            );
          }else{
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
        case "Module":
          // localStorage.setItem("Module",JSON.stringify(value));

          setTypeSelectOption(value);
          break;
        case "Team":
          setTeamSelectOption(value);
          break;
        case "Product":
          setProductSelectOption(value);
          break;
        case "Category":
          setCategorySelectOption(value);
          break;
        case "Segment":
          setSegmentSelectOption(value);
          break;
        case "globalAccount":
          setGobalAccountSelectOption(value);
          break;
        case "strategicAccount":
          setStrategicAccountSelectOption(value);
          break;
        default:
          break;
      } 
    }else if(action.action === "clear"){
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
        case "Module":
          // localStorage.removeItem("Module");
          setTypeSelectOption(null);
          break;
        case "Team":
          setTeamSelectOption(null);
          break;
        case "Product":
          setProductSelectOption(null);
          break;
        case "Category":
          setCategorySelectOption(null);
          break;
        case "Segment":
          setSegmentSelectOption(null);
          break;
        case "globalAccount":
          setGobalAccountSelectOption(null);
          break;
        case "strategicAccount":
          setStrategicAccountSelectOption(null);
          break;
        default:
          break;
      }
    }
  }
  const handleClearFilter = ()=>{
    setPeriodText(`Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
      new Date(),
      true
    )}`)
    // localStorage.removeItem("Module");

    //clear all state:
    setYearSelectOption(null);
    setMonthSelectOption(null);
    setTeamSelectOption(null);
    setTypeSelectOption(null);
    setProductSelectOption(null);
    setCategorySelectOption(null);
    setSegmentSelectOption(null)
    setGobalAccountSelectOption(null);
    setStrategicAccountSelectOption(null);
    handleApiDashboardQueryClear()
    getAllNewRequestAPICount({})
      // getAllNewRequestList()
      
    getAllCompletedCount({})
    getAllTATCount({})
    getAllBackLogRequestCount({})
    getToBeStartedCount({})
    getTotalDocumentCount({})
    getTotalCustomerCount({})
    getTotalEnrichmentPlatformCount({})
    getAllNewRequestMonthlyWiseRequestCount({})
    getAllCompletedMonthlyWiseRequestCount({})
    getInProgressCount({})
    getBlockedCount({})
    getCancelledCount({})
    handleChartVisible("0")

    //reset the value to year and month as current date
    setYearSelectOption(yearFilterOptions[yearFilterOptions.length - 1]);
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
  }
  const renderTooltip = ({ props, text }) => (
    <Tooltip id="button-tooltip" {...props}>
      {text}
    </Tooltip>
  );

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

  useEffect(()=>{
    handleApiDashboardQueryClear()
    handleChartVisibleClear()
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
    handleFilterChange(
      { value: getCurrentYear(), label: getCurrentYear() },
      { action: "select-option", name: "Year" }
    );
    handleFilterChange(filteredOptions[filteredOptions.length - 1], {
      action: "select-option",
      name: "Month",
    });
    handleURLSearchParams()
    // if(typeSelectOption){
    //   handleFilterChange(
    //     JSON.parse(localStorage.getItem("Module")),
    //     { action: "select-option", name: "Module" }
    //   );
    //   if(typeSelectOption?.value === "Onboarding" || JSON.parse(localStorage.getItem("Module"))?.value === "Onboarding"){
    //     handleChartVisible("2")
    //   }else if(typeSelectOption?.value === "Enrichment" || JSON.parse(localStorage.getItem("Module"))?.value === "Enrichment"){
    //     handleChartVisible("1")
    //   }else{
    //     handleChartVisible("0")
    //   }
    // }
   
    // getTeamsFilter();
    // getTypeFilter();
    // getChannelFilter();
    // getProductsFilter();
    // getSegmentFilter();
    // getCategoryFilter();
    window.scrollTo(0, 0);
  },[])

    useEffect(()=>{
      getAllNewRequestAPICount( params )
      // getAllNewRequestList()
      getAllCompletedCount(params )
      if(typeSelectOption || params?.Module==="Enrichment"){
        getAllTATCount(params )
      }
      getAllBackLogRequestCount(params )
      getToBeStartedCount(params )
      getTotalDocumentCount(params )
      getTotalCustomerCount(params )
      getTotalEnrichmentPlatformCount(params )
      getAllNewRequestMonthlyWiseRequestCount(params )
      getAllCompletedMonthlyWiseRequestCount(params )

      getInProgressCount(params )
      getBlockedCount(params)
      getCancelledCount(params)

        
      if(typeSelectOption?.value === "Onboarding"){
        getBackLogByProducts(params)
        getBackLogOnboardingByProducts(params)
      }

      //enrichment
      if(typeSelectOption?.value === "Enrichment"){
        getLoaByScopePIEChart(params)
        getEnrichmentByLayerPIEChart(params)
        getEnrichmentByTeamPIEChart(params)
        getBackLogEnrichmentPlatformChart(params)
      }
      document.title = "API Dashboard - Niya | CMA CGM Group"
    },[])

  if(false && triggerPageNotFound){
    return <OopsPage/>
  }

  return (
    // <div ref={captureRef} style={pngLoader ? { padding: '30px' } : {}}>
    <div ref={captureRef}>
      <DashboardTitle
        title={"API DASHBOARD"} 
        setFilterTriggerOnce={false}
        handleClearFilter={handleClearFilter}
        handleDownload={handleDownload}
        periodText={periodText}
        KPIBoxBackLogLoading={newRequestCountLoading}
        toBeStartedLoader={toBeStartedCountLoading}
        inProgressLoader={inProgressCountLoading}
        blockedLoader={backlogRequestCountLoading}
        cancelledLoader={cancelledCountLoading}
        noUpdateLoader={newRequestListLoading}
        newRequestLoader={enrichmentByLayer}
        upcomingDeliveryLoader={enrichmentByTeam}
        deployedProjectsLoader={backLogByProductsLoading}
        pngLoader={pngLoader}
        type={"API"}
      />
      <section>
        <Row className='Filters'>
          <Col className="Year">
            <DashFilter
              placeholder={"Year"} 
              name={"Year"}
              isClearable={false}
              filterOptions={yearFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={yearSelectOption}
            />
          </Col>
          <Col className="Month">
            <DashFilter
              placeholder={"Month"} 
              name={"Month"}
              isClearable={true}
              filterOptions={filteredMonthOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={monthSelectOption}
              isDisabledField={!yearSelectOption || yearSelectOption?.value > getCurrentYear()}
            />
          </Col>
          <Col className="Module">
            <DashFilter
              placeholder={"Module"} 
              name={"Module"}
              isClearable={true}
              filterOptions={typeFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={typeSelectOption}
            />
          </Col>
          <Col className="Team">
            <DashFilter
              placeholder={"Team"} 
              name={"Team"}
              isClearable={true}
              filterOptions={teamFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={teamSelectOption}
              isMulti={true}
            />
          </Col>
          <Col className="Product">
            <DashFilter
              placeholder={"Product"} 
              name={"Product"}
              isClearable={true}
              filterOptions={productFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={productSelectOption}
              isMulti={true}
            />
          </Col>
          <Col className="Category">
            <DashFilter
              placeholder={"Category"} 
              name={"Category"}
              isClearable={true}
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
              isClearable={true}
              filterOptions={segmentFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={segmentSelectOption}
              isMulti={true}
            />
          </Col>
          <Col className="Global Account">
            <DashFilter
              placeholder={"Global Account"} 
              name={"globalAccount"}
              isClearable={true}
              filterOptions={globalFilterOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={gobalAccountSelectOption}
            />
          </Col>
          <Col className="Strategic Account">
            <DashFilter
              placeholder={"Strategic Account"} 
              name={"strategicAccount"}
              isClearable={true}
              filterOptions={strategicAccountOptions}
              handleFilterChange={handleFilterChange}
              selectedOption={strategicAccountSelectOption}
            />
          </Col>
        </Row>
      </section>

      <GridLayout>
        <div className={chartIsVisable === "1" || chartIsVisable === "2" ? 'first-row-tat' : 'first-row'}>
          <OverlayTrigger
            show={isHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `${chartIsVisable === "1" ? "Enrichments with created data in the selected period" :
                  chartIsVisable === "2"?"Onboardings with requested date in the selected period."
                  :"Onboarding requests and Enrichments created within the selected period" }`  
              })}
              trigger={["hover", "focus"]}
          >
        <div className='box small'
          onMouseEnter={()=>handleMouseEnter(setIsHovered)}
          onMouseLeave={(e)=>handleMouseLeave(e, setIsHovered)}
        >
          <span className='highlight-new-request'
          >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
              to={{
                pathname: "/v2/api/dashboard/newrequest/projects/show",
                search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
              }}
              target='_top'
              >
            <KpiBox
              apiUrl={()=>getAllNewRequestAPICount()}
              heading={"New Requests"} 
              data={newRequestCountData}
              loader={newRequestCountLoading}
              minHeight={true}
              icon={
                <IconPlaylistAdd
                color="#003FB9"
                size={20}
                style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
                />
            </Link>
            ) : (
              <KpiBox
                apiUrl={()=>getAllNewRequestAPICount()}
                heading={"New Requests"} 
                data={newRequestCountData}
                loader={newRequestCountLoading}
                minHeight={true}
                icon={
                  <IconPlaylistAdd
                    color="#003FB9"
                    size={20}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                    />
                  }
                  />
              )}
          </span>
        </div>
          </OverlayTrigger>
        <div className='box large highlight-new-request'>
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
                    apiUrl={() => {}}
                    Xaxis={newRequestMonthlyWiseXaxis}
                    Yaxis={newRequestMonthlyWiseYaxis}
                    loader={false}
                  />
                </div>
              </Card>
        </div>
        <OverlayTrigger
              show={isCompletedHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `${chartIsVisable === "1" ? "Enrichments with an actual end date in the selected period." 
                  :chartIsVisable === "2"?"Onboardings with an actual end date in the selected period."
                  :"Onboardings and Enrichments with actual end date in the selected period." }`  
              })}
              trigger={["hover", "focus"]}
        >
         <div className='box small highlight-deploy'
          onMouseEnter={()=>handleMouseEnter(setCompletedIsHovered)}
          onMouseLeave={(e)=>handleMouseLeave(e, setCompletedIsHovered)}
         >
          <span className='highlight-new-request'>
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
              to={{
                pathname: "/v2/api/dashboard/completed/projects/show",
                search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
              }}
              target='_top'
              >
                <KpiBox
                apiUrl={()=>getAllCompletedCount()}
             icon={
                <IconBrowserCheck
                  color="#348746"
                  size={19}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
              heading={"Completed Requests"} 
              data={completedCountData}
              loader={completedCountLoading}
              minHeight={true}
              />
            </Link>
            ) : (
                <KpiBox
                  apiUrl={()=>getAllCompletedCount()}
                  icon={
                    <IconBrowserCheck
                      color="#348746"
                      size={19}
                      style={{ marginTop: "-3px", marginRight: "3px" }}
                    />
              }
              heading={"Completed Requests"} 
              data={completedCountData}
              loader={completedCountLoading}
              minHeight={true}
              />
              )}
          </span>
        </div>
        </OverlayTrigger>
        <div className='box large highlight-deploy'>
          <Card className="px-1">
                <div
                  style={{
                    position: "relative",
                    marginLeft: "15px",
                    marginTop: "5px",
                  }}
                >
                  <IconBrowserCheck
                    color="#348746"
                    size={19} // Adjust icon size
                    style={{ position: "absolute", top: "3px", left: "-5px" }}
                  />
                  <h3 style={{ marginLeft: "20px", fontSize: "13px" }}>
                    Monthly Progression - Completed Requests 
                  </h3>
                  <LineChart
                    apiUrl={() => {}}
                    Xaxis={completedMonthlyWiseXaxis}
                    Yaxis={completedMonthlyWiseYaxis}
                    loader={false}
                  />
                </div>
              </Card>
        </div>
        {
          (chartIsVisable === "1" || chartIsVisable === "2") && (
            <OverlayTrigger
              show={isTATHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
                text: `${chartIsVisable === "1" && "Average difference between actual end date and actual start date for enrichments completed in the selected period." || 
                  chartIsVisable === "2"&&"Average difference between actual end date and validated date for onboardings completed in the selected period." }`  
              })}
              trigger={["hover", "focus"]}
              >
            <div className='box small highlight-upcomming'
            
            onMouseEnter={()=>handleMouseEnter(setTATHovered)}
            onMouseLeave={(e)=>handleMouseLeave(e, setTATHovered)}
            >
            {/* <Link
            to={{
              pathname: "/v2/api/dashboard/tat/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            > */}
            <KpiBox
              heading={"Turn Around Time"} 
              data={TATCountData}
              loader={TATCountLoading}
              minHeight={true}
              isToolTip={true}
              />
            {/* </Link> */}
            </div>
              </OverlayTrigger>
            )
            }
        </div>
        <div className={chartIsVisable === "1" || chartIsVisable === "0" ? 'second-row' : 'second-row-default'}>
          <OverlayTrigger
              show={isBackLogsHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
              text: `${chartIsVisable === "1" ? `Enrichments with status "To Be Started" + In-Progress" + "Blocked" in the selected period` :chartIsVisable === "2"?`Onboarding with status "To Be Started" + In-Progress" + "Blocked" in the selected period`:`Onboarding & Enrichments with status "To Be Started" + In-Progress" + "Blocked" in the selected period` }`  
              })}
              trigger={["hover", "focus"]}
              >
        <div className='small highlight-backlogs'
        onMouseEnter={()=>handleMouseEnter(setBackLogsHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setBackLogsHovered)}
        >
            <div className='box small highlight-upcomming'>
            {(chartIsVisable === "1" || chartIsVisable === "2")? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/active/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"Active Requests"} 
              data={backlogRequestCountData}
              loader={backlogRequestCountLoading}
              minHeight={false}
              icon={
                <IconArrowBackUpDouble
                  color="#F75431"
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            </Link>
            )
            :(
            <KpiBox
              heading={"Active Requests"} 
              data={backlogRequestCountData}
              loader={backlogRequestCountLoading}
              minHeight={false}
              icon={
                <IconArrowBackUpDouble
                  color="#F75431"
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            )
            }
            </div>
          </div>
      </OverlayTrigger>
      <OverlayTrigger
              show={tobeStartedHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
              text: `${chartIsVisable === "1" ? `Enrichments with status "To Be Started" in the selected period` 
                :chartIsVisable === "2"?`Onboarding with status "To Be Started" in the selected period`
                :`Onboarding & Enrichments with status "To Be Started" in the selected period` }`  
              })}
              trigger={["hover", "focus"]}
              >

        <div className='small highlight-backlogs'
           onMouseEnter={()=>handleMouseEnter(setTobeStartedHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setTobeStartedHovered)}
        >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/tobeStarted/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"To be started"} 
              data={toBeStartedCountData}
              loader={toBeStartedCountLoading}
              minHeight={false}
              icon={
                <IconRotate2
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            </Link>
            ):(
            <KpiBox
              heading={"To be started"} 
              data={toBeStartedCountData}
              loader={toBeStartedCountLoading}
              minHeight={false}
              icon={
                <IconRotate2
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            )}
          </div>
          </OverlayTrigger>
        <OverlayTrigger
              show={inProgressHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
              text: `${chartIsVisable === "1" ? `Enrichments with status "In-Progress" in the selected period` 
                :chartIsVisable === "2"?`Onboarding with status "In-Progress" in the selected period`
                :`Onboarding & Enrichments with status "In-Progress" in the selected period` }`  
              })}
              trigger={["hover", "focus"]}
              >
        <div className='small highlight-backlogs'
        onMouseEnter={()=>handleMouseEnter(setInProgressHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setInProgressHovered)} 
                
        >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/inprogress/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"In-Progress"} 
              data={inProgressCountData}
              loader={inProgressCountLoading}
              minHeight={false}
              icon={
                <IconProgressCheck
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            </Link>):(
            <KpiBox
              heading={"In-Progress"} 
              data={inProgressCountData}
              loader={inProgressCountLoading}
              minHeight={false}
              icon={
                <IconProgressCheck
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            )}
          </div>
        </OverlayTrigger>
        <OverlayTrigger
              show={blockedHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({  
              text: `${chartIsVisable === "1" ? `Enrichments with status "Blocked" in the selected period` 
                :chartIsVisable === "2"?`Onboarding with status "Blocked" in the selected period`
                :`Onboarding & Enrichments with status "Blocked" in the selected period` }`  
              })}
              trigger={["hover", "focus"]}
              >
        <div className='small highlight-backlogs'
          onMouseEnter={()=>handleMouseEnter(setBlockedHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setBlockedHovered)} 
        >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/blocked/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"Blocked"} 
              data={blockedCountData}
              loader={blockedCountLoading}
              minHeight={false}
              icon={
                <IconBarrierBlockOff
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />
            </Link>
            )
            :(
            <KpiBox
              heading={"Blocked"} 
              data={blockedCountData}
              loader={blockedCountLoading}
              minHeight={false}
              icon={
                <IconBarrierBlockOff
                  color='#0079BF'
                  size={20}
                  style={{ marginTop: "-3px", marginRight: "3px" }}
                />
              }
            />

            )}
          </div>
          </OverlayTrigger>
             <OverlayTrigger
              show={isCancelledHovered}
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip({
              text: `${chartIsVisable === "1" ? `Enrichments with status "Cancelled" in the selected period` 
                :chartIsVisable === "2"?`Onboarding with status "Cancelled" in the selected period`
                :`Onboarding & Enrichments with status "Cancelled" in the selected period` }`  
              })}
              trigger={["hover", "focus"]}
              >

        <div className='small highlight-cancelled'
        onMouseEnter={()=>handleMouseEnter(setCancelledHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setCancelledHovered)}
        >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/cancelled/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"Cancelled"} 
              data={cancelledCountData}
              loader={cancelledCountLoading}
              minHeight={false}
              icon={
                  <IconBan
                    color="#E20101"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
              }
            />
            </Link>
            ):(
            <KpiBox
              heading={"Cancelled"} 
              data={cancelledCountData}
              loader={cancelledCountLoading}
              minHeight={false}
              icon={
                  <IconBan
                    color="#E20101"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />  
                }
             /> 
              )}
          </div>
        </OverlayTrigger>

         <OverlayTrigger
            show={totalDocumentsHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              // text: `Projects in status “Cancelled“ with Cancellation Date in the selected period`,
              text: `${chartIsVisable === "1" ? `LOA issued as on the last date on the selected period` 
                :chartIsVisable === "2"?`Service Contracts issued as on the last date on the selected period`
                :`Service Contracts & LOA issued as on the last date on the selected period` }`  
            })}
            trigger={["hover", "focus"]}
          >

        <div className='small highlight-noUpdate'
        onMouseEnter={()=>handleMouseEnter(setTotalDocumentsHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setTotalDocumentsHovered)}
        >
            <KpiBox
              heading={"Total Documents"} 
              data={totalDocumentCountData}
              loader={totalDocumentCountLoading}
              minHeight={false}
              icon={
                  <IconFileCheck
                    color="#DE5D06"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
              }
            />
          </div>
          </OverlayTrigger>

            <OverlayTrigger
            show={totalCustomersHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `${chartIsVisable === "1" ? `Distinct count of Enrichment customers as on the last date of the selected period` 
                :chartIsVisable === "2"?`Distinct count of Onboarding customers as on the last date of the selected period`
                :`Distinct count of Onboarding & Enrichment customers as on the last date of the selected period` }`  
            })}
            trigger={["hover", "focus"]}
          >
        <div className='small highlight-noUpdate'
        onMouseEnter={()=>handleMouseEnter(setTotalCustomersHovered)}
        onMouseLeave={(e)=>handleMouseLeave(e, setTotalCustomersHovered)}
        >
            {chartIsVisable === "1" || chartIsVisable === "2"? (
            <Link
            to={{
              pathname: "/v2/api/dashboard/totalcustomer/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"Total Customers"} 
              data={totalCustomerCountData}
              loader={totalCustomerCountLoading}
              minHeight={false}
              icon={
                  <IconUsers
                    color="#DE5D06"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
              }
              />
              </Link>
            ) :(
            <KpiBox
              heading={"Total Customers"} 
              data={totalCustomerCountData}
              loader={totalCustomerCountLoading}
              minHeight={false}
              icon={
                  <IconUsers
                    color="#DE5D06"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
              }
              />
              )
            }
          </div>
          </OverlayTrigger>
        <OverlayTrigger
            show={enrichmentPlatformsHovered}
            placement="bottom"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip({
              text: `${chartIsVisable === "1" && `Distinct count of Enrichment platforms as on the last date of the selected period` }`  
            })}
            trigger={["hover", "focus"]}
          >
        <div className='small highlight-noUpdate'
        onMouseEnter={()=>handleMouseEnter(setEnrichmentPlatformsHovered)} 
        onMouseLeave={(e)=>handleMouseLeave(e, setEnrichmentPlatformsHovered)}
        >
            {(chartIsVisable === "1" || chartIsVisable === "0") && (
            <Link
            to={{
              pathname: "/v2/api/dashboard/totalenrichment/projects/show",
              search: `?filter=${encodeURIComponent(objectToQueryString(apiDashboardFilterQuery))}`,
            }}
            target='_top'
            >
            <KpiBox
              heading={"Enrichment Platform"} 
              data={totalEnrichmentPlatformCountData}
              loader={totalEnrichmentPlatformLoading}
              minHeight={false}
              icon={
                  <IconUsersGroup
                    color="#DE5D06"
                    size={17}
                    style={{ marginTop: "-3px", marginRight: "3px" }}
                  />
              }
            />
              </Link>
            )}
          </div>
          </OverlayTrigger>
        </div>
        {/* <div className={typeSelectOption?.value === "Enrichment" && chartIsVisable === 1 ? 'third-row-split' : typeSelectOption?.value === "Onboarding" && chartIsVisable === 2 ? 'third-row-split' : 'third-row-default'}> */}
        <div className={ chartIsVisable === "1" ? 'third-row-split' : chartIsVisable === "2" ? 'third-row-split' : 'third-row-default'}>
          {chartIsVisable === "2" && (
          <>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Active by Products 
                  </h3>
                </div>
                <div>
                  <ColumnChart Xaxis={backLogByProductsXaxisData} Yaxis={backLogByProductsYaxisData} loader={backLogByProductsLoading} apiUrl={()=>{}}/>
                </div>
              </Card>
            </div>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Active Onboarding by Product Status 
                  </h3>
                </div>
                <div>
                  <ColumnChart Xaxis={backLogOnboardingByProductsXaxisData} Yaxis={backLogOnboardingByProductsYaxisData} loader={backLogOnboardingByProductsLoading} apiUrl={()=>{}}/>
                </div>
              </Card>
            </div>
          </>
          )}
            { chartIsVisable === "1" &&(
              <>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Active Enrichment - Top 7 Platforms 
                  </h3>
                </div>
                <div>
                  <ColumnChart Xaxis={backLogEnrichmentPlatformXaxisData} Yaxis={backLogEnrichmentPlatformYaxisData} loader={backLogEnrichmentPlatformLoading} apiUrl={()=>{}}/>
                </div>
              </Card>
            </div>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Enrichment By Team 
                  </h3>
                </div>
                <div>
                  <PieChart Xaxis={enrichmentByTeamXaxisData} Yaxis={enrichmentByTeamYaxisData} loader={enrichmentByTeam}/>
                </div>
              </Card>
            </div>
              </>
          )}
        </div>
        {chartIsVisable === "1" &&(
        <div className='fourth-row'>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    LOA By Scope
                  </h3>
                </div>
                <div>
                  <PieChart Xaxis={loaByScopeXaxisData} Yaxis={loaByScopeYaxisData} loader={loaByScopeLoading}/>
                </div>
              </Card>
            </div>
            <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Enrichment By Layer 
                  </h3>
                </div>
                <div>
                  <PieChart Xaxis={enrichmentByLayerXaxisData} Yaxis={enrichmentByLayerYaxisData} loader={enrichmentByLayer}/>
                </div>
              </Card>
            </div>
            {/* <div>
              <Card>
                <div className='mx-5 mt-2'>
                  <IconBrandJuejin
                    color="#002FA8"
                    size={19} 
                    style={{ position: "absolute", top: "10px", left: "20px"}}
                  />
                  <h3 style={{marginLeft: "20px", fontSize: "13px"}}>
                    Enrichment By Team 
                  </h3>
                </div>
                <div>
                  <PieChart Xaxis={enrichmentByTeamXaxisData} Yaxis={enrichmentByTeamYaxisData} loader={enrichmentByTeam}/>
                </div>
              </Card>
            </div> */}
        </div>
          )}
      </GridLayout>
    </div>
  )
}

const GridLayout = styled.div`
  display: grid;

  .first-row{
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
  }

  .first-row-tat{
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
  }

  .second-row{
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 10px;
  }

  .second-row-default{
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
  }

  .third-row{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .third-row-default{
    display: none;
    gap: 10px;
  }
  .third-row-split{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .fourth-row{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .box {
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

`

export default ViewAPIDashboard 