import React,{useEffect,useState} from 'react'
import { Card,Col,Row } from 'react-bootstrap'
import PartnerFilter from '../../components/Partners/PartnerFilter';
import Select from "react-select";
import makeAnimated from "react-select/animated"
import OnboardingTable from '../../components/CustomerOnboarding/OnboardingTable';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import { compareDates, formatDate, getNextDate, getPreviousDate } from '../../utils/formatedDates';
import DatePicker from 'react-date-picker';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import InputTypeFilter from '../../components/Common/Filters/InputTypeFilter';
import { getUserId } from '../../components/Common/utils/localStorage';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';
import { IconSortAscending, IconSortDescending } from '@tabler/icons-react';
import _ from 'lodash';
const CustomerOnboarding = () => {
  const {displayAllOnboardingRequest,
        handleOnboardingQueryChange,
        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        onboardingPartnerFilterSuggestionsList,
        isOnboardingPartnerLoading,
        isOnboardingFilterLoading,
        partnerTypeFilterSuggestionsList,
        countryFilterSuggestionsList,
        eComROFilterSuggestionsList,
        onboardingStatusFilterSuggestionsList,
        onboardingFilterQuery,
      } = useBoardingContext();

  const {
    teamsList,
    getEnrichmentTeams,
    isLoading,
  } = useEnrichmentContext();

  const animatedComponents = makeAnimated();
  // const {    handleDashboardQueryClear } = useDashboardContext()
  const debouceGetOnboardingPartnersFilterList = _.debounce(getOnboardingPartnersFilterList, 500);
  const teamsIdFilterOptions = teamsList.map(item => {return {value: item.id,label: item.name}}); 
  const partnerFilterOptions = onboardingPartnerFilterSuggestionsList?.map((id)=>{return {value:id?.partnerCode || "", label:id.name}})
  const partnerTypeFilterOptions = partnerTypeFilterSuggestionsList?.map((id)=>{return {value:id.id,label:id.name}})
  const countryFilterOptions = countryFilterSuggestionsList?.map((id)=>{return {value:id.countryCode, label:id.countryName}});
  const eComRoFilterOptions = eComROFilterSuggestionsList?.map((id)=>{return {value:id.ro,label:id.ro}})
  const onboardingStatusFilterOptions = onboardingStatusFilterSuggestionsList?.map((id)=>{return {value:id.id, label:id.name}})
  
  // const partnerFilter = [];
  // const categoriesFilter = [];
  // const segmentFilter = [];
  //set default options
  // const activeFilter = [
  //   {value:"Y",label:"Yes"},
  //   {value:"N",label:"No"},
  // ]
  // //GA
  // const GlobalScope = [
  //   {value:"Y",label:"Yes"},
  //   {value:"N",label:"No"},
  // ]
  // const partnerType =[
  //   {value:"C",label:"Customer"},
  //   {value:"P",label:"Partner"},
  // ]

    // local state management

    const [uoCodeSelectOption,setuoCodeSelectOption] = useState([])
    const [activeSelectOption,setActiveOption] = useState([])
    
  const SortByData = [
    { value: "C", label: "Customer" },
    { value: "D", label: "Date" },
  ];
    
  const [teamSelectOption,setTeamSelectOption] = useState([])
  const [partnerSelectOption,setPartnerSelectOption] = useState([])
  const [partnerTypeSelectOption,setPartnerTypeSelectOption] = useState([])
  const [countrySelectOption, setCountrySelectOption] = useState([])
  const [ecomRoSelectOption, setEcomRoSelectOption] = useState([])
  const [onboardStatusFilterOptions, setOnboardStatusFilterOptions] = useState([])
  const [selected,setSelected] = useState(false)
  const [valueFrom, onChangeFrom] = useState(new Date());
  const [valueTo, onChangeTo] = useState(new Date());
  const today = new Date()
  const todayDate = today.toISOString().slice(0, 10);
   const [selectedSortBy ,setSelectedSortBy] = useState(SortByData[1]);
  const lastDayOfCurrentYear = getPreviousDate(null, "CurrentYearOfLastDay");

  const [sortByIconDesc, setSortByIconDesc] = useState(true);
  const [sortByIconAsc, setSortByIconAsc] = useState(false);
  const [selectedSortIcon, setSelectedSortIcon] = useState([
    sortByIconAsc,
    sortByIconDesc,
  ]);
  // const lastDayofNextYear = getNextDate(null, "NextYearOfLastDay");

  const handleFilterChange = (value, action)=>{
    if(action.name === "PartnerName" && action.action === 'select-option'){
      handleOnboardingQueryChange(action, {label:value.label, value:value.label});
    }else{
      handleOnboardingQueryChange(action, value);
    }
    if(action.action === 'select-option' || action.action === "remove-value"){
      localStorage.setItem(`onboard-${action.name}`, JSON.stringify(value));
      switch(action.name){
        case "Team":
          setTeamSelectOption(value)
          return;
        case "PartnerName":
          setPartnerSelectOption(value)
          return;
        case "PartnerTypeId":
          setPartnerTypeSelectOption(value)
          return;
        case "CountryId":
          setCountrySelectOption(value)
          return;
        case "EcommerceRO":
          setEcomRoSelectOption(value)
          return;
        case "StatusId":
          setOnboardStatusFilterOptions(value)
          return;
        case "Active":
          setActiveOption(value)
          return;
        case "sortDate":
          return;
        case "sort":
          return
      }
    }else if(action.action=== "clear"){
      localStorage.removeItem(`onboard-${action.name}`);
       switch(action.name){
        case "Team":
          setTeamSelectOption(null)
          break;
        case "PartnerName":
          setPartnerSelectOption(null)
          break;
        case "PartnerTypeId":
          setPartnerTypeSelectOption(null)
          return;
        case "CountryId":
          setCountrySelectOption(null)
          break;
        case "EcommerceRO":
          setEcomRoSelectOption(null)
          break;
        case "StatusId":
          setOnboardStatusFilterOptions(null)
          break;
        case "Active":
          setActiveOption(null)
          break;
        case "sortDate":
          return;
        case "sort":
          return

       }
    }
  }
  const handleInputChange = (value, meta) => {
    if (value.length >= 3) {
      // getOnboardingPartnersFilterList({value})
      debouceGetOnboardingPartnersFilterList({value})
    }
  }

  const sortDateDefault = [
    { value: getPreviousDate(6, "month"), label: "Last 6 months" },
    { value: getPreviousDate(1, "year"), label: "Last 1 year" },
    {
      value: getPreviousDate(null, "CurrentYearOfFirstDay"),
      label: "Current year",
    },
    { value: "e", label: "Custom Date" },
  ];
  // Data handle request
  const handleFromDateInput = (e)=>{
    onChangeFrom(e)
    const date = formatDate(e)
    handleFilterChange({value: date, label: "fromDate" },{name: "fromDate",action: "select-option" })
    // console.log('e date',e)
  }

  const handleToDateInput = (e) => {
    const date = formatDate(e)
    onChangeTo(e);
    handleFilterChange({value: date, label: "toDate" },{name: "toDate",action: "select-option" })
  };

  // date options
    const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap", /* Prevent text from wrapping */
      overflow: "hidden", /* Hide overflow text */
      textOverflow: "ellipsis",
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 10,
      transition: "background-color 0.3s ease"
    }),
    placeholder: (provided) => ({
    ...provided,
    fontSize: "15px",
    fontWeight: 200,
  }),
      control: (provided) => ({
      ...provided,
      minHeight: '45px', // Increase the height by 5px (default is 40px)
    }),
  };
  const handleSortDateChange = (newValue, type) => {
    if (type.action === "clear" || newValue.label !== "Custom Date") {
      setSelected(false);
    } else {
      setSelected(true);
    }
    if (newValue?.label !== "Custom Date") {

    if (type.action !== "clear") {
        if (["Last 6 months", "Last 1 year", "Current year"].includes(newValue.label)) {
            // handleFilterChange({
            //     value: type.action === "clear" ? "" : newValue.value,
            //     type: "fromDate",
            // });
            handleFilterChange({value:newValue.value,label:"fromDate"},{action:"select-option",name:"fromDate"})
            handleFilterChange({value:newValue.label === "Current year" ? lastDayOfCurrentYear : todayDate,label:"toDate"},{action:"select-option",name:"toDate"})
        }
        if (newValue.label === "toDate" && compareDates(newValue.value, valueFrom)) {
               // InfoAlert("Info", "To Date should be greater than From Date");
           } else {
               if (newValue.label === "fromDate") {
                   // handleFilterChange({
                   //     value: newValue.value,
                   //     type: "fromDate",
                   // });
                   handleFilterChange({value:newValue.value,label:"fromDate"},{action:"select-option",name:"fromDate"})
               }
               if (newValue.label === "toDate") {
                   handleFilterChange({value:newValue.value,label:"fromDate"},{action:"select-option",name:"toDate"})
               }
           }
    }else{
      handleFilterChange({value:null,label:"fromDate"},{action:"clear",name:"fromDate"})
      handleFilterChange({value:null,label:"toDate"},{action:"clear",name:"toDate"})
    }
    }
  };
  
    const handleSortBy = (newValue, type) => {
    if (type.action === "clear") {
      setSortByIconDesc(false);
      setSortByIconAsc(false);
      handleFilterChange(newValue, type);
      localStorage.removeItem("onboard-SortBy")
      setSelectedSortBy([])
      // handleChange(newValue,{action: "clear",name: "sort"})
    }
    // console.log("sortBy type", type);
    if (type.action === "select-option") {
      localStorage.setItem("onboard-SortBy",JSON.stringify(newValue))
      setSelectedSortBy(newValue);
      handleFilterChange(newValue, type);
    }
  };

    const handleSortIconAsc = (newValue, type) => {
    if(sortByIconAsc === false){
    setSortByIconAsc(!sortByIconAsc);
    if (!sortByIconAsc) {
        handleFilterChange(newValue, {...type, action: "select-option"});
    } else {
        handleFilterChange(newValue, { action: "clear", name: "sort" });
    }
    setSortByIconDesc(false);
    }
  };


  const handleSortIconDesc = (newValue, type) => {
    // console.log("newValue", newValue);
    if(sortByIconDesc === false){
      setSortByIconDesc(!sortByIconDesc);
      setSelectedSortIcon([false, true]);
      if (!sortByIconDesc) {
        handleFilterChange(newValue, {...type, action: "select-option"});
      } else {
        handleFilterChange(newValue, { action: "clear", name: "sort" });
      }
      setSortByIconAsc(false);
    }
  };


  useEffect(()=>{
  window.addEventListener('beforeunload', clearLocalStorage);
  const storedStatus = JSON.parse(localStorage.getItem('onboard-StatusId'));
  const storedTeam = JSON.parse(localStorage.getItem('onboard-Team'));
  const storedPartner = JSON.parse(localStorage.getItem("onboard-PartnerName"));
  const storedPartnerType = JSON.parse(localStorage.getItem("onboard-PartnerTypeId"))
  const storedCountry = JSON.parse(localStorage.getItem("onboard-CountryId"))
  const storedEcomRo = JSON.parse(localStorage.getItem("onboard-EcommerceRO"))
  const storedSortBy = JSON.parse(localStorage.getItem("onboard-SortBy"));
  const storedSort = JSON.parse(localStorage.getItem("onboard-sort"));
  // const storedFilterBy = JSON.parse(localStorage.getItem("selectedByFilter"));
  const storedFromDate = JSON.parse(localStorage.getItem("onboard-fromDate"));
  const storedToDate = JSON.parse(localStorage.getItem("onboard-toDate"));

  if(storedStatus){
    setOnboardStatusFilterOptions(storedStatus);
  }
  if(storedTeam){
    setTeamSelectOption(storedTeam)
  }
  if(storedPartner){
    setPartnerSelectOption(storedPartner);
  }
  if(storedPartnerType){
    setPartnerTypeSelectOption(storedPartnerType);
  }
  if(storedCountry){
    setCountrySelectOption(storedCountry)
  }
  if(storedEcomRo){
    setEcomRoSelectOption(storedEcomRo)
  }
  // if(storedFilterBy){
  //   setSelectedByFilter(storedFilterBy)
  // }
  if(storedSortBy){
    setSelectedSortBy(storedSortBy)
  }
  if(storedFromDate){
    onChangeFrom(storedFromDate)
  }
  if(storedToDate){
    onChangeTo(storedToDate)
  }

  return () => {
      window.removeEventListener('beforeunload', clearLocalStorage);
  };
},[])


  useEffect(()=>{
    //get team filter from enrichment
      getEnrichmentTeams()
      getCountryFilterList()
      getEcomROFilterList()
      getOnboardingStatusFilterList()
      // getOnboardingPartnersFilterList()
      getOnboardingPartnersTypeFilterList()
      document.title = "Manage Onboarding - Niya | CMA CGM Group"
  },[])
  useEffect(()=>{
    displayAllOnboardingRequest({userId:getUserId(),...onboardingFilterQuery});
  },[onboardingFilterQuery])

  useEffect(()=>{
    return()=>{
      debouceGetOnboardingPartnersFilterList.cancel()
    }
  },[])

  const clearLocalStorage = () =>{
  localStorage.removeItem('onboard-StatusId')
  localStorage.removeItem('onboard-Team')
  localStorage.removeItem("onboard-PartnerName")
  localStorage.removeItem("onboard-PartnerTypeId")
  localStorage.removeItem("onboard-CountryId")
  localStorage.removeItem("onboard-EcommerceRO")
  localStorage.removeItem("onboard-SortBy")
  localStorage.removeItem("onboard-sort")
  // const storedFilterBy = JSON.parse(ocalStorage.getItem("selectedByFilter"));
  localStorage.removeItem("onboard-fromDate")
  localStorage.removeItem("onboard-toDate")
    // setSelectedPlatform(null)
  }
  return (
    <>
    <Card className='mb-5 mt-3 px-3 pt-3 pb-3'>
      <Row>
        <Col>Team</Col>
        <Col>Partner</Col>
        <Col>PartnerType</Col>
        <Col>Country</Col>
        <Col>ECommerce RO</Col>
        <Col>Status</Col>
        <Col>Req on Period</Col>
        {selected && (
          <>
          <Col>From Date</Col>
          <Col>To Date</Col>
          </>
        )}
        <Col>Sort</Col>
        <Col xs={2} style={{ display: "inline-block", width: "3%" }}></Col>
      </Row>
        <Row className="mt-1">
           <Col>
              <PartnerFilter
                placeholder={"Team"} 
                name={"Team"}
                filterOptions={teamsIdFilterOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={teamSelectOption}
                isDropdownIndicator={true}
                isMulti={true}
                isSearchable={true}
                isLoading={isLoading}
              />
            </Col>
            <Col>
              <InputTypeFilter
                placeholder={"PartnerName"} 
                name={"PartnerName"}
                filterOptions={partnerFilterOptions}
                handleInputChange={handleInputChange} 
                handleFilterChange={handleFilterChange}
                selectedOption={partnerSelectOption}
                isSearchable={true}
                isDropdownIndicator={true}
                isLoading={isOnboardingPartnerLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"PartnerType"} 
                name={"PartnerTypeId"}
                filterOptions={partnerTypeFilterOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={partnerTypeSelectOption}
                isDropdownIndicator={true}
                // isMulti={true}
                isSearchable={true}
                isLoading={isOnboardingFilterLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Country"} 
                name={"CountryId"} 
                filterOptions={countryFilterOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={countrySelectOption}
                isSearchable={true}
                isDropdownIndicator={true}
                isLoading={isOnboardingFilterLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"ECommerce RO"} 
                name={"EcommerceRO"} 
                filterOptions={eComRoFilterOptions}
                handleFilterChange={handleFilterChange}
                selectedOption={ecomRoSelectOption}
                // isMulti={true}
                isSearchable={true}
                isDropdownIndicator={true}
                isLoading={isOnboardingFilterLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Status"} 
                filterOptions={onboardingStatusFilterOptions}
                name={"StatusId"}
                handleFilterChange={handleFilterChange}
                selectedOption={onboardStatusFilterOptions}
                isDropdownIndicator={true}
                isMulti={true}
                isSearchable={true}
                isLoading={isOnboardingFilterLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Req on period"} 
                filterOptions={sortDateDefault}
                name={"SelectDate"}
                handleFilterChange={handleSortDateChange}
                // selectedOption={selected}
              />
            </Col>
               {selected && (
              <>
              <Col>
                <DatePicker
                  name="sortDate" 
                  className="form-control"
                  onChange={(date)=>handleFromDateInput(date)}
                  value={valueFrom}
                  clearIcon={null}
                  required={true}
                  showNavigation={true}
                  format="dd-MM-yyyy"
                  dayPlaceholder="DD"
                  monthPlaceholder="MM"
                  yearPlaceholder="YYYY"
                  locale="en"
                  calendarClassName={"custom-calender"}
                />
              </Col>
              <Col>
               <DatePicker
                name="sortDate"
                className={"form-control"}
                onChange={(date)=> handleToDateInput(date)}
                value={valueTo}
                clearIcon={null}
                required={true}
                showNavigation={true}
                format="dd-MM-yyyy"
                dayPlaceholder="DD"
                monthPlaceholder="MM"
                yearPlaceholder="YYYY"
                locale="en"
                calendarClassName={"custom-calendar"}
              />
              </Col>
              </>
            )}
            <Col>
            <Select
              defaultValue={selectedSortBy}
              onChange={(newValue, type) => handleSortBy(newValue, type)}
              options={SortByData}
              placeholder={"sortby.."}
              name="SortBy"
              isSearchable={false}
              styles={customStyles}
              value={selectedSortBy}
              components={animatedComponents}
            />
            </Col>
          
             <Col xs={2} style={{ display: "inline-block", width: "3%" }}>
          <div className="d-inline-flex flex-column ">
            {sortByIconAsc === false && sortByIconDesc === false ? (
              <>
                <i>
                  <IconSortAscending
                    size={20}
                    color={sortByIconAsc ? "#18248F" : "grey"}
                    className="filter-sortIcon disabled"
                    name="asc"
                  />
                </i>
                <i>
                  <IconSortDescending
                    color={sortByIconDesc ? "#18248F" : "grey"}
                    size={20}
                    className={`filter-sortIcon disabled`}
                    name="des"
                  />
                </i>
              </>
            ) : (
              <>
                <i>
                  <IconSortAscending
                    size={20}
                    color={sortByIconAsc ? "#18248F" : "grey"}
                    className="filter-sortIcon"
                    name="asc"
                    onClick={() =>
                      handleSortIconAsc(
                        { value: "asc", label: "asc" },
                        { name: "sort" }
                      )
                    }
                  />
                </i>
                <i>
                  <IconSortDescending
                    color={sortByIconDesc ? "#18248F" : "grey"}
                    size={20}
                    className={`filter-sortIcon`}
                    onClick={() =>
                      handleSortIconDesc(
                        { value: "desc", label: "desc" },
                        { name: "sort" }
                      )
                    }
                    name="des"
                  />
                </i>
              </>
            )}
          </div>
        </Col>
           
            </Row>
    </Card>
    <OnboardingTable/>
    </>
  )
}

export default CustomerOnboarding