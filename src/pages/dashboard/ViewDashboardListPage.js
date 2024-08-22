import React,{useEffect,useRef,useState} from 'react'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import DashboardFilters from '../../components/Dashboard/DashboardFilters'
import DashboardTitle from '../../components/Dashboard/DashboardTitle'
import { formatDateString,getCurrentMonth,getCurrentYear,getSelectedMonthLastDate } from '../../utils/formatedDates'
import download from 'downloadjs'
import html2canvas from 'html2canvas'
import DashboardListTable from '../../components/Dashboard/DashboardListTable'
import { useLocation } from 'react-router-dom'

const ViewDashboardListPage = ({dashAPIURL}) => {
  const location = useLocation();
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
    handleDashboardListChange
  } = useDashboardContext();

  const captureRef = useRef(null);
  const [pngLoader, setPngLoader] = useState(false);

  const handleDownload = async () => {
    const element = captureRef.current;

    setPngLoader(true);
    // Capture the element using html2canvas
    await html2canvas(element, {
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
              `Period from 01 ${getCurrentMonth()} ${getCurrentYear()} until ${formatDateString(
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


  const getTodayDate = formatDateString(new Date());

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

  useEffect(()=>{
    console.log("dashboardFilterQuery",dashboardFilterQuery)
    dashAPIURL(dashboardFilterQuery,"0-24");
  },[dashboardFilterQuery])

  return (
    <>
    <DashboardTitle
      title={"EDI Dashboard List Page"}
      setFilterTriggerOnce={setFilterTriggerOnce}
      handleClearFilter={handleClearFilter}
      handleDownload={()=>handleDownload()}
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
    <DashboardListTable projectListURL={(dashboardFilterQuery,range)=>dashAPIURL(dashboardFilterQuery,range)}/>
    </>
  )
}

export default ViewDashboardListPage