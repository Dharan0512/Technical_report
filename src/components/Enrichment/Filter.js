// import React,{useState, useEffect} from 'react'
// import Select from "react-select"
// import { Container, Row, Col,Card } from 'react-bootstrap'
// import { IconSortAscending, IconSortDescending } from '@tabler/icons-react'
// import DatePicker from 'react-date-picker'
// import { useEnrichmentContext } from '../../context/enrichmentContext/enrichmentContext'
// import { compareDates, formatDate, getNextDate, getPreviousDate } from '../../utils/formatedDates'
// import { InfoAlert } from '../Common/Alert'
// import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'






// // --------------------------------------
// const SelectColumn = ({ label, name, options, onInputChange, isMulti, ...props }) => (
//   <Col>
//     <Select
//       {...props}
//       // onChange={(newValue, type) => handleChange(newValue, type)}
//       // onInputChange={(newValue, meta) => onInputChange(newValue, meta, name)}
//       options={options}
//       placeholder={`Search ${label}..`}
//       name={name}
//       isClearable
//       isSearchable
//       isMulti={isMulti}
//     />
//   </Col>
// );

// const IconColumn = () => (
//   const [sortByIconDesc, setSortByIconDesc] = useState(false);
//   const [sortByIconAsc, setSortByIconAsc] = useState(true);
//   const [selectedSortIcon, setSelectedSortIcon] = useState([
//     sortByIconAsc,
//     sortByIconDesc,
//   ]);
//   return(
//     <>
//   <Col xs={2} style={{ display: "inline-block", width: "3%" }}>
//     <div className="d-inline-flex flex-column ">
//       {1 === false &&  1 === false ? (
//         <>
//           <i>
//             <IconSortAscending
//               size={20}
//               color={sortByIconAsc ? "#18248F" : "grey"}
//               className="filter-sortIcon disabled"
//               name="asc"
//             />
//           </i>
//           <i>
//             <IconSortDescending
//               color={sortByIconDesc ? "#18248F" : "grey"}
//               size={20}
//               className={`filter-sortIcon disabled`}
//               name="des"
//             />
//           </i>
//         </>
//       ) : (
//         <>
//           <i>
//             <IconSortAscending
//               size={20}
//               color={sortByIconAsc ? "#18248F" : "grey"}
//               className="filter-sortIcon"
//               name="asc"
//               // onClick={() =>
//               //   handleSortIconAsc({ value: "asc", label: "asc" }, { name: "sort" })
//               // }
//             />
//           </i>
//           {/* <i>
//             <IconSortDescending
//               color={sortByIconDesc ? "#18248F" : "grey"}
//               size={20}
//               className={`filter-sortIcon`}
//               onClick={() =>
//                 handleSortIconDesc({ value: "des", label: "des" }, { name: "sort" })
//               }
//               name="des"
//             />
//           </i> */}
//         </>
//       )}
//     </div>
//   </Col>
//   </>
//   )
// );

// const DateRangeColumn = ({ label, onChange, value, showToDate }) => (
//   <>
//     <Col>
//       <DatePicker
//         name="sortDate"
//         className={"form-control"}
//         onChange={(date, v) => onChange(date)}
//         value={value}
//         clearIcon={null}
//         required={true}
//         showNavigation={true}
//         format="dd-MM-yyyy"
//         dayPlaceholder="DD"
//         monthPlaceholder="MM"
//         yearPlaceholder="YYYY"
//         locale="en"
//         disabled={showToDate}
//       />
//     </Col>
//     <Col>{label}</Col>
//   </>
// );
// //--------------------------------------



// const Filter = () => {
//       const defaultOption = { value: "", label: "-" };
//   const statusDefault = [
//     { value: 10, label: "To be Validated" },
//     { value: 20, label: "In-Progress" },
//     { value: 25, label: "On-Hold" },
//   ];
//   const SortByData = [
//     { value: "C", label: "Customer" },
//     { value: "P", label: "Product" },
//     { value: "D", label: "Start Date" },
//   ];

//   const today = new Date();
//   const [valueFrom, onChangeFrom] = useState(new Date());
//   const [valueTo, onChangeTo] = useState(new Date());
//   const [showToDate, setShowToDate] = useState(true);
//   const todayDate = today.toISOString().slice(0, 10);
//   const lastDayOfCurrentYear = getPreviousDate(null, "CurrentYearOfLastDay");
//   const lastDayofNextYear = getNextDate(null, "NextYearOfLastDay");

//   const sortDateDefault = [
//     { value: getPreviousDate(6, "month"), label: "Last 6 months" },
//     { value: getPreviousDate(1, "year"), label: "Last 1 year" },
//     { value: getNextDate(6, "month"), label: "Next 6 months" },
//     { value: getNextDate(12, "month"), label: "Next 12 months" },
//     { value: getNextDate(null, "NextYearOfFirstDay"), label: "Next 1 year" },
//     { value: getPreviousDate(null, "CurrentYearOfFirstDay"), label: "Current year" },
//     { value: "e", label: "Custom Date" },
//   ];

//   const [filterType, setFilterType] = useState(null);
//   const [selectedOption, setSelectedOption] = useState(null);
//   const [inputValue, setInputValue] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [sortByIconDesc, setSortByIconDesc] = useState(false);
//   const [sortByIconAsc, setSortByIconAsc] = useState(true);
//   const [selectedSortIcon, setSelectedSortIcon] = useState([sortByIconAsc, sortByIconDesc]);
//   const [selected, setSelected] = useState(false);

//   const {
//     projectFilterType,
//     projectFilterProducts,
//     projectFilterStatus,
//     roadmapFilterStatus,
//     projectFilterMilestone,
//     ProjectSearchFilter,
//     projectFilterPartner,
//     isProjectFilterLoading,
//     handleChangeFilter,
//     projectListFilterOption,
//     createFormTeamList,
//   } = useRoadmapContext();

//   const {} = useEnrichmentContext()
//   const ProjectTeams = [
//     defaultOption,
//     ...createFormTeamList.map((id) => ({ value: id.id, label: id.name })),
//   ];

//   const ProjectProducts = projectFilterProducts.map((id) => ({ value: id.id, label: id.name }));

//   const ProjectStatus = roadmapFilterStatus.map((id) => ({ value: id.id, label: id.name }));

//   const ProjectPartnerSuggestions = projectFilterPartner.map((id) => ({ value: id.id, label: id.name }));

//   const handleChange = (newValue, type) => {
//     let multiFilter = "";
    
//     if (type.name === "product" || type.name === "status") {
//       newValue.forEach((id) => {
//         multiFilter = id.value + "," + multiFilter;
//       });
//       handleChangeFilter({ value: multiFilter, type: type.name });
//     } else if (type.name === "sortDate") {
//       if (type.action === "clear") {
//         setTimeout(() => {
//           handleChange({ value: "" }, { action: "clear", name: "fromDate" });
//         }, 0);
//         setTimeout(() => {
//           handleChange({ value: "" }, { action: "clear", name: "toDate" });
//         }, 100);
//         setShowToDate(true);
//       }

//       if (type.action !== "clear") {
//         if (
//           newValue.label === "Last 6 months" ||
//           newValue.label === "Last 1 year" ||
//           newValue.label === "Current year"
//         ) {
//           handleChangeFilter({
//             value: type.action === "clear" ? "" : newValue.value,
//             type: "fromDate",
//           });
//           handleChangeFilter({
//             value: type.action === "clear" ? "" : newValue.label === "Current year" ? lastDayOfCurrentYear : todayDate,
//             type: "toDate",
//           });
//         }

//         if (
//           newValue.label === "Next 6 months" ||
//           newValue.label === "Next 12 months" ||
//           newValue.label === "Next 1 year"
//         ) {
//           handleChangeFilter({
//             value: type.action === "clear" ? "" : newValue.label === "Next 1 year" ? newValue.value : todayDate,
//             type: "fromDate",
//           });
//           handleChangeFilter({
//             value: type.action === "clear" ? "" : newValue.label === "Next 1 year" ? lastDayofNextYear : newValue.value,
//             type: "toDate",
//           });
//         }

//         if (newValue.label === "toDate" && compareDates(newValue.value, valueFrom)) {
//           InfoAlert("Info", "To Date should be greater than From Date");
//         } else {
//           if (newValue.label === "fromDate") {
//             handleChangeFilter({
//               value: newValue.value,
//               type: "fromDate",
//             });
//           }
//           if (newValue.label === "toDate") {
//             handleChangeFilter({
//               value: newValue.value,
//               type: "toDate",
//             });
//           }
//         }
//       }
//     } else if (type.name === "sortBy") {
//       handleChangeFilter({
//         value: type.action === "clear" ? "" : newValue.value,
//         type: type.name,
//       });

//       if (type.action === "clear") {
//         setSortByIconAsc(false);
//         setSortByIconDesc(false);
//         setSelectedSortIcon([false, false]);
//         setTimeout(() => {
//           handleChange({ value: "" }, { action: "clear", name: "sort" });
//         }, 0);
//       }

//       if (type.action !== "clear") {
//         if (
//           selectedSortIcon[0] === false &&
//           selectedSortIcon[1] === false &&
//           sortByIconAsc === false &&
//           sortByIconDesc === false
//         ) {
//           setSelectedSortIcon([true, false]);
//           setSortByIconAsc(true);
//           setSortByIconDesc(false);
//           handleChange({ value: "asc", label: "asc" }, { name: "sort" });
//         }

//         if (
//           selectedSortIcon[0] === true &&
//           selectedSortIcon[1] === false &&
//           sortByIconAsc === true &&
//           sortByIconDesc === false
//         ) {
//           setSortByIconAsc(true);
//           setSortByIconDesc(false);
//         }

//         if (
//           selectedSortIcon[0] === false &&
//           selectedSortIcon[1] === true &&
//           sortByIconAsc === false &&
//           sortByIconDesc === true
//         ) {
//           setSortByIconAsc(false);
//           setSortByIconDesc(true);
//         }

//         if (sortByIconDesc) {
//           setSortByIconAsc(false);
//           setSortByIconDesc(true);
//           handleChange({ value: "des", label: "des" }, { name: "sort" });
//         }

//         if (!sortByIconAsc && selectedSortIcon[0] === true) {
//           setSortByIconAsc(true);
//           setSortByIconDesc(false);
//           handleChange({ value: "asc", label: "asc" }, { name: "sort" });
//         }
//       }
//     } else {
//       handleChangeFilter({
//         value:
//           type.action === "clear"
//             ? ""
//             : type.name === "status" || type.name === "sort"
//             ? newValue.value
//             : typeof newValue.value === "number"
//             ? type.name === "team" || type.name === "plaform"
//               ? newValue.value
//               : newValue.label
//             : newValue.label,
//         type: type.name,
//       });
//     }
//   };

//   const handleApiType = (input, meta, type) => {
//     setFilterType(type);
//     setInputValue(input);
//     if (input.length >= 3) {
//       ProjectSearchFilter(inputValue, filterType);
//     }
//   };

//   const handleSortIconAsc = (newValue, type) => {
//     setSortByIconAsc(!sortByIconAsc);
//     if (!sortByIconAsc) {
//       handleChange(newValue, type);
//     } else {
//       handleChange(newValue, { action: "clear", name: "sort" });
//     }
//     setSortByIconDesc(false);
//   };

//   const handleSortIconDesc = (newValue, type) => {
//     setSortByIconDesc(!sortByIconDesc);
//     setSelectedSortIcon([false, true]);
//     if (!sortByIconDesc) {
//       handleChange(newValue, type);
//     } else {
//       handleChange(newValue, { action: "clear", name: "sort" });
//     }
//     setSortByIconAsc(false);
//   };

//   const handleSortDateChange = (newValue, type) => {
//     if (type.action === "clear" || newValue.label !== "Custom Date") {
//       setSelected(false);
//     } else {
//       setSelected(true);
//     }

//     if (newValue?.label !== "Custom Date") {
//       handleChange(newValue, type);
//     }
//   };

//   const handleSortBy = (newValue, type) => {
//     if (type.action === "clear") {
//       setSortByIconDesc(false);
//       setSortByIconAsc(false);
//       handleChange(newValue, type);
//     }

//     if (type.action === "select-option") {
//       handleChange(newValue, type);
//     }
//   };

//   const truncateText = (text, maxLength) => {
//     if (text.length > maxLength) {
//       return text.substring(0, maxLength) + "...";
//     }
//     return text;
//   };

//   const formatOptionLabel = ({ label }) => (
//     <div>
//       {truncateText(label, 2)}
//     </div>
//   );

//   const handleRadioChange = () => {
//     setSelected(!selected);
//   };

//   const handleCustomDateChange = () => {
//     setSelected(!selected);
//   };

//   const handleFromDateInput = (e) => {
//     onChangeFrom(e);
//     const date = formatDate(e);
//     handleChange({ value: date, label: "fromDate" }, { name: "sortDate", action: "select-option" });
//     setShowToDate(false);
//   };

//   const handleToDateInput = (e) => {
//     onChangeTo(e);
//     const date = formatDate(e);
//     handleChange({ value: date, label: "toDate" }, { name: "sortDate", action: "select-option" });
//   };

//   useEffect(() => {
//     projectListFilterOption();
//     handleChangeFilter({ value: "40,30,20", type: "status" });
//     handleChangeFilter({ value: "D", type: "sortBy" });
//     handleChangeFilter({ value: "asc", type: "sort" });
//   }, []);

//   useEffect(() => {
//     if (inputValue.length >= 3) {
//       setSuggestions(ProjectPartnerSuggestions);
//     }
//     if (inputValue.length < 3) {
//       setSuggestions([]);
//     }
//   }, [inputValue, isProjectFilterLoading]);
//   return (
//     <div>
//           <Card className="mt-1">
//       <Row>
//         <Col>Team</Col>
//         <SelectColumn
//           label="partner"
//           name="partner"
//           options={suggestions}
//           onInputChange={handleApiType}
//         />
//         <SelectColumn label="platform" name="platform" options={[]} />
//         <SelectColumn
//           label="Filter by Date"
//           name="sortDate"
//           options={sortDateDefault}
//           isSearchable={false}
//         />
//         <SelectColumn
//           label="Sort By"
//           name="sortBy"
//           options={SortByData}
//           isSearchable={false}
//         />
//         <IconColumn />
//       </Row>
//       <Row className="mt-1">
//         <SelectColumn label="Product" name="product" options={ProjectProducts} isMulti />
//         <SelectColumn label="Status" name="status" options={ProjectStatus} isMulti />
//         {selected && (
//           <DateRangeColumn
//             label="From Date"
//             onChange={(date) => handleFromDateInput(date)}
//             value={valueFrom}
//             showToDate={showToDate}
//           />
//         )}
//         {selected && (
//           <DateRangeColumn
//             label="To Date"
//             onChange={(date) => handleToDateInput(date)}
//             value={valueTo}
//             showToDate={showToDate}
//           />
//         )}
//       </Row>
//     </Card>
//     </div>
//   )
// }

// export default Filter