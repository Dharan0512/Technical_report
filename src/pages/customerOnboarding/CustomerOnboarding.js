import React,{useEffect,useState} from 'react'
import { Card,Col,Row } from 'react-bootstrap'
import PartnerFilter from '../../components/Partners/PartnerFilter'
import OnboardingTable from '../../components/CustomerOnboarding/OnboardingTable';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import { compareDates, formatDate, getNextDate, getPreviousDate } from '../../utils/formatedDates';
import DatePicker from 'react-date-picker';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import InputTypeFilter from '../../components/Common/Filters/InputTypeFilter';
import { getUserId } from '../../components/Common/utils/localStorage';
import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext';

const CustomerOnboarding = () => {
  const {displayAllOnboardingRequest,
        handleOnboardingQueryChange,
        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        onboardingPartnerFilterSuggestionsList,
        partnerTypeFilterSuggestionsList,
        countryFilterSuggestionsList,
        eComROFilterSuggestionsList,
        onboardingStatusFilterSuggestionsList,
        onboardingFilterQuery,
      } = useBoardingContext();

  const {
    teamsList,
    getEnrichmentTeams,
  } = useEnrichmentContext();

  // const {    handleDashboardQueryClear } = useDashboardContext()

  const teamsIdFilterOptions = teamsList.map(item => {return {value: item.id,label: item.name}}); 
  const partnerFilterOptions = onboardingPartnerFilterSuggestionsList?.map((id)=>{return {value:id?.partnerCode || "", label:id.name}})
  const partnerTypeFilterOptions = partnerTypeFilterSuggestionsList?.map((id)=>{return {value:id.id,label:id.name}})
  const countryFilterOptions = countryFilterSuggestionsList?.map((id)=>{return {value:id.countryCode, label:id.countryName}});
  const eComRoFilterOptions = eComROFilterSuggestionsList?.map((id)=>{return {value:id.roCode,label:id.ro}})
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
  const lastDayOfCurrentYear = getPreviousDate(null, "CurrentYearOfLastDay");
  // const lastDayofNextYear = getNextDate(null, "NextYearOfLastDay");

  const handleFilterChange = (value, action)=>{
    console.log("value",value,action);
    if(action.name === "PartnerName" && action.action === 'select-option' || action.action === "remove-value"){
      handleOnboardingQueryChange(action, {label:value.label, value:value.label});
    }else{
      handleOnboardingQueryChange(action, value);
    }
    if(action.action === 'select-option' || action.action === "remove-value"){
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
      }
    }else if(action.action=== "clear"){
       switch(action.name){
        case "Team":
          setTeamSelectOption(null)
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

       }
    }
  }
  const handleInputChange = (value, meta) => {
    if (value.length > 3) {
      getOnboardingPartnersFilterList({value})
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


  useEffect(()=>{
    //get team filter from enrichment
      getEnrichmentTeams()
      getCountryFilterList()
      getEcomROFilterList()
      getOnboardingStatusFilterList()
      // getOnboardingPartnersFilterList()
      getOnboardingPartnersTypeFilterList()
  },[])
  useEffect(()=>{
    displayAllOnboardingRequest({userId:getUserId(),...onboardingFilterQuery})
  },[onboardingFilterQuery])

  return (
    <>
    <Card className='mb-5 mt-3 px-3 pt-3 pb-3'>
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
                isDropdownIndicator = {true}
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
              <Col className='mt-2'>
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
              <Col className='mt-2'>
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
            </Row>
    </Card>
    <OnboardingTable/>
    </>
  )
}

export default CustomerOnboarding