import React, { useEffect, useState} from "react";
import Select from "react-select";
import { Container, Row, Col, Card } from "react-bootstrap";
import { IconSortAscending, IconSortDescending } from "@tabler/icons-react";
import DatePicker from "react-date-picker";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  compareDates,
  formatDate,
  getNextDate,
  getPreviousDate,
} from "../../utils/formatedDates";
import { InfoAlert } from "../Common/Alert";

const EnrichmentFilter = () => {
    const {
    handleChangeFilter,
    isProjectFilterLoading,
    projectFilterPartner,
    ProjectSearchFilter,
    loaScopeFilterOption,
    statusFilterOption,
    enrichmentFilterListOption,
    teamFilterOption,
    enrichmentListQuery
  } = useEnrichmentContext();
  const today = new Date();
  const [valueFrom, onChangeFrom] = useState(new Date());
  const [valueTo, onChangeTo] = useState(new Date());
  const [showToDate, setShowToDate] = useState(true);
  const todayDate = today.toISOString().slice(0, 10);
  const lastDayOfCurrentYear = getPreviousDate(null, "CurrentYearOfLastDay");
  const lastDayofNextYear = getNextDate(null, "NextYearOfLastDay");
  const [selected, setSelected] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [getLastSixMonth, setGetPreviousDateState] = useState(getPreviousDate(6, "month"));
  const [getNextSixMonth, setGetNextDateState] = useState(getNextDate(6, "month"));
  const defaultOption = { value: "", label: "-" };
  const enrichmentTeams = teamFilterOption.map((id) => ({
      value: id.id,
      label: id.name,
      // order: id.order,
    }))
  const statusDefault = [
    { value: 10, label: "To be Validated" },
    { value: 20, label: "In-Progress" },
    { value: 25, label: "On-Hold" },
  ];

  const SortByData = [
    { value: "C", label: "Customer" },
    { value: "P", label: "Platform" },
    { value: "D", label: "Date" },
  ];

  const sortDateDefault = [
    // { value: getLastSixMonth, label: "Last 6 months" },
    // { value: getNextSixMonth, label: "Next 6 months" },
    { value: getPreviousDate(6, "month"), label: "Last 6 months" },
    { value: getPreviousDate(1, "year"), label: "Last 1 year" },
    // { value: getNextDate(6, "month"), label: "Next 6 months" },
    // { value: getNextDate(12, "month"), label: "Next 12 months" },
    // { value: getNextDate(null, "NextYearOfFirstDay"), label: "Next 1 year" },
    {
      value: getPreviousDate(null, "CurrentYearOfFirstDay"),
      label: "Current year",
    },
    { value: "e", label: "Custom Date" },
  ];


  //   const {ProjectSearchFilter} = useRoadmapContext()
  const [sortByIconDesc, setSortByIconDesc] = useState(true);
  const [sortByIconAsc, setSortByIconAsc] = useState(false);
  const [selectedSortIcon, setSelectedSortIcon] = useState([
    sortByIconAsc,
    sortByIconDesc,
  ]);

  // add state to remain the value:
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [selectedPartner,setSelectedPartner] = useState([]);
  const [selectedPlatform, setSelectedPlatform] = useState([]);
  const [selectedLoaScope, setSelectedScope] = useState([]);
  const [selectedByFilter,setSelectedByFilter] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedSortBy ,setSelectedSortBy] = useState(SortByData[2]);
  const [selectedFromDate, setSelectedFromDate] = useState(new Date());
  const [selectedToDate, setSelectedToDate] = useState(new Date());
  
  const handleChange = (newValue, type) => {
    console.log("handleChange newValue", newValue, "type", type);
    let multiFilter = "";
    if (type.name === "partner" || type.name === "Status" || type.name === "Team") {
      newValue.forEach((id) => {
        multiFilter += id.value + ",";
      });
      if(type.name === "Status"){
        localStorage.setItem("selectedStatus", JSON.stringify(newValue));
        setSelectedStatus(newValue);
      }
      if(type.name === "Team"){
        localStorage.setItem("selectedTeam", JSON.stringify(newValue));
        setSelectedTeam(newValue);
      }
   
      handleChangeFilter({ value: multiFilter, type: type.name });
    } else if (type.name === "sortDate") {
      if (type.action === "clear") {
        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "fromDate" });
        }, 0);

        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "toDate" });
        }, 100);
        setShowToDate(true);
      }

      if (type.action !== "clear") {
        if (
          ["Last 6 months", "Last 1 year", "Current year"].includes(
            newValue.label
          )
        ) {
          handleChangeFilter({
            value: type.action === "clear" ? "" : newValue.value,
            type: "fromDate",
          });
          if(type.action !== "clear"){
            localStorage.setItem("selectedByFilter", JSON.stringify(newValue));
            setSelectedByFilter(newValue);
          } 
          handleChangeFilter({
            value:
              type.action === "clear"
                ? ""
                : newValue.label === "Current year"
                ? lastDayOfCurrentYear
                : todayDate,
            type: "toDate",
          });
        }

        if (
          ["Next 6 months", "Next 12 months", "Next 1 year"].includes(
            newValue.label
          )
        ) {
          handleChangeFilter({
            value:
              type.action === "clear"
                ? ""
                : newValue.label === "Next 1 year"
                ? newValue.value
                : todayDate,
            type: "fromDate",
          });

          handleChangeFilter({
            value:
              type.action === "clear"
                ? ""
                : newValue.label === "Next 1 year"
                ? lastDayofNextYear
                : newValue.value,
            type: "toDate",
          });
        }

        if (
          newValue.label === "toDate" &&
          compareDates(newValue.value, valueFrom)
        ) {
          InfoAlert("Info", "To Date should be greater than From Date");
        } else {
          if (newValue.label === "fromDate") {
            handleChangeFilter({
              value: newValue.value,
              type: "fromDate",
            });
            localStorage.setItem("selectedFromDate", JSON.stringify(newValue));
            setSelectedFromDate(newValue);
          }
          if (newValue.label === "toDate") {
            handleChangeFilter({
              value: newValue.value,
              type: "toDate",
            });
            localStorage.setItem("selectedToDate", JSON.stringify(newValue));
            setSelectedToDate(newValue);
          }
        }
      }
    } else if (type.name === "SortBy" || type.name === "LoaScope") {
      if(type.name === "LoaScope"){
        localStorage.setItem("selectedScope", JSON.stringify(newValue));
        setSelectedScope(newValue); 
      }
      handleChangeFilter({
        value: type.action === "clear" ? "" : newValue.value,
        type: type.name,
      });

      if (type.action === "clear") {
        setSortByIconAsc(false);
        setSortByIconDesc(false);
        setSelectedSortIcon([false, false]);

        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "sort" });
        }, 0);
      }

      if (type.action !== "clear") {
        if (
          selectedSortIcon[0] === false &&
          selectedSortIcon[1] === false &&
          sortByIconAsc === false &&
          sortByIconDesc === false
        ) {
          setSelectedSortIcon([true, false]);
          setSortByIconAsc(true);
          setSortByIconDesc(false);
          handleChange({ value: "asc", label: "asc" }, { name: "sort" });
        }

        if (
          selectedSortIcon[0] === true &&
          selectedSortIcon[1] === false &&
          sortByIconAsc === true &&
          sortByIconDesc === false
        ) {
          setSortByIconAsc(true);
          setSortByIconDesc(false);
          handleChange({ value: "asc", label: "asc" }, { name: "sort" });
        }

        if (
          selectedSortIcon[0] === false &&
          selectedSortIcon[1] === true &&
          sortByIconAsc === false &&
          sortByIconDesc === true
        ) {
          setSortByIconAsc(false);
          setSortByIconDesc(true);
        }

        if (sortByIconDesc) {
          setSortByIconAsc(false);
          setSortByIconDesc(true);
          handleChange({ value: "desc", label: "des" }, { name: "sort" });
        }

        if (!sortByIconAsc && selectedSortIcon[0] === true) {
          setSortByIconAsc(true);
          setSortByIconDesc(false);
          handleChange({ value: "asc", label: "asc" }, { name: "sort" });
        }
      }
    } else {
      if(type.name === "PlatformName" && newValue !== null){
        console.log("value exist in platform")
        localStorage.setItem("selectedPlatform", JSON.stringify(newValue));
        setSelectedPlatform(newValue); 
      }
      if(type.name === "PlatformName" && newValue === null){
        console.log("value null in platform")
        setSelectedPlatform([]); 
      }
        if (type.action === "clear" && (type.name === "fromDate" || type.name === "toDate")
        ) {
            localStorage.removeItem("selectedByFilter");
            setSelectedByFilter([]);
        }
      handleChangeFilter({
        value:
          type.action === "clear"
            ? ""
            : type.name === "status" || type.name === "sort"
            ? newValue.value
            : typeof newValue.value === "number"
            ? type.name === "team" || type.name === "plaform"
              ? newValue.value
              : newValue.label
            : newValue.label,
        type: type.name,
      });
    }
  };

  const handleChanges = (newValue, type) => {
    console.log("newValue,", newValue, type);   
    if(type.name === "CustomerName"){
        localStorage.setItem("selectedPartner", JSON.stringify(newValue));
        setSelectedPartner(newValue);
      }
    handleChangeFilter({
      value:
        type.action === "clear"
          ? ""
          : type.name === "LoaScope" || type.name === "sort"
          ? newValue.value
          : typeof newValue.value === "number"
          ? type.name === "CustomerName" || type.name === "PlatformName"
            ? newValue.value
            : newValue.label
          : newValue.label,
      type: type.name,
    });
  };

  const handleApiType = (input, meta, type) => {
    // console.log("handleApiType", input);
    setFilterType(type);
    setInputValue(input);
    if (input.length >= 3) {
      // ProjectSearchFilter(inputValue, filterType);
      ProjectSearchFilter(input, type);
    }
  };

  const handleSortDateChange = (newValue, type) => {
    // console.log("newValue", newValue, "type", type);
    if (type.action === "clear" || newValue.label !== "Custom Date") {
      setSelected(false);
    } else {
      localStorage.setItem("selectedByFilter", JSON.stringify(newValue))
      setSelectedByFilter(newValue)
      setSelected(true);
    }
    // type: sortDate
    if (newValue?.label !== "Custom Date") {
      // console.log("newValueeeee",newValue,type)
      handleChange(newValue, type);
    }
  };

  // sortby option select
  const handleSortBy = (newValue, type) => {
    console.log("newValue", newValue, "type", type);
    if (type.action === "clear") {
      setSortByIconDesc(false);
      setSortByIconAsc(false);
      handleChange(newValue, type);
      localStorage.removeItem("selectedSortBy")
      setSelectedSortBy([])
      // handleChange(newValue,{action: "clear",name: "sort"})
    }
    // console.log("sortBy type", type);
    if (type.action === "select-option") {
      localStorage.setItem("selectedSortBy",JSON.stringify(newValue))
      setSelectedSortBy(newValue);
      handleChange(newValue, type);
    }
  };

  const handleSortIconAsc = (newValue, type) => {
    if(sortByIconAsc === false){
    setSortByIconAsc(!sortByIconAsc);
    if (!sortByIconAsc) {
        handleChange(newValue, type);
    } else {
        handleChange(newValue, { action: "clear", name: "sort" });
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
        handleChange(newValue, type);
      } else {
        handleChange(newValue, { action: "clear", name: "sort" });
      }
      setSortByIconAsc(false);
    }
  };

  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.name, label: id.name };
  });

// Data handle request
  const handleFromDateInput = (e)=>{
    onChangeFrom(e)
    const date = formatDate(e)
    handleChange({value: date, label: "fromDate" },{name: "sortDate",action: "select-option" })
    // console.log('e date',e)
    setShowToDate(false)
    localStorage.setItem("selectedFromDate", JSON.stringify(e));
  }

  const handleToDateInput = (e) => {
    const date = formatDate(e)
    onChangeTo(e);
    handleChange({value: date, label: "toDate" },{name: "sortDate",action: "select-option" })
    localStorage.setItem("selectedToDate", JSON.stringify(e));
  };

// Data handle request
  const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap" /* Prevent text from wrapping */,
      overflow: "hidden" /* Hide overflow text */,
      textOverflow: "ellipsis",
    }),
    menu:(provided,state)=>({
      ...provided,
      zIndex:100,
      transition: "background-color 0.3s ease"
    })
  };
  const formatOptionLabel = ({ label }) => (
    <div>
      {truncateText(label, 2)} {/* Limit text length to 20 characters */}
    </div>
  );
  function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }

  const loaScopeOptionList = loaScopeFilterOption.map((id)=>{
    return {
    value: id.id,
    label: id.name
  }
})

  const statusOptionList = statusFilterOption.map((id)=>{
    return {
    value: id.id,
    label: id.name
  }
})

useEffect(()=>{
  enrichmentFilterListOption()
},[])

useEffect(()=>{
  window.addEventListener('beforeunload', clearLocalStorage);
  const storedStatus = JSON.parse(localStorage.getItem('selectedStatus'));
  const storedTeam = JSON.parse(localStorage.getItem('selectedTeam'));
  const storedPartner = JSON.parse(localStorage.getItem("selectedPartner"));
  const storedPlatform = JSON.parse(localStorage.getItem("selectedPlatform"))
  const storedScope = JSON.parse(localStorage.getItem("selectedScope"))

  const storedSortBy = JSON.parse(localStorage.getItem("selectedSortBy"));
  const storedFilterBy = JSON.parse(localStorage.getItem("selectedByFilter"));
  const storedFromDate = JSON.parse(localStorage.getItem("selectedFromDate"));
  const storedToDate = JSON.parse(localStorage.getItem("selectedToDate"));

  if(storedStatus){
    setSelectedStatus(storedStatus);
  }
  if(storedTeam){
    setSelectedTeam(storedTeam);
  }
  if(storedPartner){
    setSelectedPartner(storedPartner);
  }
  if(storedPlatform){
    setSelectedPlatform(storedPlatform);
  }
  if(storedScope){
    setSelectedScope(storedScope)
  }
  if(storedFilterBy){
    setSelectedByFilter(storedFilterBy)
  }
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

useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
}, [inputValue, isProjectFilterLoading]);

const clearLocalStorage = () =>{
    localStorage.removeItem('selectedStatus');
    localStorage.removeItem('selectedTeam');
    localStorage.removeItem("selectedPartner");
    localStorage.removeItem("selectedPlatform");
    localStorage.removeItem("selectedByFilter");
    localStorage.removeItem("selectedSortBy")
    localStorage.removeItem("selectedFromDate");
    localStorage.removeItem("selectedToDate");
    setSelectedPlatform(null)
}
  return (
    <Card className="mt-3 mb-4">
      <Row>
        <Col>Team</Col>
        <Col>Partner</Col>
        <Col>Platform</Col>
        <Col>LOA Scope</Col>
        <Col>Sort By</Col>
        <Col xs={2} style={{ display: "inline-block", width: "3%" }}></Col>
      </Row>
      <Row>
        {/* Team dropdown */}
        <Col>
          <Select
            styles={customStyles}
            onChange={(newValue, type) => handleChange(newValue, type)}
            // onInputChange={(newValue)=>setInputValue(newValue)}
            options={enrichmentTeams}
            placeholder={"Search.."}
            name="Team"
            isMulti
            isClearable
            value={selectedTeam}
          />
        </Col>
        {/* partner dropdown */}
        <Col>
          <Select
            // defaultValue={selectedOption}
            // onChange={setSelectedOption}
            styles={customStyles}
            onChange={(newValue, type) => handleChanges(newValue, type)}
            onInputChange={(newValue, meta) =>
              handleApiType(newValue, meta, "Partner")
            }
            // onInputChange={(newValue)=>setInputValue(newValue)}
            options={suggestions}
            placeholder={"Search.."}
            name="CustomerName"
            isSearchable
            isClearable
            value={selectedPartner}
          />
        </Col>

        {/* platform dropdown */}
        <Col>
          <Select
            // defaultValue={selectedOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            onInputChange={(newValue, meta) =>
              handleApiType(newValue, meta, "Platform")
            }
            // onInputChange={(newValue)=>setInputValue(newValue)}
            styles={customStyles}
            options={suggestions}
            placeholder={"Search.."}
            name="PlatformName"
            isSearchable
            isClearable
            value={selectedPlatform}
          />
        </Col>

        {/* LOA scope */}
        <Col>
          <Select
            onChange={(newValue, type) => handleChange(newValue, type)}
            styles={customStyles}
            options={loaScopeOptionList}
            placeholder={"Select."}
            name="LoaScope"
            isClearable
            isSearchable={false}
            value={selectedLoaScope}
          />
        </Col>

        {/* sort-by date */}
        <Col>
          <Select
            // defaultValue={SortByData[2]}
            defaultValue={selectedSortBy}
            onChange={(newValue, type) => handleSortBy(newValue, type)}
            options={SortByData}
            placeholder={"sortby.."}
            name="SortBy"
            isSearchable={false}
            styles={customStyles}
            value={selectedSortBy}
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
      <Row className="mt-1">
        <Col>Filter By Date</Col>
        <Col>Status</Col>
        {((selected && selectedByFilter) || selectedByFilter.value === "e") &&(
          <>
            <Col>From Date</Col>
            <Col>To Date</Col>
          </>
        )}
      </Row>
      <Row>
        <Col>
          <Select
            styles={customStyles}
            onChange={(newValue, type) => handleSortDateChange(newValue, type)}
            options={sortDateDefault}
            placeholder={"Select."}
            name="sortDate"
            isClearable
            isSearchable={false}
            value={selectedByFilter}
          />
        </Col>
        <Col>
          <Select
            value={selectedStatus}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={statusOptionList}
            placeholder={"Select"}
            name="Status"
            isMulti
            isSearchable={false}
            isClearable
            styles={customStyles}
          />
        </Col>
        {((selected && selectedByFilter) || selectedByFilter.value === "e") &&(
          <>
            <Col>
              <DatePicker
                name="sortDate"
                className={"form-control"}
                onChange={(date,v)=> handleFromDateInput(date)}
                value={valueFrom}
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
                //   disabled={showToDate}
              />
            </Col>
          </>
        )}
      </Row>
    </Card>
  );
};

export default EnrichmentFilter;
