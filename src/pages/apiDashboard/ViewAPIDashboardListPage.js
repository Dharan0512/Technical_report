import React, { useEffect, useState } from 'react'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import APIDashboardFilter from '../../components/APIDashboard/APIDashboardFIlter'
import DashboardListTable from '../../components/Dashboard/DashboardListTable'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import { useApiDashboardContext } from '../../context/apiDashboardContext/apiDashboardContext'
import DashboardAPIListTable from '../../components/Dashboard/DashboardAPIListTable'
import { useLocation } from 'react-router-dom'
import { getCurrentYear,getCurrentMonth,formatDateString,getSelectedMonthLastDate } from '../../utils/formatedDates'
import DashboardFilters from '../../components/Dashboard/DashboardFilters'
import useApiDashboardFilter from '../../CustomHooks/FilterHooks/useAPIDashboardFilter'
const ViewAPIDashboardListPage = ({dashAPIURL,isPartnerHeader}) => {
  const {getProductsFilter,handleDashboardListQueryFiller,handleAPIDashboardListChange,apiDashboardFilterQuery,apiDashboardListFilterQuery} = useApiDashboardContext()
  const {
    getTeamsFilter,
    getSegmentFilter,
    getCategoryFilter,
} = useDashboardContext();
const {teamsFilter,categoryFilter,segmentFilter,productsFilter,globalFilterOptionsList,strategicAccountFilterOptionsList,moduleFilterOptionsList 

} = useApiDashboardFilter("API");
  const location = useLocation();
  const headerType = "EDI"
  const [initialQuery, setInitialQuery] = useState(true);

  const query = new URLSearchParams(location.search);
  const filterQueryString = query.get('filter');
  const checkParams = decodeURIComponent(filterQueryString).split('&');

  const getQueryValue = (queryString,key)=> {
    const params = new URLSearchParams(queryString);
    return params.get(key)
  }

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

// function transformArray(arr) {
//     return arr.map(item => {
//         // Split the string into label and value parts
//         const [label, value] = item.split('=');
//         // Return the object in the desired format
//         return { value: atob(value), label: label };
//     });
//   }
  // const globalFilterOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]
  // const strategicAccountFilterOptions = [{label:"YES",value:"Y"},{label:"NO",value:"N"}]
  // const moduleFilterOptions = [{label:"Enrichment",value:"Enrichment"},{label:"Onboarding",value:"Onboarding"}];

  const globalFilterOptions = globalFilterOptionsList;
  const strategicAccountFilterOptions = strategicAccountFilterOptionsList;
  const moduleFilterOptions = moduleFilterOptionsList;

  const isYearFilter = getQueryValue(filterQueryString,"Year");
  const isMonthFilter = getQueryValue(filterQueryString, "Month"); 
  const ModuleSelectedFilter = getMatchedTypes(transformArray(checkParams), "Module", moduleFilterOptions);
  const TeamSelectedFilter = getMatchedTypes(transformArray(checkParams), "Team", teamsFilter);
  const ProductSelectedFilter = getMatchedTypes(transformArray(checkParams), "Product", productsFilter );
  const SegmentSelectedFilter = getMatchedTypes(transformArray(checkParams), "Segment", segmentFilter );
  const CategorySelectedFilter = getMatchedTypes(transformArray(checkParams), "Category", categoryFilter );
  const GASelectedFilter = getMatchedTypes(transformArray(checkParams), "GA", globalFilterOptions);
  const SASelectedFilter = getMatchedTypes(transformArray(checkParams), "SA", strategicAccountFilterOptions);

const [teamSelectOption, setTeamSelectOption] = useState(TeamSelectedFilter);
const [moduleSelectOption, setModuleSelectOption] = useState(ModuleSelectedFilter);
const [productSelectOption, setProductSelectOption] = useState(ProductSelectedFilter);
const [segmentSelectOption, setSegmentSelectOption] = useState(SegmentSelectedFilter);
const [categorySelectOption, setCategorySelectOption] = useState(CategorySelectedFilter);
const [GASelectOption,setGASelectOption] = useState(GASelectedFilter);
const [SASelectOption,setSASelectOption] = useState(SASelectedFilter);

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
  const productFilterOptions = productsFilter;
  const segmentFilterOptions = segmentFilter;
  const categoryFilterOptions = categoryFilter;


//   function convertArrayToObject(array) {
//     return array.reduce((acc, item) => {
//         // Decode the value in case it's URL-encoded
//         const decodedValue = decodeURIComponent(item.value);
//         acc[item.label] = decodedValue; // Add label as key and value as the object property
//         return acc;
//     }, {});
// }
function getMonthStringByNumber(monthNumber) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Since the monthNumber is expected to be 1-12, subtract 1 to get the correct index
  return months[monthNumber - 1] || "Invalid month";
}
  function transformArray(arr) {
    return arr.map(item => {
        // Split the string into label and value parts
        const [label, value] = item.split('=');
        // Return the object in the desired format
        return { value: value, label: label };
    });
  }
  const handleHeaderConstants = (headerType, isPartnerHeader) => {
    let getHeaderConstant = []
    if(isPartnerHeader){
      getHeaderConstant = ["NAME","PARTNER TYPE","CATEGORY","PARTNER CODE","UO CODE","SEGMENT","GA","SA","ACTIVE",""]; 
    }else{
    switch (headerType) {
      case "EDI":{
      const EDIHeaderConstant = [
        "LEAD",
        "TYPE",
        "PRTY",
        "PRODUCT",
        "CHANNEL",
        "FORMAT",
        "PLATFORM",
        "CARRIER",
        "PARTNER",
        "TITLE",
        "TAGS",
        "REGION",
        "STATUS",
        "MILESTONE",
        "UPDATED",
        "VIEW",
      ];
        getHeaderConstant = EDIHeaderConstant;
        break;
    }
      case "Enrichment": {
        const APIEnrichmentHeaderConstant = [
          "ID",
          "LEAD",
          "PARTNER NAME",
          "PLATFORM NAME",
          "LOA SCOPE",
          "STATUS",
          "LOA DATE",
          "UPDATED AT",
          "NOTIFIED",
          "VIEW",
        ];
        getHeaderConstant = APIEnrichmentHeaderConstant;
        break; 
      }
      case "Onboarding": {
        const APIOnboadringHeaderConstant = [
          "ID",
          "TYPE",
          "CHANNEL",
          "PARTNER",
          "COUNTRY",
          "RO",
          "REQUESTED ON",
          "STATUS",
          "UPDATED AT",
          "VIEW"
      ]
        getHeaderConstant = APIOnboadringHeaderConstant;
        break; 
      }
      case "TOTALCUSTOMERS":{
        return [];
      }
      case "ENRICHMENTPLATFORM":{
        return [];
      }
      default:
        return [];
    }
    }
    return getHeaderConstant;
  }

  let initalDashboardFilterQuery = convertArrayToObject(transformArray(checkParams));

  const handleFilterChange = (value,action)=>{
    handleAPIDashboardListChange(value,action);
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
        case "Module":
          setModuleSelectOption(value);
          break;
        case "Product":
          setProductSelectOption(value);
          break;
        case "Segment":
          setSegmentSelectOption(value);
          break;
        case "Category":
          setCategorySelectOption(value);
          break;
        case "GlobalAccount":
          setGASelectOption(value)
          break;
        case "StrategicAccount":
          setSASelectOption(value)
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
        // case "Type":
        //   setTypeSelectOption(null);
        //   break;
        case "Product":
          setProductSelectOption(null);
          break;
        case "Segment":
          setSegmentSelectOption(null);
          break;
        case "Category":
          setCategorySelectOption(null);
          break;
        case "GlobalAccount":
          setGASelectOption(null);
          break;
        case "StrategicAccount":
          setSASelectOption(null);
          break;
        default:
          break;
      }
    }
  }
  const handleTitleText = () => {
    let title = ""
    const name = location.pathname.split("/")[4];
    switch(name){
      case "active" : 
        title = "Active"
      break; 
      case "tobeStarted" : 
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
      case "completed":
        title = "Completed"
        break;
      case "totalcustomer":
        title = "Total Customer"
        break;
      case "totalenrichment":
        title = "Total Enrichment"
        break;
      default:
        title = name;
      break;
    }
    return title;
  }

  useEffect(()=>{
    const filteredOptions = monthFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Month") 
    );
    const filteredYearOptions = yearFilterOptions.filter(
      (option) => parseInt(option.value) <= getQueryValue(filterQueryString,"Year") 
    );
    setMonthSelectOption(filteredOptions[filteredOptions.length - 1]|| null);
    setYearSelectOption(filteredYearOptions[filteredYearOptions.length - 1]);
    // getTeamsFilter();
    // getProductsFilter();
    // getCategoryFilter();
    // getSegmentFilter();
    window.scrollTo(0, 0);
  },[])

  
  useEffect(()=>{
    setTeamSelectOption(()=>TeamSelectedFilter);
    setProductSelectOption(()=>ProductSelectedFilter);
    setSegmentSelectOption(()=>SegmentSelectedFilter);
    setCategorySelectOption(()=>CategorySelectedFilter);
    handleDashboardListQueryFiller(initalDashboardFilterQuery);
    document.title = "API Dashboard List Page - Niya | CMA CGM Group"
  },[]);
  
  // useEffect(()=>{
  //   // if(initialQuery){
  //     dashAPIURL(initalDashboardFilterQuery,"0-24");
  //   // }else if(apiDashboardListFilterQuery !== null){
  //     // dashAPIURL(apiDashboardListFilterQuery,"0-24");
  //   // }
  //   setTimeout(()=>{
  //     initalDashboardFilterQuery = null;
  //     setInitialQuery(false)
  //   },0)
  //   },[])
  return (
    <>
      <DashboardTitle
        // title={`API Dashboard List Page`}
        title={`API ${handleTitleText()} List Page`}
        pngLoader={false}
        filterOff={false}
        handleDownload={null}
        periodText={periodText}
      />
      <DashboardFilters
      yearFilterOptions={yearFilterOptions}
      yearSelectOption={yearSelectOption}
      monthSelectOption={monthSelectOption}
      filteredMonthOptions={filteredMonthOptions}
      teamFilterOptions={teamFilterOptions}
      teamSelectOption={teamSelectOption}
      moduleFilterOptions={moduleFilterOptions}
      moduleSelectOption={moduleSelectOption}
      // typeFilterOptions={typeFilterOptions}
      // typeSelectOption={typeSelectOption}
      productFilterOptions={productFilterOptions}
      productSelectOption={productSelectOption}
      segmentFilterOptions={segmentFilterOptions}
      segmentSelectOption={segmentSelectOption}
      categoryFilterOptions={categoryFilterOptions}
      categorySelectOption={categorySelectOption}
      GAFilterOptions={globalFilterOptions}
      GASelectOption={GASelectOption}
      SAFilterOptions={strategicAccountFilterOptions}
      SASelectOption={SASelectOption}
      handleFilterChange={handleFilterChange}
      getCurrentYear={getCurrentYear}
      FILTERTYPE={"API"}
      />
      <DashboardAPIListTable
        projectListURL={(query, rangeValue) => {dashAPIURL(query, rangeValue)}}
        tableType={isPartnerHeader ? "Partner" : initalDashboardFilterQuery?.Module}
        headerConstant={handleHeaderConstants(initalDashboardFilterQuery?.Module,isPartnerHeader)}
      />
    </>
  )
}

export default ViewAPIDashboardListPage