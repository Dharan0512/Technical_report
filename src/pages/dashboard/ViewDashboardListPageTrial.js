import React,{useEffect,useRef,useState} from 'react'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import DashboardFilters from '../../components/Dashboard/DashboardFilters'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import { formatDateString,getCurrentMonth,getCurrentYear,getSelectedMonthLastDate } from '../../utils/formatedDates'
import download from 'downloadjs'
import html2canvas from 'html2canvas'
import DashboardListTable from '../../components/Dashboard/DashboardListTable'
import { useLocation,useNavigate } from 'react-router-dom'
import OopsPage from "../../utils/OopsPage.js"
const ViewDashboardListPage = ({dashAPIURL}) => {
  const location = useLocation();
  const navigate = useNavigate();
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
    getProductsFilter,
    getTeamsFilter,
    getTypeFilter,
    getChannelFilter,
    getSegmentFilter,
    getCategoryFilter,
    teamsFilter,
    productsFilter,
    typeFilter,
    channelFilter,
    segmentFilter,
    categoryFilter,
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

  const captureRef = useRef(null);
  const [pngLoader, setPngLoader] = useState(false);
  const [initialQuery, setInitialQuery] = useState(true);

  function getQueryValue(queryString,key){
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }
  const query = new URLSearchParams(location.search);
  const filterQueryString = query.get('filter');

  const checkParams = filterQueryString.split('&');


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
    const ProductSelectedFilter = getMatchedTypes(transformArray(checkParams), "Product", productsFilter );
    const ChannelSelectedFilter = getMatchedTypes(transformArray(checkParams), "Channel", channelFilter );
    const SegmentSelectedFilter = getMatchedTypes(transformArray(checkParams), "Segment", segmentFilter );
    const CategorySelectedFilter = getMatchedTypes(transformArray(checkParams), "Category", categoryFilter );
    let initalDashboardFilterQuery = convertArrayToObject(transformArray(checkParams));

  // const [periodText, setPeriodText] = useState(
  //   `Period from 01 ${isMonthFilter ?getMonthStringByNumber(isMonthFilter):"January"} ${getCurrentYear()} until ${isMonthFilter ?  
  //     ${getSelectedMonthLastDate(parseInt(getCurrentYear()),parseInt(isMonthFilter))} ${getMonthStringByNumber(isMonthFilter)} ${isYearFilter}

  //     :`December ${getCurrentYear()}`}`
  // );

//   const [periodText, setPeriodText] = useState(
//   `Period from 01 ${isMonthFilter ? getMonthStringByNumber(isMonthFilter) : "January"} ${parseInt(isYearFilter) === getCurrentYear()?getCurrentYear():parseInt(isYearFilter)} until ${isMonthFilter ?  
//     `${getSelectedMonthLastDate(parseInt(getCurrentYear()), parseInt(isMonthFilter))} ${getMonthStringByNumber(isMonthFilter)} ${isYearFilter}` 
//     : parseInt(isYearFilter) === getCurrentYear() ?  ${formatDateString(
//       new Date(),
//       true
//     )}` :  `December ${getCurrentYear()}`}`
// );




const [teamSelectOption, setTeamSelectOption] = useState( TeamSelectedFilter);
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
  const productFilterOptions = productsFilter;
  const channelFilterOptions = channelFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;

  const applyFilter = (newFilters,isClear) => {
    // Create a URLSearchParams object from the current location
    const searchParams = new URLSearchParams(location.search);
    //remove the existing filter
    searchParams.delete("filter");
    // Loop through the new filter keys and set them in the URL params
    Object.keys(newFilters).forEach((key) => {
      if (newFilters[key]) {
        searchParams.set(key, newFilters[key]); // Add filter if it has a value
      } else if(isClear){
        
        searchParams.delete(key); 
      }
    });

    // Use navigate to push the updated URL with the new query params
    navigate({
      pathname: location.pathname,        // Keep the same path
      search: `?filter=${decodeURIComponent(searchParams.toString())}` // Append the updated search string
    }, { replace: true });
  };

  const removeFilter = (removeValue) =>{
    const searchParams = new URLSearchParams(location.search);

    searchParams.delete(removeValue);

    navigate({
      pathname: location.pathname,        // Keep the same path
      search: `?${searchParams.toString()}` // Append the updated search string
    }, { replace: true });
  }
  //handle the filter changes
  const handleFilterChange = (value, action) => {
    handleDashboardListChange(value, action);
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "Year":
          setYearSelectOption(value);
          applyFilter({"Year":value?.value});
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
          applyFilter({"Month":value?.value})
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
          const teamValues = value.map(item => item.value).join(',');
          applyFilter({"Team":teamValues})
          setTeamSelectOption(value);
          break;
        case "Type":
          const typeValues = value.map(item => item.value).join(',');
          applyFilter({"Type":typeValues})
          setTypeSelectOption(value);
          break;
        case "Product":
          const productValues = value.map(item => item.value).join(',');
          applyFilter({"Product":productValues})
          setProductSelectOption(value);
          break;
        case "Channel":
          const channelValues = value.map(item => item.value).join(',');
          applyFilter({"Channel":channelValues})
          setChannelSelectOption(value);
          break;
        case "Segment":
          const segmentValues = value.map(item => item.value).join(',');
          applyFilter({"Segment":segmentValues})
          setSegmentSelectOption(value);
          break;
        case "Category":
          const categoryValues = value.map(item => item.value).join(',');
          applyFilter({"Category":categoryValues})
          setCategorySelectOption(value);
          break;
        default:
          break;
      }
    } else if (action.action === "clear") {
      removeFilter({Year:2024})
      switch (action.name) {
        case "Year":
          setYearSelectOption(null);
          break;
        case "Month":
          applyFilter({"Month":null},true)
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
          applyFilter({"Team":null},true)
          setTeamSelectOption(null);
          break;
        case "Type":
          applyFilter({"Type":null},true)
          setTypeSelectOption(null);
          break;
        case "Product":
          applyFilter({"Product":null},true)
          setProductSelectOption(null);
          break;
        case "Channel":
          applyFilter({"Channel":null},true)
          setChannelSelectOption(null);
          break;
        case "Segment":
          applyFilter({"Segment":null},true)
          setSegmentSelectOption(null);
          break;
        case "Category":
          applyFilter({"Category":null},true)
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
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]);
  };


  const handleTitleText = () => {
    let title = ""
    const name = location.pathname.split("/")[3];
    switch(name){
      case "backlog" : 
        title = "Backlog"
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
useEffect(() => {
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
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-indexed
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Month") 
    );
    const filteredYearOptions = yearFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Year") 
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]|| null);
    setYearSelectOption(filteredYearOptions[filteredYearOptions.length - 1]);
    // handleFilterChange(
    //   { value: getQueryValue(atob(filterQueryString),"Year"), label: getQueryValue(atob(filterQueryString), "Year") },
    //   { action: "select-option", name: "Year" }
    // );
    // handleFilterChange(filteredOptions[filteredOptions.length - 1], {
    //   action: "select-option",
    //   name: "Month",
    // });
    getTeamsFilter();
    getProductsFilter();
    getTypeFilter();
    getChannelFilter();
    getSegmentFilter();
    getCategoryFilter();
    window.scrollTo(0, 0);
  }, []);

  // useEffect(()=>{
  //   dashAPIURL(dashboardFilterQuery,"0-24");
  // },[dashboardFilterQuery])

  useEffect(()=>{
    setTeamSelectOption(()=> TeamSelectedFilter);
    setTypeSelectOption(()=>TypeSelectedFilter);
    setProductSelectOption(()=>ProductSelectedFilter);
    setChannelSelectOption(()=>ChannelSelectedFilter);
    setSegmentSelectOption(()=>SegmentSelectedFilter);
    setCategorySelectOption(()=>CategorySelectedFilter);
    handleDashboardQueryFiller(initalDashboardFilterQuery);
  },[teamsFilter])

  useEffect(()=>{
    if(initialQuery){
      dashAPIURL(initalDashboardFilterQuery,"0-24");
    }else{
      dashAPIURL(dashboardListFilterQuery,"0-24");
    }
    setTimeout(()=>{
      initalDashboardFilterQuery = null;
      setInitialQuery(false)
    },0)
    
  },[dashboardListFilterQuery])

  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }
  
  return (
    <>
    <DashboardTitle
      title={`EDI ${handleTitleText()} List Page`}
      setFilterTriggerOnce={setFilterTriggerOnce}
      handleClearFilter={handleClearFilter}
      handleDownload={null}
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
    />
    <DashboardListTable projectListURL={(dashboardListFilterQuery,range)=>dashAPIURL(dashboardListFilterQuery,range)}/>
    </>
  )
}

export default ViewDashboardListPage