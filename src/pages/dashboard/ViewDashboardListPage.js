import React,{useEffect,useRef,useState} from 'react'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import DashboardFilters from '../../components/Dashboard/DashboardFilters'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import { formatDateString,getCurrentMonth,getCurrentYear,getSelectedMonthLastDate } from '../../utils/formatedDates'
import download from 'downloadjs'
import html2canvas from 'html2canvas'
import DashboardListTable from '../../components/Dashboard/DashboardListTable'
import { useLocation } from 'react-router-dom'
import OopsPage from "../../utils/OopsPage.js"
import useApiDashboardFilter from '../../CustomHooks/FilterHooks/useAPIDashboardFilter.js'
import getFilterParamValue from '../../utils/urlSupports/getFilterParamValue.js'
import DashboardProjectTitle from '../../components/Dashboard/DashboardProjectTitle.js'
const ViewDashboardListPage = ({dashAPIURL}) => {
  const location = useLocation();
  const {
    triggerPageNotFound,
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
    // getProductsFilterEDI,
    // getTeamsFilter,
    // getTypeFilter,
    // getChannelFilter,
    // getSegmentFilter,
    // getCategoryFilter,
    // teamsFilter,
    // productsFilterEDI,
    // typeFilter,
    // channelFilter,
    // segmentFilter,
    // categoryFilter,
    // list data

    dashboardFilterQuery,
    dashboardListFilterQuery,
    handleDashboardQueryFiller,
    KPIBoxBackLogLoading,

    deployedChartLoading,

    toBeStartedLoader,
    inProgressLoader,
    blockedLoader,
    cancelledLoader,
    noUpdateLoader,
    newRequestLoader,
    upcomingDeliveryLoader,

    getAllInUATCount,

    handleDashboardListChange
  } = useDashboardContext();

  const {teamsFilter, productsFilterEDI, typeFilter, channelFilter, segmentFilter, categoryFilter} = useApiDashboardFilter("EDI");

  const captureRef = useRef(null);
  const [pngLoader, setPngLoader] = useState(false);
  const [initialQuery, setInitialQuery] = useState(true);

  function getQueryValue(queryString,key){
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }
  const query = new URLSearchParams(location.search);
  const filterQueryString = query.get('filter');

  const checkParams = decodeURIComponent(filterQueryString).split('&');
  // const checkParams = filterQueryString.split('&');

  const getChannelValueFromParams = getFilterParamValue("Channel")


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

function getMonthStringByNumber(monthNumber) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Since the monthNumber is expected to be 1-12, subtract 1 to get the correct index
  return months[monthNumber - 1] || "Invalid month";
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

  const isYearFilter = getQueryValue(filterQueryString, "Year"); 
  const isMonthFilter = getQueryValue(filterQueryString, "Month"); 
  const TeamSelectedFilter = getMatchedTypes(transformArray(checkParams), "Team", teamsFilter);
  const TypeSelectedFilter = getMatchedTypes(transformArray(checkParams), "Type", typeFilter );
  const ProductSelectedFilter = getMatchedTypes(transformArray(checkParams), "Product", productsFilterEDI );
  const ChannelSelectedFilter = getMatchedTypes(transformArray(checkParams), "Channel", channelFilter );
  const SegmentSelectedFilter = getMatchedTypes(transformArray(checkParams), "Segment", segmentFilter );
  const CategorySelectedFilter = getMatchedTypes(transformArray(checkParams), "Category", categoryFilter );
  let initalDashboardFilterQuery = convertArrayToObject(transformArray(checkParams));

const [teamSelectOption, setTeamSelectOption] = useState(TeamSelectedFilter);
const [typeSelectOption, setTypeSelectOption] = useState(TypeSelectedFilter);
const [productSelectOption, setProductSelectOption] = useState(ProductSelectedFilter);
const [channelSelectOption, setChannelSelectOption] = useState(ChannelSelectedFilter);
const [segmentSelectOption, setSegmentSelectOption] = useState(SegmentSelectedFilter);
const [categorySelectOption, setCategorySelectOption] = useState(CategorySelectedFilter);
  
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
  const [filteredMonthOptions, setFilteredMonthOptions] =
  useState(monthFilterOptions);
  const [yearSelectOption, setYearSelectOption] = useState(
    yearFilterOptions[parseInt(isYearFilter === getCurrentMonth()) ? 1: 0]
  );
  const [monthSelectOption, setMonthSelectOption] = useState(null);
  const [filterTriggeredOnce, setFilterTriggerOnce] = useState(false);
  const [periodText, setPeriodText] = useState(
    `Period from 01 ${isMonthFilter ? getMonthStringByNumber(isMonthFilter) : "January"} ${parseInt(isYearFilter) === getCurrentYear() ? getCurrentYear() : parseInt(isYearFilter)} until ${isMonthFilter ? 
      parseInt(isYearFilter) === getCurrentYear() && "August" === getCurrentMonth() ? formatDateString(new Date(),true):
      `${getSelectedMonthLastDate(parseInt(getCurrentYear()), parseInt(isMonthFilter))} ${getMonthStringByNumber(isMonthFilter)} ${isYearFilter}` 
      : 
      parseInt(isYearFilter) === getCurrentYear() ? 
      `${formatDateString(new Date(), true)}` : `31 December ${isYearFilter}`}`
  );

  const teamFilterOptions = teamsFilter;
  const typeFilterOptions = typeFilter;
  const productFilterOptions = productsFilterEDI;
  const channelFilterOptions = channelFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;

  //handle the filter changes

  const handleFilterChange = (value, action) => {

    handleDashboardListChange(value, action);
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "Year":
          setYearSelectOption(value);
          if(monthSelectOption){
            setPeriodText(
              `Period from 01 ${monthSelectOption?.label === undefined ?"January":monthSelectOption?.label} ${
                value.label
              } until ${
                monthSelectOption.label === getCurrentMonth() && value.value == getCurrentYear()
                ?
                formatDateString(
                    new Date(),
                    true
                  ) //today date
                : getSelectedMonthLastDate(parseInt(yearSelectOption.label),parseInt(value.value))
                
              }
                ${parseInt(value.label) == getCurrentYear() && monthSelectOption.label === getCurrentMonth() ? "" : monthSelectOption?.label || getCurrentMonth()}
                 ${ monthSelectOption.label === getCurrentMonth() && value.value == getCurrentYear() ? "" : value.value}
                `
            );
          } else {
            if (parseInt(value.label) === getCurrentYear()&& monthSelectOption === null) {
                setPeriodText(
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
    getDeployedProjectsList({});
    getUpcomingDeliveriesList({});
    getAllInUATCount({});
    setYearSelectOption(yearFilterOptions[yearFilterOptions.length-1]);
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= currentMonth
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
  };


  const handleTitleText = () => {
    let title = ""
    const name = location.pathname.split("/")[3];
    switch(name){
      case "active" : 
        title = "Active"
      break; 
      case "tobestarted" : 
        title = "To be Started"
      break; 
      case "inprogress":
        title = "In Progress"
      break; 
      case "blocked":
        title = "Blocked"
      break; 
      case "inuat":
        title = "In UAT"
      break; 
      case "cancelled":
        title = "Cancelled"
      break; 
      case "noupdate":
        title = "No Update"
      break;
      case "newrequest":
        title = "New Request"
      break;
      case "deployedprojects":
        title = "Deployed Projects"
      break; 
      case "upcomingdeliveries":
        title = "Upcoming Deliveries"
      break;
      default:
        title = name;
      break;
    }
    return title;
  }
  //calling the apis
  useEffect(() => {
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Month") 
    );
    const filteredYearOptions = yearFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Year") 
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]|| null);
    setYearSelectOption(filteredYearOptions[filteredYearOptions.length - 1]);
    window.scrollTo(0, 0);
  }, []);


  useEffect(()=>{
    setTeamSelectOption(()=> TeamSelectedFilter);
    setTypeSelectOption(()=>TypeSelectedFilter);
    setProductSelectOption(()=>ProductSelectedFilter);
    setChannelSelectOption(()=>ChannelSelectedFilter);
    setSegmentSelectOption(()=>SegmentSelectedFilter);
    setCategorySelectOption(()=>CategorySelectedFilter);
    handleDashboardQueryFiller(initalDashboardFilterQuery);
    // document.title = "EDI Dashboard List Page - Niya | CMA CGM Group"
    document.title = `${!getChannelValueFromParams?"EDI":getChannelValueFromParams} Project Dashboard List - Niya | CMA CGM Group`;
    handleURLSearchParams()
  },[])


  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }
  
  return (
    <>
    <DashboardProjectTitle
      title={`${!getChannelValueFromParams?"EDI":getChannelValueFromParams} Project ${handleTitleText()} List`}
      setFilterTriggerOnce={setFilterTriggerOnce}
      handleClearFilter={handleClearFilter}
      handleDownload={null}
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
      filterOff={false}
      type={"EDI"}
      exportOn={true}
      dashboardListFilterQuery={dashboardListFilterQuery}
    />
    <DashboardFilters
        yearFilterOptions={yearFilterOptions}
        yearSelectOption={yearSelectOption}
        monthSelectOption={monthSelectOption}
        filteredMonthOptions={filteredMonthOptions}
        teamFilterOptions={teamFilterOptions}
        teamSelectOption={teamSelectOption}
        typeFilterOptions={typeFilterOptions}
        typeSelectOption={typeSelectOption}
        productFilterOptions={productFilterOptions}
        productSelectOption={productSelectOption}
        channelFilterOptions={channelFilterOptions}
        channelSelectOption={channelSelectOption}
        segmentFilterOptions={segmentFilterOptions}
        segmentSelectOption={segmentSelectOption}
        categoryFilterOptions={categoryFilterOptions}
        categorySelectOption={categorySelectOption}
        handleFilterChange={handleFilterChange}
        getCurrentYear={getCurrentYear}
        FILTERTYPE={"EDI"}
    />
    <DashboardListTable projectListURL={(dashboardListFilterQuery,range)=>dashAPIURL(dashboardListFilterQuery,range)}/>
    </>
  )
}

export default ViewDashboardListPage