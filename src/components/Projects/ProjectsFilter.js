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
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import { useProjectContext } from "../../context/projectContext/projectContext";
import PartnerInputFilter from "../Partners/PartnerInputFilter";
import { useAuthValidator } from "../../utils/validators";

const ProjectsFilter = () => {
  // const defaultOption = { value: "", label: "-" };
  const [defaultOption, setDefaultOption] = useState(null)
  const statusDefault = [
    { value: 20, label: "To be Started" },
    { value: 30, label: "In-Progress" },
    { value: 40, label: "Blocked" },
  ];
  const SortByData = [
    { value: "C", label: "Customer" },
    { value: "P", label: "Product" },
    { value: "D", label: "Date" },
  ];

  const {hasPermission} = useAuthValidator();

  const today = new Date()
  const [valueFrom, onChangeFrom] = useState(new Date());
  const [valueTo, onChangeTo] = useState(new Date());
  const [showToDate, setShowToDate] = useState(true)
  const todayDate = today.toISOString().slice(0,10);
  const lastDayOfCurrentYear = getPreviousDate(null,"CurrentYearOfLastDay")
  const lastDayofNextYear = getNextDate(null,"NextYearOfLastDay")
  // console.log("todayDate",todayDate,today.getMonth())
  const sortDateDefault = [
    { value: getPreviousDate(6,"month"), label: "Last 6 months" },
    { value: getPreviousDate(1,"year"), label: "Last 1 year" },
    // { value: getNextDate(6,"month"), label: "Next 6 months" },
    // { value: getNextDate(12,"month"), label: "Next 12 months" },
    // { value: getNextDate(null,"NextYearOfFirstDay"), label: "Next 1 year" },
    { value: getPreviousDate(null,"CurrentYearOfFirstDay"), label: "Current year" },
    { value: "e", label: "Custom Date" },
  ];
  
  const [uoCodeSelectOption,setuoCodeSelectOption] = useState([])
  const [filterType, setFilterType] = useState(null);
  // option selected
  const [selected, setSelected] = useState(false);
  const [sortByIconDesc, setSortByIconDesc] = useState(true);
  const [sortByIconAsc, setSortByIconAsc] = useState(false);
  const [selectedSortIcon, setSelectedSortIcon] = useState([
    sortByIconAsc,
    sortByIconDesc,
  ]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const {projectListFilterOption,teamListOptions,projectProductsFilterList,projectStatusFilterList,projectFilterMilestone,projectFilterTags,leadListOption,handleFilterQuery,projectListSearchFilterOption} = useProjectContext()
  const {ProjectSearchFilter,projectFilterPartner,isProjectFilterLoading} = useEnrichmentContext()
  // console.log("filters match", createFormTeamList);
  const ProjectTeams = [
    ...teamListOptions.map((id) => ({
      value: id.id,
      label: id.name,
      // order: id.order,
    })),
  ];

  const ProjectProducts = [
    ...projectProductsFilterList.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];

  //   this status will be  as roadmap status as of now project status BUG
  const ProjectStatus = [
    ...projectStatusFilterList.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];

  const ProjectMilestoneFilterList = [
    ...projectFilterMilestone.map((id)=>{
      return {value: id.id, label: id.name}
    })
  ]

  const ProjectTagsFilterList = [
    ...projectFilterTags.map((id)=>{
      return {value: id.id, label: id.name}
    })
  ]

  const leadFilterOptions = leadListOption?.map((type)=>({label:type.label,value:type.value}));

  // const ProjectMilestone = [
  //   defaultOption,
  //   ...projectFilterMilestone.map((id) => {
  //     return { value: id.id, label: id.name };
  //   }),
  // ];

  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.name, label: id.name };
  });

  const handleChange = (newValue, type) => {
    console.log("newValue",newValue,type);
    // handleChangeFilter({value: type.action === "clear"?"":type.name !== 'status' || type.name !== 'milestone'?typeof(newValue.value) === 'number'?newValue.label: newValue.value, type: type.name: ""})
    let multiFilter = "";
    // if(0){
    if (type.name === "product" || type.name === "status" || type.name === "lead") {
      newValue.map((id) => {
        multiFilter = id.value + "," + multiFilter;
      });
      // console.log("multiFilter", multiFilter);
      // handleChangeFilter({ value: multiFilter, type: type.name });
      handleFilterQuery({value: multiFilter.trim().replace(/,$/, ''), type: type.name})
    }else if(type.name === "sortDate"){

      if (type.action === "clear") {
        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "fromDate" });
        }, 0);
        // if in case can't send multiple request. need to change in backend
        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "toDate" });
        }, 100);
        setShowToDate(true)
      }

      if(type.action !== "clear"){
          // it will throw error if it not included the label
        if(newValue.label === "Last 6 months" || newValue.label === "Last 1 year" || newValue.label === "Current year" ){
          
          // handleChangeFilter({
          //   value: type.action === "clear" ? "": newValue.value,
          //   type: "fromDate"
          // })
          // handleChangeFilter({
          //   value: type.action === "clear" ? "": newValue.label === "Current year" ?  lastDayOfCurrentYear:todayDate,
          //   type: "toDate"
          // })
          handleFilterQuery({
            value: type.action === "clear" ? "": newValue.value,
            type: "fromDate"
          })
          handleFilterQuery({
            value: type.action === "clear" ? "": newValue.label === "Current year" ?  lastDayOfCurrentYear:todayDate,
            type: "toDate"
          })
        } 

        if(newValue.label === "Next 6 months" || newValue.label === "Next 12 months" || newValue.label === "Next 1 year"){
          // handleChangeFilter({
          //   value: type.action === "clear" ? "": newValue.label==="Next 1 year"? newValue.value :todayDate,
          //   type: "fromDate"
          // })
          // handleChangeFilter({
          //   value: type.action === "clear" ? "": newValue.label === "Next 1 year" ?  lastDayofNextYear:newValue.value,
          //   type: "toDate"
          // })
          handleFilterQuery({
            value: type.action === "clear" ? "": newValue.label==="Next 1 year"? newValue.value :todayDate,
            type: "fromDate"
          })
          handleFilterQuery({
            value: type.action === "clear" ? "": newValue.label === "Next 1 year" ?  lastDayofNextYear:newValue.value,
            type: "toDate"
          })

        }

        if(newValue.label === "toDate" && compareDates(newValue.value,valueFrom)){
          InfoAlert("Info","To Date should be greater than From Date")
        }else{
          if(newValue.label === "fromDate"){
            // handleChangeFilter({
            //   value: newValue.value,
            //   type: "fromDate"
            // })
            handleFilterQuery({
              value: newValue.value,
              type: "fromDate"
            })
          }
          if(newValue.label === "toDate"){
            // handleChangeFilter({
            //   value: newValue.value,
            //   type: "toDate"
            // })
            handleFilterQuery({
              value: newValue.value,
              type: "toDate"
            })
          }
        }
      }
    }else if (type.name === "sortBy") {
      // handleChangeFilter({
      //   value: type.action === "clear" ? "" : newValue.value,
      //   type: type.name,
      // });
      handleFilterQuery({
        value: type.action === "clear" ? "" : newValue.value,
        type: type.name,
      });

      if (type.action === "clear") {
        // case: if the option are cleared the icon also disabled
        setSortByIconAsc(false);
        setSortByIconDesc(false);
        setSelectedSortIcon([false, false]);

        // console.log("sortby asc", sortByIconAsc, sortByIconDesc);
        setTimeout(() => {
          handleChange({ value: "" }, { action: "clear", name: "sort" });
        }, 0);
      }
      if (type.action !== "clear") {
        // setSortByIconAsc(true).
        // inital state: if both icon is disabled
        // console.log(
        //   "sortby asc",
        //   sortByIconAsc,
        //   sortByIconDesc,
        //   "asc",
        //   selectedSortIcon[0],
        //   "des",
        //   selectedSortIcon[1]
        // );
        if (
          selectedSortIcon[0] === false &&
          selectedSortIcon[1] === false &&
          sortByIconAsc === false &&
          sortByIconDesc === false
        ) {
          setSelectedSortIcon([false, true]);
          setSortByIconAsc(false);
          setSortByIconDesc(true);
          handleChange({ value: "desc", label: "desc" }, { name: "sort" });
        }

        // case 1: if the asc is enabled, the state should be maintain
        if (
          selectedSortIcon[0] === true &&
          selectedSortIcon[1] === false &&
          sortByIconAsc === true &&
          sortByIconDesc === false
        ) {
          setSortByIconAsc(true);
          setSortByIconDesc(false);
        }

        // case 2: if the des is enabled the state should be maintain
        if (
          selectedSortIcon[0] === false &&
          selectedSortIcon[1] === true &&
          sortByIconAsc === false &&
          sortByIconDesc === true
        ) {
          setSortByIconAsc(false);
          setSortByIconDesc(true);
        }

        // decending
        if (sortByIconDesc) {
          setSortByIconAsc(false);
          setSortByIconDesc(true);
          // console.log("asc order", sortByIconAsc);
          handleChange({ value: "desc", label: "des" }, { name: "sort" });
          //     handleChangeFilter({
          //   value: type.action === "clear" ? "" : newValue.value,
          //   type: type.name,
          // });
        }
        // console.log("asc order", sortByIconAsc);
        // ascending
        if (!sortByIconAsc && selectedSortIcon[0] === true) {
          setSortByIconAsc(true);
          setSortByIconDesc(false);
          // console.log("des order");
          handleChange({ value: "asc", label: "asc" }, { name: "sort" });
          //     handleChangeFilter({
          //   value: type.action === "clear" ? "" : newValue.value,
          //   type: type.name,
          // });
        }
        // console.log(
        //   "sortby dec",
        //   sortByIconAsc,
        //   sortByIconDesc,
        //   "asc",
        //   selectedSortIcon[0],
        //   "des",
        //   selectedSortIcon[1]
        // );
      }
      // handleChangeFilter({value: type.action === "clear" ? "" : "" , type: "sort"})
    }else if(type.name === "milestoneids" || type.name === "tags"){
      newValue.map((id)=>{
        multiFilter = id.value + "," + multiFilter;
      })
      handleFilterQuery({value: type.action === "clear"?"":multiFilter.trim().replace(/,$/, ''), type: type.name})
    }else if(type.name==="uoCode"){
      if(newValue.length > 9 && newValue.length < 11){
        handleFilterQuery({value: type.action === "clear"?"":newValue, type: type.name})
      }else{
              handleFilterQuery({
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
    } else {
      // handleChangeFilter({
      //   value:
      //     type.action === "clear"
      //       ? ""
      //       : type.name === "status" || type.name === "sort"
      //       ? newValue.value
      //       : typeof newValue.value === "number"
      //       ? type.name === "team" || type.name === "plaform"
      //         ? newValue.value
      //         : newValue.label
      //       : newValue.label,
      //   type: type.name,
      // });
      handleFilterQuery({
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

  // platform and partner search
  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    setInputValue(input);
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
    }
  };

  //   const RoadmapSortBy = [
  //     ...SortByData.map((id)=>{
  //       return {value: id.value, label: id.label}
  //     })
  // ]

  const customStyles = {
    valueContainer: (provided) => ({
      ...provided,
      width: "80px",
      whiteSpace: "nowrap" /* Prevent text from wrapping */,
      overflow: "hidden" /* Hide overflow text */,
      textOverflow: "ellipsis",
    }),
  };

  const handleSortIconAsc = (newValue, type) => {
    if(sortByIconAsc === true && selectedSortIcon[0]===true){
      return 0;
    }else{
      setSortByIconAsc(!sortByIconAsc);
    setSelectedSortIcon([true, false]);
      if (!sortByIconAsc) {
        handleChange(newValue, type);
      }
      //  else {
      //   handleChange(newValue, { action: "clear", name: "sort" });
      // }
      setSortByIconDesc(false);
    };
  };

  const handleSortIconDesc = (newValue, type) => {
    // console.log("newValue", newValue);
    if(sortByIconDesc === true && selectedSortIcon[1]===true){
      return 0;
    }else{
    setSortByIconDesc(!sortByIconDesc);
    setSelectedSortIcon([false, true]);
    if (!sortByIconDesc) {
      handleChange(newValue, type);
    } 
    // else {
    //   handleChange(newValue, { action: "clear", name: "sort" });
    // }
    setSortByIconAsc(false);
    }
  };

  const handleSortDateChange = (newValue, type) => {
    // console.log("newValue", newValue, "type", type);
    if (type.action === "clear" || newValue.label !== "Custom Date") {
      setSelected(false);
    } else {
      setSelected(true);
    }
    // type: sortDate
    if(newValue?.label !== "Custom Date"){
      // console.log("newValueeeee",newValue,type)
      handleChange(newValue, type);
    }

  };
  const handleSortBy = (newValue, type) => {
    if (type.action === "clear") {
      setSortByIconDesc(false);
      setSortByIconAsc(false);
      handleChange(newValue, type);
      // handleChange(newValue,{action: "clear",name: "sort"})
    }
    // console.log("sortBy type", type);
    if (type.action === "select-option") {
      handleChange(newValue, type);
    }
  };

  function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "..."; // Truncate and add ellipsis
    }
    return text;
  }
  const formatOptionLabel = ({ label }) => (
    <div>
      {truncateText(label, 2)} {/* Limit text length to 20 characters */}
    </div>
  );

  const handleRadioChange = () => {
    setSelected(!selected);
  };
  const handleCustomDateChange = () => {
    setSelected(!selected);
  };

  const handleFromDateInput = (e)=>{

    onChangeFrom(e)
    const date = formatDate(e)
    handleChange({value: date, label: "fromDate" },{name: "sortDate",action: "select-option" })
    // console.log('e date',e)
    setShowToDate(false)

  }
  const handleToDateInput = (e)=>{

    onChangeTo(e)
    const date = formatDate(e)
    handleChange({value: date, label: "toDate" },{name: "sortDate",action: "select-option" })
    // console.log('e date',e)

  }
  useEffect(() => {
    // projectListFilterOption();
    // handleChangeFilter({ value: "40,30,20", type: "status" });
    // handleChangeFilter({ value: "D", type: "sortBy" });
    // handleChangeFilter({ value: "asc", type: "sort" });
    handleFilterQuery({ value: "20,30,40", type: "status" });
    handleFilterQuery({ value: "D", type: "sortBy" });
    handleFilterQuery({ value: "desc", type: "sort" });
    projectListSearchFilterOption({inputValue:"",filterKey:"lead"})
  }, []);

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
  }, [inputValue, isProjectFilterLoading]);

  return (
    <Card className="mt-2">
      {/* <Container className="custom-container project-list"> */}
      <Row>
        <Col>Team</Col>
        {/* <Col>Channel Type</Col> */}
        <Col>Platform</Col>
        <Col>Partner</Col>
        <Col>Milestone</Col>
        <Col>Filter by Date</Col>
        <Col>Sort By</Col>
        <Col xs={2} style={{ display: "inline-block", width: "3%" }}></Col>
        {/* <Col xs={2} style={{ display: "inline-block", width: "20%" }}></Col> */}
      </Row>

      <Row>
        <Col>
          <Select
            defaultValue={defaultOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ProjectTeams}
            placeholder={"Select"}
            name="team"
            isClearable
          />
        </Col>

        {/* <Col>
          <Select
            // defaultValue={defaultOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ChannelTypeOption}
            placeholder={"Select"}
            name="channel"
            isClearable
          />
        </Col> */}

        <Col>
          <Select
            // onChange={setSelectedOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            onInputChange={(newValue, meta) =>
              handleApiType(newValue, meta, "PlatformWithOutCode")
            }
            // onInputChange={(newValue)=>setInputValue(newValue)}
            options={suggestions}
            styles={customStyles}
            placeholder={"Search.."}
            name="platform"
            isClearable
            isSearchable
          />
        </Col>

        <Col>
          <Select
            // onChange={setSelectedOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            onInputChange={(newValue, meta) =>
              handleApiType(newValue, meta, "PartnerWithOutCode")
            }
            // onInputChange={(newValue)=>setInputValue(newValue)}
            options={suggestions}
            placeholder={"Search.."}
            name="partner"
            styles={customStyles}
            isClearable
            isSearchable
          />
        </Col>
        <Col>
        <Select
            defaultValue={defaultOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ProjectMilestoneFilterList}
            placeholder={"Select"}
            name="milestoneids"
            isClearable
            isMulti
          /> 
        </Col>
        {/* <Col xs={2} style={{ display: "inline-block", width: "20%" }}> */}
        <Col>
          <Select
            // defaultValue={defaultOption}
            onChange={(newValue, type) => handleSortDateChange(newValue, type)}
            options={sortDateDefault}
            placeholder={"Select."}
            name="sortDate"
            isClearable
            isSearchable={false}
          />
        </Col>
        <Col>
          <Select
            defaultValue={SortByData[2]}
            onChange={(newValue, type) => handleSortBy(newValue, type)}
            options={SortByData}
            placeholder={"sortby.."}
            name="sortBy"
            isSearchable={false}
          />
        </Col>
        {/* <Col lg={1} style={{display: 'inline-flex', width: '100%'}}> */}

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
                        { value: "desc", label: "des" },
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
        <Col>UO Code</Col>
        <Col>Product</Col>
        <Col>Tags</Col>
        <Col>Status</Col>
        {hasPermission("SUPER-USER","PROJECTS_MANAGER") && (
        <Col>Lead</Col>
        )}
        {selected && (
          <>
            <Col>From Date</Col>
            <Col>To Date</Col>
          </>
        )}
      </Row>
      <Row>
        <Col>
          <PartnerInputFilter
            placeholder={"Search.."} 
            name={"uoCode"}
            minLength={10}
            selectedOption={uoCodeSelectOption}
            isSearchable={true}
            handleFilterChange={handleChange}
            isDropdownIndicator={false}
          />
        </Col>
        <Col>
          <Select
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ProjectProducts}
            placeholder={"Select"}
            name="product"
            styles={customStyles}
            isMulti
          />
        </Col>
        <Col>
           <Select
            defaultValue={defaultOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ProjectTagsFilterList}
            placeholder={"Select"}
            name="tags"
            isClearable
            isMulti
          />                 
        </Col>
        <Col>
          <Select
            defaultValue={statusDefault}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={ProjectStatus}
            placeholder={"Select"}
            name="status"
            isMulti
          />
        </Col>
        {hasPermission("SUPER-USER","PROJECTS_MANAGER") && (
        <Col>
          <Select
            defaultValue={defaultOption}
            onChange={(newValue, type) => handleChange(newValue, type)}
            options={leadFilterOptions}
            placeholder={"Select"}
            name="lead"
            isMulti
          />
        </Col>
        )}
        {selected && (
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
              disabled={showToDate}
            />
            </Col>
          </>
        )}
      </Row>
      {/* </Container> */}
    </Card>
  ); 
}

export default ProjectsFilter