import { IconCircleX, IconCircleXFilled, IconDownload, IconEye, IconFilterFilled, IconPlaylistAdd, IconSettings, IconX } from '@tabler/icons-react';
import React,{useEffect, useMemo, useRef, useState} from 'react'
import { Button, OverlayTrigger, Spinner, Table, Tooltip } from 'react-bootstrap';
import Select,{components} from 'react-select'
import AsyncSelect from 'react-select/async';
import TableHeadSort from '../../Common/Tables/TableHeadSort';
import { useProjectContext } from '../../../context/projectContext/projectContext';
import { REDIRECTDOMAIN } from '../../../context/globalContext/redirectContext';
import ShipLoader from '../../../assets/css/Loader/ShipLoader';
import styled from 'styled-components';
import CustomTabs from '../../Common/CustomTabs/CustomTabs';
import { motion } from 'framer-motion';
import CustomColumnModal from '../../Common/CustomDataTable/CustomColumnModal';
import { toast } from 'react-toastify';
import BrokenShipLoader from '../../../assets/css/Loader/BrokenShipLoader';
import { handleLeads } from '../../Enrichment/utils';
import { handleCarrierIcon, handleChannelIcon, handleCountryIcon,handleTagsIcon, handlePriorityIcon, handleProductSquare, handleStatus, handleTypeIcon, handleActiveNotActive, handleTeamCountryIcon, handleWeatherIcon } from '../../Enrichment/utils/tableUI';
import usePagination from "../../../CustomHooks/usePagination"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCross, faFilter, faSquare } from '@fortawesome/free-solid-svg-icons';
import _, { filter, includes } from 'lodash';
import { useEnrichmentContext } from '../../../context/enrichmentContext/enrichmentContext';
import axios from 'axios';
import { saveAs } from 'file-saver';
import { findListPageRole, getLeadName, getTeamId, getUserId } from '../../Common/utils/localStorage';
import DateRangeMenu from '../../Common/Tables/DateRangeMenu';
import CustomAsyncSelect from '../../Common/Filters/CustomAsyncSelect';
import CustomSelect from '../../Common/Filters/CustomSelect';
import CustomInputAsyncSelect from '../../Common/Filters/CustomInputAsyncSelect';
import NewProjectsForm from '../Form/NewProjectsForm';
import CustomNestedAsyncSelect from '../../Common/Filters/CustomNestedAsyncSelect';
import { Link, useLocation } from 'react-router-dom';

const AUTOCLOSE = 3000;
const notifyError = (str) => { 
 toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifySuccess = (str) => { 
 toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};


const ValueContainer = ({ children, ...props }) => {
  const { getValue, hasValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
  const menuIsOpen = selectProps.menuIsOpen;

  // Find input node to render
  const inputChild = React.Children.toArray(children).find(
    (child) => React.isValidElement(child) && child.type?.name === "Input"
  );

  return (
    <components.ValueContainer {...props}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flex: 1,
          minWidth: 0, // enables ellipsis
        }}
      >
        {/* Show count only when menu is closed */}
        {!menuIsOpen && hasValue && count > 0 && (
          <span
            style={{
              marginRight: 6,
              fontSize: 12,
              color: "#04246a",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "block",
              minWidth: 0,
              flex: 9,
            }}
            title={count === 1 ? selectedValues[0].label : `${count} items`}
          >
            {count === 1 ? selectedValues[0].label : `${count} items`}
          </span>
        )}
        {/* Always show input */}
        {inputChild}
      </div>
    </components.ValueContainer>
  );
};
const customStyles = {
  container: (provided) => ({
    ...provided,
    fontSize: "11px",
    minHeight: "32px",
    height: "32px",
    maxHeight: "32px",
  }),
  // valueContainer: (provided) => ({
  //   ...provided,
  //   // minHeight: "32px",
  //   // // padding: "0 4px",
  //   // display: "flex",
  //   // alignItems: "center",
  //   // overflow: "visible", // Changed from hidden to visible
  //   // flexWrap: "nowrap",
  //   // minHeight: "32px",
  //   // height: "32px",
  //   // maxHeight: "auto",

  //     minHeight: "32px",
  // maxHeight: "32px",
  // height: "32px",
  // padding: "0px",
  // paddingLeft: "3px",
  // paddingRight: "3px", // important: don't crowd the clear button
  // display: "flex",
  // alignItems: "center",
  // overflow: "hidden",
  // flex: 1, // helps value container take remaining space
  // }),
  // control: (provided, state) => ({
  //   ...provided,
  //   minHeight: "30px",
  //   borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  //   boxShadow: state.isFocused
  //     ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
  //     : provided.boxShadow,
  //   minHeight: "32px",
  //   height: "32px",
  //   maxHeight: "32px",
  // }),
  input: (provided) => ({
    ...provided,
    margin: 0,
    padding: 0,
    fontSize: '11px',
    // Important: ensures input is always visible
    position: "relative",
    opacity: 1,
    zIndex: 1,
    height: "100%",
  }),
  menu: (provided) => ({
    ...provided,
    maxHeight: "300px",
    overflowY: "auto",
    width: "auto",
    minWidth: "180px",
    maxWidth: "400px",
    zIndex: 10,
    whiteSpace: 'nowrap',
    textAlign: "left",
  }),
  menuList: (provided) => ({
    ...provided,
    '::-webkit-scrollbar': {
      width: '4px',
    },
    '::-webkit-scrollbar-track': {
      background: '#f1f1f1',
    },
    '::-webkit-scrollbar-thumb': {
      background: '#888',
    },
  }),
  placeholder: (provided) => ({
    ...provided,
    fontSize: "12px",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    // color: '#6c757d',
  }),
  option: (provided, state) => ({
    ...provided,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
    color: state.isSelected ? "#04246a" : provided.color,
    fontWeight: state.isSelected ? "600" : "normal",
    padding: "8px 12px",
    cursor: "pointer",
    '&:hover': {
      backgroundColor: '#f0f8ff',
    }
  }),
  // Still hiding the multi-value elements since we're showing our own counter
  multiValue: () => ({
    display: 'none',
  }),
  multiValueLabel: () => ({
    display: 'none',
  }),
  multiValueRemove: () => ({
    display: 'none',
  }),
  dropdownIndicator: () => ({
    display: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
    clearIndicator: (provided) => ({
  ...provided,
  padding: 0,
  marginLeft: 'auto',
  marginRight: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#999',
  cursor: 'pointer',
  ':hover': {
    color: '#000',
  },
}),
control: (provided, state) => ({
  ...provided,
  minHeight: "30px",
  height: "32px",
  maxHeight: "32px",
  borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
  boxShadow: state.isFocused
    ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
    : provided.boxShadow,
  display: "flex", // Make sure layout is flex
  alignItems: "center",
  paddingRight: "4px", // Space for X button
}),
valueContainer: (provided) => ({
  ...provided,
  padding: "0 6px",
  minHeight: "32px",
  maxHeight: "32px",
  display: "flex",
  alignItems: "center",
  flex: 1,
  overflow: "hidden",
  flexWrap: "nowrap",
}),
//   clearIndicator: (provided) => ({
//   ...provided,
//       position: "absolute",
//   right: "6px", // slight space from right edge
//   top: "50%",
//   transform: "translateY(-50%)",
//   cursor: "pointer",
//   zIndex: 2,
//   backgroundColor: "white", // optional: to prevent overlap issues
//   padding: "2px",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
// }),

};

const ProjectsListTable = () => {
   const location = useLocation();
 const {projectsViewSelection,projectsColumnList,projectsTableDataList,
        isProjectListLoading,
        isProjectTableListLoading, //render -> filter search
        isProjectFilterLoading,
        projectListFilterOption,
        projectFilterTypeList,
      projectFilterPrioritesList,
      projectProductsFilterList,
      projectProductsNestedFilterList,
      projectStatusFilterList,
      projectFilterMilestone,
      projectFilterTags,
      channelTypeOptionList,
      projectRegionFilterList,
      cateogryListOptions,
      messageListOptions,
      projectChannelFilterList,
      teamListOptions,
      carrierListOptions,
      geoScopeListOptions,
      segmentListOptions,
      getCustomColumnListDetails,
      isUpdateCustomColumnLoading,
      isCustomColumnLoading,
      customColumnListDetails,

      displayAllProjectListDetails,
      updateCustomColumn,
      showAlert,
      setColor,
      alertMsg,

      projectListColumnQuery,

      handleProjectListQueryChange,
      handleProjectListAllClearChange,
      getProjectListDetailsWithQuery,
      projectsCount,
      projectListSearchFilterOption,

      idListOption,
      idLoading,
      titleLoading,
      titleListOption,
      TITLEListOption,

      leadListOption,
      crmIdListOption,
      crmIdLoading,

      TrackListOption,
      TrackLoading,
      projectIdListOption,
      PROJECTIDListOption,
      PROJECTIDLoading,
      projectIdLoading,
      isCustomColumnOpen,
      weatherListOptions,
      platformListOption,
      partnerListOption,

      UOCODEListOption,
      uoCodeListOption,
      uoCodeLoading,
      UOCODELoading,

      PARTNERTYPEListOption,
      PARTNERTYPELoading,
      partnerTypeListOption,
      partnerTypeLoading,

      partnerCodeListOption,
      partnerCodeLoading,

      // PARTNERCODEListOption,
      // PARTNERCODELoading,
      trackListOption
      } = useProjectContext();
      const {projectFilterPartner,ProjectSearchFilter} = useEnrichmentContext();
const [columnFilters, setColumnFilters] = useState([]);
const [isCustomColumnModalOpen,setIsCustomColumnModal] = useState(false);
const [activeTab, setActiveTab] = useState(
  projectsViewSelection === "Default" ? "1" :
  projectsViewSelection === "Custom" ? "2": null
);

const activeRef = useRef(true);

const [currentSortColumn, setCurrentSortColumn] = useState(null);
const [currentSortDirection, setCurrentSortDirection] = useState(null);
const [isLoader, setIsLoading] = useState(false);
const [leadFilterLabel,setLeadFilterLabel] = useState(null);

const [teamFilterLabelTemp, setTeamFilterLabelTemp]= useState(null);
const [statusFilterLabelTemp, setStatusFilterLabelTemp]= useState(null);

const [isNewProjectModalOpen,setIsNewProjectModal] = useState(false);
const selectRef = useRef(null);

const date = new Date();
const formattedDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

// pagination
const [currentPage, setCurrentPage] = useState(1);
const [range, setRange] = useState("0-24");
const totalCount = projectsCount;
const pageSize = 25;

const paginationRange = usePagination({totalCount, pageSize, currentPage});

// 18 filter options
// 3 -> input field: lead,platform,partner,EDI/API Track
// total 21 field
// inputSearch api using debouceMethod
const debouceProjectListSearchFilterOption = _.debounce(projectListSearchFilterOption,500);

const debouceProjectSearchFilter = _.debounce((params,type)=>ProjectSearchFilter(params,type), 500);

const loadOptions = (inputValue, callback,filterList) => {
  let filtered;

  if (!inputValue) {
    // Initial load – first 100 values
    filtered = filterList.slice(0, 100);
  } else {
    // Search through all values (except first 100 to avoid duplication)
    filtered = filterList
      .slice(100)
      .filter((option) =>
        option.label.toLowerCase().includes(inputValue.toLowerCase())
      )
      .slice(0, 100); // limit to 100 matches
  }

  callback(filtered);
};

const projectIdList = projectIdListOption || [];
const typeFilterOptions = projectFilterTypeList?.map((type)=>{return{label:type.name,value:type.id}});
const leadFilterOptions = leadListOption?.map((type)=>({label:type.label,value:type.value}));

const priorityOptions = projectFilterPrioritesList?.map(p => ({
  label: p.name,
  value: p.id
}));
const productOptions = projectProductsFilterList?.map(p => ({
  label: p.name,
  value: p.id
}));
const channelOptions = projectChannelFilterList?.map(p => ({
  label: p.name,
  value: p.id
}));

const channelTypeOptions = channelTypeOptionList?.map(p=>({
  value: p.id,
  label: p.name
}))

const segmentOptions = segmentListOptions?.map(s => ({
  value: s.id,
  label: s.name
}))

const messageTypeOptions = messageListOptions?.map(e =>({
  value: e.id,
  label: e.name
}))
const regionOptions = projectRegionFilterList?.map(r => ({
  label: r.name,
  value: r.id
}));

const cateogryOptions = cateogryListOptions?.map(r => ({
  label: r.name,
  value: r.id
}))
const statusOptions = projectStatusFilterList?.map(s => ({
  label: s.name,
  value: s.id
}));

const milestoneOptions = projectFilterMilestone?.map(m => ({
  label: m.name,
  value: m.id
}));

const ProjectPlatformSuggestions = platformListOption;

const ProjectPartnerSuggestions = partnerListOption;

const projectTeamOptions = teamListOptions?.map(t => ({label: t.name,value:t.id}))

const projectTagsOptions = projectFilterTags?.map(t => ({label: t.name, value: t.id}))

const carriersOptions = carrierListOptions?.map(c => ({label: c.name,value:c.id}))

const strategicOptions = [{label: "Y",value:"Y"},{label:"N",value:"N"}]

const weatherOptions = weatherListOptions?.map(w => ({label: w.name,value:w.id}))



const [openMenus, setOpenMenus] = useState({});

const toggleMenu = (key, isOpen) => {
  setOpenMenus((prev) => ({ ...prev, [key]: isOpen }));
};


  const [dropdownOpen,setDropdownOpen] = useState(false);
  const [milestoneDropdownOpen,setMilestoneDropdownOpen] = useState(false);
  const inputRef = useRef(null);
  const milestoneInputRef = useRef(null);
   const handleClickOutside = (e) => {
    if (inputRef.current && !inputRef.current.contains(e.target)) {
      setDropdownOpen(false); // Close dropdown if clicked outside
    }
  };
  const handleMilestoneClickOutside = (e) => {
    if (milestoneInputRef.current && !milestoneInputRef.current.contains(e.target)) {
      setMilestoneDropdownOpen(false); // Close dropdown if clicked outside
    }
  };
const customInputField = (filter,handleOnChange,filterKey) => {
  const handleDateChange = (e) => {
    setDropdownOpen(true);
  }
  return (
    <>
    <div style={{ position: 'relative', display: 'inline-block' }}>

      {/* Input Field for the Custom Input */}
      <input
        type="input"
        ref={inputRef}
        value={`${projectListColumnQuery.fromDate ? projectListColumnQuery.fromDate : ""} ${projectListColumnQuery.toDate ? projectListColumnQuery.toDate : ""}`}
        // value={`${filter?.value?.value}`}
        className="form-control-sm form-control form-inputbox"
        onChange={handleDateChange} // Trigger handleDateChange when the value changes
        placeholder=""
        onFocus={() => setDropdownOpen(true)} // Open dropdown on focus
        style={{ width: '120px' }} // Set width as needed
      />
    </div>

{dropdownOpen && (
      <DateRangeMenu
       style={{
            position: 'absolute',
            top: '100%', // Position it below the input field
            left: '0',
            zIndex: 10, // Ensure it stays on top
        backgroundColor: "#fff",
        width: "180px",
        padding: "12px",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        border: "1px solid #ddd",
          }}
          props={handleOnChange}
          fromDateValue={projectListColumnQuery.fromDate}
          toDateValue={projectListColumnQuery.toDate}
          fromDateName="fromDate"
          toDateName="toDate"
          type={filterKey}
      />
    )}
    </>
  )
}
const customMilestoneField = (filter,handleOnChange) => {
  const handleDateChange = (e) => {
    setMilestoneDropdownOpen(true);
  }
  return (
    <>
    <div style={{ position: 'relative', display: 'inline-block' }}>

      {/* Input Field for the Custom Input */}
      <input
        type="input"
        ref={milestoneInputRef}
        value={`${projectListColumnQuery.milestoneFromDate ? projectListColumnQuery.milestoneFromDate : ""} ${projectListColumnQuery.milestoneToDate ? projectListColumnQuery.milestoneToDate : ""}`}
        // value={filter?.id === "updatedAt" ? `${projectListColumnQuery.fromDate} - ${projectListColumnQuery.toDate}`: filter?.id === "milestoneUpdatedAt" ? projectListColumnQuery.milestoneFromDate + " - " + projectListColumnQuery.milestoneToDate : ""}
        className="form-control-sm form-control form-inputbox"
        onChange={handleDateChange} // Trigger handleDateChange when the value changes
        placeholder=""
        onFocus={() => setMilestoneDropdownOpen(true)} // Open dropdown on focus
        style={{ width: '120px' }} // Set width as needed
      />
    </div>

{milestoneDropdownOpen && (
      <DateRangeMenu
       style={{
            position: 'absolute',
            top: '100%', // Position it below the input field
            left: '0',
            zIndex: 10, // Ensure it stays on top
        backgroundColor: "#fff",
        width: "180px",
        padding: "12px",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        border: "1px solid #ddd",
          }}
          props={handleOnChange}
          fromDateValue={projectListColumnQuery?.milestoneFromDate}
          toDateValue={projectListColumnQuery?.milestoneToDate}
          fromDateName="milestoneFromDate"
          toDateName="milestoneToDate"
      />
    )}
    </>
  )
}
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  useEffect(() => {
    document.addEventListener('mousedown', handleMilestoneClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleMilestoneClickOutside);
    };
  }, []);

  const HandleViewIcon = ()=>{
      <>
      <FontAwesomeIcon icon={faFilter}  size={8} color={"white"}/>
      </>
  }

const columnFiltersConfig = [
  { key: "id",filterKey:"projectId", label: "Id", options: PROJECTIDListOption, isSearchable: true, isMulti: true, inputSearch: true, handleUI: (e)=>e,isLoading:projectIdLoading,value:null},
  { key: "projectLead",filterKey:"lead", label: "Lead", options: leadFilterOptions, isSearchable: true, isMulti: false, inputSearch: true, handleUI:  (e)=>handleLeads([e]),isLoading: false,
    defaultValue:()=>{
    const getValueLabelById = (id)=>{
      const result = leadFilterOptions?.find(item => Number(item.value) === id);
      return result ? { value: result.id, label: result.name } : null;
    }
    return getValueLabelById(projectListColumnQuery?.lead) || null;
  },value:null
  },
  { key: "crmId",filterKey:"crmId", label: "CRM Id", options: crmIdListOption, isSearchable: true, isMulti: true, inputSearch: true, handleUI:  (e)=>e,isLoading: crmIdLoading,value:null },

  { key: "projectTypeId",filterKey:"type", label: "Type", options: typeFilterOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleTypeIcon(e),value:null },
  { key: "priorityId",filterKey:"priority", label: "Priority", options: priorityOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handlePriorityIcon(e),value:null},
  { key: "productId",filterKey:"product", label: "Product", options: projectProductsNestedFilterList, isSearchable: true, isMulti: true, inputSearch: false, 
    handleUI: (e,color) => (
    <span>
      <FontAwesomeIcon icon={faSquare} color={color}
      style={{
        width: "10px",
        height: "10px",
        marginRight: "5px",
        verticalAlign: "middle",
        display: "inline-block",
      }}
       />
      &nbsp;{e}
    </span>
  ),value:null
   },
  { key: "channelId",filterKey:"channel", label: "Channel", options: channelOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleChannelIcon(e),value:null},
  { key: "channelTypeId",filterKey:"channelType", label: "Channel Type", options: channelTypeOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null },
  { key: "messageTypeId",filterKey:"messageType", label: "Format", options: messageTypeOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null },
  { key: "platformId",filterKey:"platform", label: "Platform", options: ProjectPlatformSuggestions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null },

  { key: "partnerId",filterKey:"partner", label: "Partner", options: ProjectPartnerSuggestions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null},

  {key: "partnerTypeId",filterKey:"partnerType",label:"Partner Type",options:partnerTypeListOption,isSearchable:true,isMulti:true,inputSearch:true, handleUI:  (e)=>e,isLoading:partnerTypeLoading,value:null},
  {key:"partnerCode",filterKey:"partnerCode",label:"Partner Code",options:partnerCodeListOption,isSearchable:true,isMulti:true,inputSearch:true, handleUI:  (e)=>e,isLoading:partnerCodeLoading,value:null},
  {key: "uoCode",filterKey:"uoCode",label:"UO Code",options:UOCODEListOption || uoCodeListOption,isSearchable:true,isMulti:true,inputSearch:true, handleUI:  (e)=>e,isLoading:uoCodeLoading,value:null},


  { key: "categoryId",filterKey:"category", label: "Category", options: cateogryOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null},
  {key: "segmentId",filterKey:"Segment",label:"Segment",options:segmentOptions,isSearchable:true,isMulti:true,inputSearch:false, handleUI:  (e)=>e,value:null},
    { key: "title",filterKey:"title", label: "Title", options: titleListOption, isSearchable: true, isMulti: true, inputSearch: true, handleUI:  (e)=>e, isLoading: titleLoading ,value:null},
  { key: "shipcompCode",filterKey:"shipcompCode", label: "carrier", options: carriersOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleCarrierIcon({carrier:e}),value:null},

  { key: "tags",filterKey:"tags", label: "Tags", options: projectTagsOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleTagsIcon(e),value:null},

  { key: "region",filterKey:"region", label: "Region", options: regionOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleCountryIcon(e),value:null },

  {key: "itRequestReference",filterKey:"Track",label:"EDI/API Track",options:TrackListOption,isSearchable:true,isMulti:false,inputSearch:true, handleUI:  (e)=> e, isLoading: TrackLoading,value:null},

  { key: "statusId",filterKey:"status", label: "Status", options: statusOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>handleStatus(e),value:null },
  { key: "milestoneId",filterKey:"milestoneIds", label: "Milestone", options: milestoneOptions, isSearchable: true, isMulti: true, inputSearch: false, handleUI:  (e)=>e,value:null },

  {key: "strategicAccount",filterKey:"StrategicAccount",label:"SA",options:strategicOptions,isSearchable:true,isMulti:true,inputSearch:false, handleUI:  (e)=>handleActiveNotActive(e),value:null},

  {key: "milestoneUpdatedAt",filterKey:"milestoneUpdatedAt",label:"Milestone At",options:[],isSearchable:false,isMulti:false,inputSearch:false,type:"date", handleUI:  (e)=>e,value:null},

  {key: "teamId",filterKey:"team",label:"Team",options:projectTeamOptions,isSearchable:true,isMulti:true,inputSearch:false, handleUI:  (e)=>handleTeamCountryIcon(e),defaultValue:()=>{
    const getValueLabelById = (id) => {
      const result = teamListOptions.find(item => item.id === id);
      return result ? { value: result.id, label: result.name } : null;
    };
    return getValueLabelById(projectListColumnQuery?.team || findListPageRole())
  },value:null},

  {key: "weather",filterKey:"weather",label:"Weather",options:weatherOptions,isSearchable:true,isMulti:true,inputSearch:false, handleUI:  (e)=>handleWeatherIcon(e),value:null},

  { key: "updatedAt",filterKey:"updatedAt", label: "Updated At", options: [], isSearchable: false, isMulti: false, handleUI: "", inputSearch: false, type: "date",handleUI:  (e)=>e,value:null },
  {key: "view",filterKey:"view",label:"view",options:[],isSearchable:true,isMulti:false,inputSearch:false, handleUI:  ()=>  <HandleViewIcon/>,value:null},
];

const customStylesOld = {
    container: (provided) => ({
    ...provided,
     minHeight: '30px',
    height: '30px',
    fontSize: '12px',
    minWidth: '100px',
    maxWidth: '100%', // Ensure it doesn't exceed column width
    width: '100%', // Constrain to fit column
  }),
   valueContainer: (provided) => ({
    ...provided,
    height: '30px',
    padding: '0 6px',
    overflow: 'hidden', // Prevent text overflow
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }),
  control: (provided, state) => ({
    ...provided,
    minHeight: "30px", // Optional: adjust height
    borderColor: state.isFocused ? "#90b5e2" : provided.borderColor,
    outline: state.isFocused ? "0" : provided.outline,
    boxShadow: state.isFocused
      ? "0 0 transparent, 0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
      : provided.boxShadow,
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "#e6f0fa",  // Light background for selected items
    maxWidth: "100px",           // Limit width of each selected item
    padding: "2px 4px",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    fontSize: "10px",            // Smaller text
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",    // Truncate text
    maxWidth: "70px",            // Limit visible text
    color: "#04246a",            // Custom color if needed
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    fontSize: "10px",
    padding: "0 4px",
  }),
  menu: (provided) => ({
    ...provided,
    maxHeight: "300px",
    overflowY: "auto",
    width: "auto",
    minWidth: "100%",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  }),
  menuList: (provided) => ({
    ...provided,
    '::-webkit-scrollbar': {
      display: 'none',
    },
  }),
  dropdownIndicator: () => ({
    display: "none",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
};






const CustomMultiValueDisplay = (props) => {
  const { getValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;

  return selectProps.isMulti && count > 0 ? (
    <div style={{ fontSize: '12px', color: '#04246a', padding: '0 50px' }}>
      {count} {count === 1 ? 'item' : 'items'} selected
    </div>
  ) : (
    <components.SingleValue {...props} />
  );
};

const CustomValueContainer = (props) => {
  const { children, getValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;
   const selectedCount = getValue().length;
    const hasValue = selectedValues.length > 0;
     const inputChild = React.Children.toArray(children).find(
    child => React.isValidElement(child) && child.type?.name === 'Input'
  );

  const valueChildren = React.Children.toArray(children).filter(
    child => React.isValidElement(child) && child.type?.name !== 'Input'
  );


  return (
    // <components.ValueContainer {...props}>
    //   {selectProps.isMulti && count > 0 ? (
    //     <div
    //       style={{
    //         fontSize: "12px",
    //         color: "#04246a",
    //         padding: "0 8px",
    //         whiteSpace: "nowrap",
    //         overflow: "hidden",
    //         textOverflow: "ellipsis",
    //         width: "100%",
    //       }}
    //     >
    //       {count === 1 ? selectedValues[0]?.label : count + " options selected"} 
    //     </div>
    //   ):(
    //     <components.ValueContainer {...props}>
    //       {children}
    //     </components.ValueContainer>
    //   )}
    // </components.ValueContainer>
    <components.ValueContainer {...props}>
      {/* Show count/summary only if it's multi and has values */}
      {selectProps.isMulti && hasValue ? (
        <div
          style={{
            fontSize: "12px",
            color: "#04246a",
            padding: "0 8px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "flex",
            alignItems: "center"
          }}
        >
          {selectedValues.length === 1
            ? selectedValues[0]?.label
            : `${selectedValues.length} options selected`}
        </div>
      ) : (
        valueChildren
      )}

      {/* Always render input so searchable works */}
      {inputChild}
    </components.ValueContainer>

  );
};
const ValueContainers = ({ children, ...props }) => {
  const { getValue, hasValue } = props;
  const nbValues = getValue().length;
  if (!hasValue) {
    return (
      <components.ValueContainer ref={props.innerRef} {...props}>
        {children}
      </components.ValueContainer>
    );
  }
  return (
    <components.ValueContainer {...props}>
      {`${nbValues} items selected`}
    </components.ValueContainer>
  );
};


const MultiValue = props => {
  return "3 Selected";
};
const components = { ValueContainer };


const CustomValueContainers = (props) => {
  const { children, getValue, selectProps } = props;
  const selectedValues = getValue();
  const count = selectedValues.length;

  if (!selectProps.isMulti) {
    // Ensure single select still displays the input field properly
    return (
      <components.ValueContainer {...props}>
        {children}
      </components.ValueContainer>
    );
  }

  return (
    <components.ValueContainer {...props}>
      {/* Ensure that search input is not blocked */}
      {selectProps.isSearchable && children[0]}

      {count > 0 ? (
        <div
          style={{
            fontSize: "12px",
            color: "#04246a",
            padding: "0 8px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            width: "100%",
          }}
        >
          {count === 1 ? selectedValues[0]?.label : count + " options"} selected
        </div>
      ) : (
        children
      )}
    </components.ValueContainer>
  );
};


// Custom option component to show selected items in the dropdown
const CustomOption = ({ children, isSelected, ...props }) => {
  return (
     <components.Option {...props}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span >
        {children}
        </span>
        {isSelected && <span>✓</span>}
      </div>
    </components.Option>
  );
};

const Menu = props => {
  return (
    <components.Menu {...props}>
      {props.children}
    </components.Menu>
  );
};

  const handleSearchableInput = (inputValue, filterKey) => {
    if(inputValue?.length === 1 && filterKey === "projectLead"){
       debouceProjectListSearchFilterOption({
          inputValue,
          filterKey:"lead"
        })
        return;
    }
    if(inputValue?.length >= 3){
      if(filterKey === "platform" || filterKey === "partner"){
        // debouceProjectSearchFilter({inputValue,filterKey})
        const modifiedKey = filterKey.replace(/Id$/, ""); 
        const finalKey = modifiedKey.charAt(0).toUpperCase() + modifiedKey.slice(1);
        // debouceProjectSearchFilter(inputValue,finalKey)
        // debouceProjectSearchFilter(inputValue,"PartnerWithOutCode")
        debouceProjectListSearchFilterOption({inputValue,filterKey})
      }else{
        debouceProjectListSearchFilterOption({
          inputValue,
          filterKey: filterKey==="itRequestReference"?"Track":filterKey.toUpperCase()
        })
      }
    }
};

const handleOnChange = (value, action, filterKey) => {
  console.log("handleOnChange",value,action,filterKey);
  if(filterKey !== undefined){

  let updatedFilters = JSON.parse(localStorage.getItem("projectFilters")) || [];

   // Always remove existing filterKey entry regardless of value (null or not)
  updatedFilters = updatedFilters.filter(item => !item.hasOwnProperty(filterKey));

  if (action.action !== "clear") {
    updatedFilters.push({ [filterKey]: value });
  }

  localStorage.setItem("projectFilters", JSON.stringify(updatedFilters));

    setColumnFilters(prevConfig =>
    prevConfig.map(meta =>
      (meta?.filterKey === filterKey) || (meta?.key === filterKey)
        ? { ...meta, value: value }
        : meta
    )
  );
  setTimeout(()=>{
    console.log("customerFileter",columnFilters?.filter((fil)=>fil?.filterKey === filterKey),columnFilters);
  },100)
  }
  // columnFiltersConfig 
  if(filterKey === "teamId" && action.action === "clear"){
    setTeamFilterLabelTemp(null)
  }else if(filterKey === "teamId"){
    setTeamFilterLabelTemp(value)
  }
  if(filterKey === "projectLead" && action.action === "clear"){
    setLeadFilterLabel(null)
  }else if(filterKey === "projectLead" ){
    setLeadFilterLabel(value)
  }
  if(filterKey === "statusId" && action.action === "clear"){
    setStatusFilterLabelTemp(null)
  }else if(filterKey === "statusId" ){
    setStatusFilterLabelTemp(value)
  }
  handleProjectListQueryChange(action, value);

  
  // Close the menu after selection
  if (filterKey !== "updatedAt") {
    toggleMenu(filterKey, false);
  }
};


const handleColumnSort = (column,direction) => {
  if(column === "VIEW"){
    setCurrentSortColumn(null)
    setCurrentSortDirection(null)
    getProjectListDetailsWithQuery({sort:null, sortBy:null,...projectListColumnQuery});
    return;
  }
    if (currentSortColumn === column) {
      // Toggle direction
      setCurrentSortDirection((prevDirection) =>
        prevDirection === "asc" ? "desc" : "asc",
      );
    } else {
      // New column, default to ascending
      setCurrentSortColumn(column);
      setCurrentSortDirection("asc");
    }
    getProjectListDetailsWithQuery({sort:column, sortBy:currentSortDirection === "asc"?"desc":"asc",...projectListColumnQuery});
  };


const handleCustomColumn = (e)=>{
    setIsCustomColumnModal(true);
}

const ShipLoaderComponent = ()=>{
  return(
    <>
    <tbody>
    <tr>
      <td colSpan={projectsColumnList?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <ShipLoader />
        </div>
      </td>
    </tr>
  </tbody>
    </>
  )
}
const BrokenShipLoaderComponent = ()=>{
  return(
    <>
    <tr>
      <td colSpan={projectsColumnList?.length} className="p-0">
        <div className="d-flex justify-content-center align-items-center w-100"  style={{
            height: "80vh",           // Adjust height as needed
            backgroundColor: "#f8f9fa", // Light gray background (Bootstrap's bg-light)
            pointerEvents: "none",     // Disable hover interactions
          }}>
          <BrokenShipLoader />
        </div>
      </td>
    </tr>
    </>
  )
}



  const fetchDataFromApi = async ({ rangeValue }) => {
    
    getProjectListDetailsWithQuery({...projectListColumnQuery}, rangeValue)
  };

  const handleTabSelect = (e)=>{
  const id = e.target.id 
  if(id === "1" && activeTab !== "1"){
    // call as customView: default
    setCurrentSortColumn(null)
    setCurrentSortDirection(null)
    setActiveTab("1")
    displayAllProjectListDetails({currentView:"Default",lead:projectListColumnQuery?.lead,team:projectListColumnQuery?.team})
  }else if(id === "2" && activeTab !== "2"){
    // call as customView: custom 
    setActiveTab("2")

    displayAllProjectListDetails({currentView: "Custom",lead:projectListColumnQuery?.lead,team:projectListColumnQuery?.team})
  }
  }

  const handlePageControlClick = (e) => {
    const switcher = e.target.className;
    let newPage = currentPage;

    if (switcher.indexOf("previousPage") > -1) {
      newPage = currentPage - 1;
    } else {
      newPage = currentPage + 1;
    }

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 25;
      upperBound = newPage * 25 - 1;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  };
  const handlePageClick = (e) => {
    const pageValue = parseInt(e.target.value);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 25;
        upperBound = pageValue * 25 - 1;
      }

      let rangeStr = `${lowerBound}-${upperBound}`;
      setRange(rangeStr);

      setCurrentPage(pageValue);
      fetchDataFromApi({ rangeValue: rangeStr });
    }
  };
  const handleGoToFirstPage = ()=>{
    setCurrentPage(1)
    setRange("0-24")
    fetchDataFromApi({ rangeValue: "0-24" });
  }

  const handleGoToLastPage = ()=>{
    let newPage = Math.ceil(totalCount/pageSize); 
    let lastCountValue = ((newPage * 25) - 1) >= totalCount? totalCount :  ((newPage * 25) - 1);

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 25 ;
      upperBound = lastCountValue;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  }

  const handleGenerateExcell = async ()=>{
    if(!isLoader){
      try {
        // setValidated(false)
        setIsLoading(true)
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/projects/list/export`,
          {
            responseType: "blob", // Ensure response is treated as a blob
            params: {userId:getUserId(),...projectListColumnQuery},
            crossdomain: true,
          }
        );
        const blob = new Blob([response.data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        saveAs(
          blob,
          `projects_list_${formattedDate}.xlsx`
        );
        // setIsLoading(false)
        setIsLoading(false)
        
        // setIsFileDownload(false)
      } catch (error) {
        notifyError(error.response.data,"red")
        // Assuming error.response.data is a blob
        const reader = new FileReader();
        reader.onload = function () {
          const text = reader.result; // This will be the blob data as a string

          const jsonError = JSON.parse(text);
          notifySuccess(jsonError.errors[0], "red");
        };
        reader.readAsText(error.response.data);
        setIsLoading(false)
      }
    }else{
      notifyError("Please wait for the previous request to complete","red")
    }
  }

  const handleClearAllFilter = async ()=>{
    const queryKeyCount = Object.keys(projectListColumnQuery)?.length
    console.log(Object.keys(projectListColumnQuery),queryKeyCount);
    if(queryKeyCount > 0 && ["All Projects","All Active",].includes(localStorage?.getItem("projectSelectedTeam"))){
      setLeadFilterLabel(null)
      setTeamFilterLabelTemp(null)
      setColumnFilters(prevConfig =>
      prevConfig.map(meta => ({
      ...meta,
      value: null
      }))
      );
      handleOnChange(null ,{action: 'clear', option: {}, name: 'fromDate'} ,"updatedAt")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'lead'} ,"lead")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'team'} ,"team")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'toDate'} ,"updatedAt")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'milestoneFromDate'} ,"milestoneUpdatedAt")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'milestoneToDate'} ,"milestoneUpdatedAt")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'status'} ,"statusId")
      handleOnChange(null ,{action: 'clear', option: {}, name: 'product'} ,"product")
      handleOnChange(null,{actin:"clear",name:'category'},"categoryId")
      // getProjectListDetailsWithQuery({}, range)
      handleProjectListAllClearChange()
      console.log("projectslistQuery",)
      console.log("columnFilters",projectListColumnQuery,columnFilters);
    }
    // map all the values with setCustomFilter map the all the values with filterKey and change the value as null
   
  }

  const renderTooltip = (props) => (
  <Tooltip id="button-tooltip" {...props}>
    Download first 1000 records from the table
  </Tooltip>
);

const selectedTeamOption = useMemo(() => {
  return projectTeamOptions?.find(option => option.value === projectListColumnQuery?.team);
}, [projectTeamOptions, projectListColumnQuery?.team]);

const selectedLeadOption = useMemo(() => {
  const leadOption = leadFilterOptions?.find(option => option.value === String(projectListColumnQuery?.lead));
  return leadOption
},[leadFilterOptions, projectListColumnQuery?.lead])

const selectedStatusOption = useMemo(() => {
  const projectList = projectListColumnQuery?.status?.split(',').map(Number); // [20, 30, 40]

  const getStatusSelectedOptions = statusOptions?.length > 1 ? statusOptions?.filter(status => 
    projectList?.includes(status.value)
  ): [];

  return getStatusSelectedOptions;
},[statusFilterLabelTemp,projectListColumnQuery?.status])

const loadFiltersFromLocalStorage = () => {
  let storedFiltersArray = [];

  try {
    const raw = localStorage.getItem("projectFilters");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        storedFiltersArray = parsed;
      }
    }
  } catch (err) {
    console.error("Failed to parse projectFilters from localStorage", err);
    storedFiltersArray = [];
  }

  // Convert to key-value map for fast access
  const storedFilters = storedFiltersArray.reduce((acc, item) => {
    if (item && typeof item === "object" && !Array.isArray(item)) {
      const key = Object.keys(item)[0];
      if (key) acc[key] = item[key];
    }
    return acc;
  }, {});

  setColumnFilters(prevConfig =>
    prevConfig.map(meta => {
      const key = meta?.filterKey || meta?.key;
      const storedValue = key && storedFilters.hasOwnProperty(key)
        ? storedFilters[key]
        : undefined;

      return storedValue !== undefined ? { ...meta, value: storedValue } : meta;
    })
  );
};


useEffect(() => {
  // After Promise.all, you already have the filter lists
  const normalizedApiColumns = projectsColumnList.map(col => col.toUpperCase());
  // Filter config that matches API columns
  const filteredColumnFiltersConfig = columnFiltersConfig.filter(filter => 
    normalizedApiColumns.includes(filter.label.toUpperCase()),
  );
  setColumnFilters(filteredColumnFiltersConfig);
}, [
  projectsColumnList,
]);


// close customModal if succeed
useEffect(()=>{
  if(setColor==="green"){
    notifySuccess(alertMsg[0])
    // api call
    displayAllProjectListDetails({currentView: "Custom"})
    setIsCustomColumnModal(false)
  }
  if(setColor === "red"){
    notifyError(alertMsg[0])
  }
},[showAlert])

 useEffect(()=>{
  // clear all the filters if the projectSelectedTeam is All Projects or All Active
    setTeamFilterLabelTemp(null);
    setLeadFilterLabel(null);
    setStatusFilterLabelTemp(null);
  // For status filter
    if(["All Active","My Active","My Team Active"].includes(localStorage.getItem("projectSelectedTeam"))){
        const projectList = projectListColumnQuery?.status?.split(',').map(Number); // [20, 30, 40]

        const getStatusSelectedOptions = statusOptions?.length > 1 ? statusOptions?.filter(status => 
        projectList?.includes(status.value)
      ): [];
      setStatusFilterLabelTemp(getStatusSelectedOptions);

      const statusFilter = columnFilters.find(filter => filter.key === "statusId");
      if(statusFilter){
        statusFilter.value = null;
      }
    }
  // for lead filter
    if (
  ["My Active", "My Projects"].includes(localStorage.getItem("projectSelectedTeam")) &&
  projectListColumnQuery?.lead
) {
  // Normalize to array of numbers
  const rawLeadList = projectListColumnQuery.lead;
  const projectList = typeof rawLeadList === "string"
    ? rawLeadList.split(',').map(Number)
    : typeof rawLeadList === "number"
      ? [rawLeadList]
      : [];

  console.log("projectList", projectList);

  // Filter lead options based on normalized projectList
  const getLeadSelectedOptions =
    Array.isArray(leadFilterOptions) && leadFilterOptions.length > 1
      ? leadFilterOptions.filter(status => projectList.includes(status?.value))
      : [];

  setLeadFilterLabel(getLeadSelectedOptions);

  // Reset existing projectLead column filter
  const leadFilter = columnFilters.find(filter => filter.key === "projectLead");
  if (leadFilter) {
    leadFilter.value = null;
  }
}

    
  // for team filter
    if(["My Team","My Team Active","ECOM_HO","ECOM_HO_B2B","ECOM_HO_WEB","ECOM_HKG_B2B","ECOM_MDR_B2B","ECOM_US_B2B"].includes(localStorage.getItem("projectSelectedTeam")) && projectListColumnQuery?.team){
let teamListRaw = projectListColumnQuery?.team;
// Ensure teamList is always an array of numbers
let teamList = [];

if (typeof teamListRaw === "string") {
  teamList = teamListRaw.split(',').map(Number);
} else if (Array.isArray(teamListRaw)) {
  teamList = teamListRaw.map(Number);
} else if (typeof teamListRaw === "number") {
  teamList = [teamListRaw];
} // else leave teamList as empty []

const getTeamSelectedOptions =
  Array.isArray(projectTeamOptions) && projectTeamOptions.length > 1
    ? projectTeamOptions.filter(status => teamList.includes(status.value))
    : [];

    setTeamFilterLabelTemp(getTeamSelectedOptions);

      const teamFilter = columnFilters.find(filter => filter.key === "teamId");
      console.log("teamFilter",teamFilter);
      if(teamFilter){
        teamFilter.value = null;
      }
    }


    // update when query modified
    getProjectListDetailsWithQuery(projectListColumnQuery);
  },[projectListColumnQuery])

  useEffect(()=>{
    setTeamFilterLabelTemp(selectedTeamOption)
  },[selectedTeamOption])
  
  useEffect(()=>{
    setLeadFilterLabel(selectedLeadOption)
  },[selectedLeadOption])

  useEffect(()=>{
    setStatusFilterLabelTemp(selectedStatusOption)
  },[selectedStatusOption])


  useEffect(()=>{
    setColumnFilters(prevConfig => prevConfig.map(filter =>{
       if (filter.key === "id") {
        return { ...filter, options: PROJECTIDListOption,isLoading: PROJECTIDLoading }; // Update 'id' options
      }
      if(filter.key === "productId"){
        return { ...filter, options: projectProductsNestedFilterList,isLoading: false }; // Update 'id' options
      }
      if(filter.key === 'itRequestReference'){ // update EDI/API Track
        
        return {...filter, options: trackListOption,isLoading: TrackLoading}
      }
      if(filter.key === 'uoCode'){ // update Uocode
        return {...filter, options: UOCODEListOption || uoCodeListOption,isLoading: uoCodeLoading}
      } 
      return filter;
    }))
  },[trackListOption,uoCodeListOption,PROJECTIDListOption])

useEffect(()=>{
  projectListSearchFilterOption({inputValue:"",filterKey:"lead"})
  projectListSearchFilterOption({inputValue:"",filterKey:"title"})
  projectListSearchFilterOption({inputValue:"",filterKey:"track"})
  projectListSearchFilterOption({inputValue:"",filterKey:"uoCode"})
  projectListSearchFilterOption({inputValue:"",filterKey:"partner"})
  projectListSearchFilterOption({inputValue:"",filterKey:"crmId"})
  projectListSearchFilterOption({inputValue:"",filterKey:"platform"})

  projectListSearchFilterOption({inputValue:"",filterKey:"partnerCode"})
  projectListSearchFilterOption({inputValue:"",filterKey:"partnerType"})
  projectListSearchFilterOption({inputValue:"",filterKey:"partnerId"})
  projectListSearchFilterOption({inputValue:"",filterKey:"platformId"})

    displayAllProjectListDetails({...projectListColumnQuery})
},[])

useEffect(()=>{
    return()=>{
      debouceProjectSearchFilter.cancel();
    }
},[])
useEffect(()=>{
    return()=>{
      debouceProjectListSearchFilterOption.cancel();
    }
},[])



useEffect(()=>{
  if(isCustomColumnOpen && alertMsg[0] === "The Users doesn't have custom column"){
    setIsCustomColumnModal(true)
  }
  
},[isCustomColumnOpen,alertMsg])

useEffect(()=>{
    const newFormPath = location.pathname === "/v2/projects/show/new"
    if(newFormPath){
      setIsNewProjectModal(true)
    }
},[location])


// useEffect(()=>{
//   if(projectsViewSelection === "Default" && activeRef.current === true){
//     setActiveTab("1")
//   }else if(projectsViewSelection === "Custom"  && activeRef.current === true){
//     setActiveTab("2")
//   }
//   console.log("activeRef.current",activeRef.current);
//   activeRef.current = false;
// },[projectsViewSelection])
useEffect(() => {
  // if (!activeRef.current) return;

  if (projectsViewSelection === "Default" && activeRef.current === true) {
    setActiveTab((prev)=>prev !== "1"? "1" : prev);
    activeRef.current = false; // Prevent future updates
  } else if (projectsViewSelection === "Custom" && activeRef.current === true) {
    // setActiveTab("2");
    setActiveTab((prev)=>prev !== "2"? "2" : prev);
    activeRef.current = false; // Prevent future updates
  }
}, [projectsViewSelection]);

useEffect(()=>{
    loadFiltersFromLocalStorage()
},[])

  return (
    <>
    {isNewProjectModalOpen && 
    <NewProjectsForm
      showModal={isNewProjectModalOpen}
      setShowModal={setIsNewProjectModal} 
      onSubmit={()=>{}}
      />
    }
    {isCustomColumnModalOpen && 
    <CustomColumnModal 
      onClose={()=>setIsCustomColumnModal(false)} 
      isLoading={isCustomColumnLoading}
      customColumnData={customColumnListDetails}
      defaultCustomColumnData={[]}
      customColumnAPI={getCustomColumnListDetails}
      isUpdateConfirmLoading={isUpdateCustomColumnLoading}
      updateCustomColumnAPI={updateCustomColumn}
      />
    }
      <div className="d-flex filtertable justify-content-between align-items-center mt-2 flex-wrap">
  {/* Left - New Project Request */}
  <div className="filter-btn mt-1">
    <Button variant="danger" onClick={()=>setIsNewProjectModal(true)} disabled={isProjectListLoading}>
      <IconPlaylistAdd size={22} /> &nbsp; New Project Request
    </Button>
  </div>

  {/* Right - Tabs + Columns + Export */}
  <div className="d-flex align-items-center gap-5 mt-1 flex-wrap">
    <div>
      <CustomTabs tab1="DEFAULT" tab2="CUSTOM" activeTab={activeTab} handleTabSelect={handleTabSelect}
      isDisabled={isProjectListLoading}
      />
    </div>
    <div>
      <Button variant="outline"
      onClick={handleCustomColumn}
      >
        <IconSettings size={22} /> &nbsp; COLUMNS
      </Button>
    </div>
    <div>
    <Button variant="outline" className="rounded-circle px-2 d-flex align-items-center justify-content-center" onClick={handleGenerateExcell}
    style={{ width: "40px", height: "40px" }}
    // disabled={isLoader}
    >
      <OverlayTrigger placement="top" overlay={renderTooltip}>
         <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>

        {isLoader?(
          <Spinner animation="border" variant="outline" size="sm"/>
        ):(
          <IconDownload size={22} />
        )}
         </span>
      </OverlayTrigger>
      </Button>
    </div>
  </div>
</div>

    <div className=''>
      <TableContainer>
      <ResponsiveTable
       id="enrichTable"
        role="grid"
        aria-describedby="ProjectsTable_info"
        cellPadding={0}
        cellSpacing={0}
        className="table card-table table-vcenter table-hover table-responsive"
        border={0}
    >
        {isProjectListLoading || isProjectFilterLoading ? (
            <ShipLoaderComponent/>
        ):(
            <>
    <TableHeadSort props={projectsColumnList} tableType="Projects List Page" sortColumn={currentSortColumn} sortDirection={currentSortDirection} handleSortClick={handleColumnSort}>
      {(!isProjectListLoading && !isProjectFilterLoading) && (
    <motion.tr
      initial={{ opacity: 0, y: -10}}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
    {columnFilters?.map((filter, idx) => (
      <th key={idx}
      className='pt-0'
      >
        {filter.key === "updatedAt" ? (
          customInputField(filter,handleOnChange,"updatedAt")
        ):filter.key === "productId" ? (
          <CustomNestedAsyncSelect 
            initialData={filter.options}
            meta={filter}
            handleOnChange={handleOnChange}
            />
        ) : filter.key === "milestoneUpdatedAt" ? (
          customMilestoneField(filter,handleOnChange,"milestoneUpdatedAt")
        ) : filter.key === "view" ? (
          // TODO: clear all filter will be handled later
          <>
         {/* <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '35px', height: '35px' }} className="icon-highlight icon-eye" onClick={()=>handleClearAllFilter()}> */}
  {/* <IconFilterFilled size={30} color="white" />
  <IconCircleXFilled
    size={20}
    color={["All Projects","All Projects",].includes(localStorage?.getItem("projectSelectedTeam")) ? "#04246a" :"grey"}
    style={{
      position: 'absolute',
      bottom: '-4px', // adjust to control how far outside
      right: '0px',
    }}
  /> */}
  <div>
</div>
          </>
        ): filter.key === "projectLead"?(
          <Select
          options={filter.options || []}
          onChange={(value, action) => handleOnChange(value, action, filter?.key)}
          onInputChange={(inputValue) => {
            handleSearchableInput(inputValue,filter.filterKey);
          }}
          // value={filter.defaultValue}
          placeholder={null}
          styles={customStyles}
          components={{
            // DropdownIndicator: () => null,
            // IndicatorSeparator: () => null,
            ValueContainer
          }}
          isClearable={true}
          isMulti={true}
          isSearchable={true||filter.isSearchable}
          hideSelectedOptions={false}
          closeMenuOnSelect={true}
          // blurInputOnSelect={true}
          menuPortalTarget={document.body}
          name={filter?.filterKey}
          isLoading={filter?.isLoading || false}
          // value = {filter?.value ? projectListColumnQuery?.lead && filter?.value : projectListColumnQuery?.lead && leadFilterLabel }
          value = {filter?.value ? projectListColumnQuery?.lead ? filter?.value : null : projectListColumnQuery?.lead  ? leadFilterLabel :null}
          defaultValue={filter?.defaultValue()}
          menuIsOpen={openMenus[filter.key] || ""}
          onMenuOpen={() => toggleMenu(filter.key, true)}
          onMenuClose={() => toggleMenu(filter.key, false)}
          required
          menuShouldBlockScroll={true}
          menuPosition="fixed"
          isDisabled={["My Projects","My Active"].includes(localStorage.getItem("projectSelectedTeam")) }
          />
        ): filter.key === "teamId" ? (
          <Select
          options={filter.options || []}
          onChange={(value, action) => handleOnChange(value, action, filter?.key)}
          placeholder={null}
          styles={customStyles}
          components={{
            // DropdownIndicator: () => null,
            // IndicatorSeparator: () => null,
            ValueContainer
          }}
          isClearable={true}
          isMulti={true}
          isSearchable={true||filter.isSearchable}
          hideSelectedOptions={false}
          closeMenuOnSelect={true}
          // blurInputOnSelect={true}
          menuPortalTarget={document.body}
          name={filter?.filterKey}
          isLoading={filter?.isLoading || false}
          // value={teamFilterLabelTemp || selectedTeamOption}
          // value={filter?.value}
          value={filter?.value ? projectListColumnQuery?.team ? filter?.value :null : projectListColumnQuery?.team ?  teamFilterLabelTemp : null } 
          menuIsOpen={openMenus[filter.key] || ""}
          onMenuOpen={() => toggleMenu(filter.key, true)}
          onMenuClose={() => toggleMenu(filter.key, false)}
          required
          menuShouldBlockScroll={true}
          menuPosition="fixed"
          isDisabled={["My Team","My Team Active","ECOM_HO","ECOM_HO_B2B","ECOM_HO_WEB","ECOM_HKG_B2B","ECOM_MDR_B2B","ECOM_US_B2B"].includes(localStorage.getItem("projectSelectedTeam"))}
          />
        ): filter.key === "statusId" ? (
          <Select
          options={filter.options || []}
          onChange={(value, action) => handleOnChange(value, action, filter?.key)}
          placeholder={null}
          styles={customStyles}
          components={{
            ValueContainer
          }}
          isClearable={true}
          isMulti={true}
          isSearchable={true||filter.isSearchable}
          hideSelectedOptions={false}
          closeMenuOnSelect={true}
          menuPortalTarget={document.body}
          name={filter?.filterKey}
          isLoading={filter?.isLoading || false}
          value={filter?.value ? projectListColumnQuery?.status ? filter?.value :null : projectListColumnQuery?.status ? statusFilterLabelTemp : null } 
          menuIsOpen={openMenus[filter.key] || ""}
          onMenuOpen={() => toggleMenu(filter.key, true)}
          onMenuClose={() => toggleMenu(filter.key, false)}
          required
          menuShouldBlockScroll={true}
          menuPosition="fixed"
          isDisabled={!projectListColumnQuery.view && (projectListColumnQuery?.status) || ["My Active","All Active","My Team Active"].includes(localStorage.getItem("projectSelectedTeam"))}
          />
        ):
        filter.inputSearch ? (
          <CustomInputAsyncSelect filterList={filter.options || []} handleSearchInput={handleSearchableInput} meta={filter}
          handleOnChange={handleOnChange}
          defaultValue={filter?.defaultValue}
          />
        ):(
        <CustomAsyncSelect filterList={filter.options} handleOnChange={handleOnChange} meta={filter} />
      )}
      </th>
    ))}
    {/* <th/>  */}
    {/* View icon column */}
        </motion.tr>
      )}
        </TableHeadSort>
        {isProjectTableListLoading || columnFilters.length < 1 ? (
            <ShipLoaderComponent/>
        ):(
      <tbody>
        {!isProjectListLoading && projectsTableDataList?.length < 1 ? 
        (
          <BrokenShipLoaderComponent/>
        )
        :projectsTableDataList.map((item, idx) => (
          <motion.tr
          key={idx}
          initial={{ opacity: 0, y: -10}}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* {columnFilters?.map((column,colIdx)=>(
              <td key={colIdx} className='text-center border-end'>
                <div>{column?.key}</div>
                {column.handleUI(item[column?.key],item?.productColor) || "-"}
              </td>
            ))} */}
            {columnFilters?.map((column, colIdx) => (
  <td key={colIdx} className="text-center border-end">
    {column.key === "view" ? (
      <Link to={`/v2/projects/show/${item.id}`} target='_blank' rel="noopener noreferrer">
        <div className="d-inline-start">
          <IconEye
            className="icon-eye mx-1"
            style={{
              zIndex: 0,
              position: "sticky",
              top: "13px",
            }}
          />
        </div>
      </Link>
    ) : (
      column.handleUI?.(item[column.key], item?.productColor) || "-"
    )}
  </td>
))}

          </motion.tr>
        ))}
      </tbody>
        )}
    </>
        )}
      </ResponsiveTable>
      </TableContainer>
                  {/* pagination */}
       <div className="d-flex  justify-content-between pagination-ui">
            <div className="mt-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
              currentPage === 1
                ? projectsTableDataList.length === 0
                  ? 0
                  : currentPage
                : (currentPage - 1) * 25 + 1
            } to ${
              currentPage * 25 - 1 >= totalCount ? totalCount : currentPage * 25
            } of ${totalCount} Entries`}</div>

            <div className="pagination-container">
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handleGoToFirstPage}
                  disabled={currentPage === 1}
                  title="Go to the first page"
                >
                  {"|<<"}
                </button>
              </div>
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handlePageControlClick}
                  disabled={currentPage === 1}
                >
                  {"<<"}
                </button>
              </div>
              <div className="pagination-pages">
                {paginationRange.map((page, index) => (
                  <input
                    key={index}
                    type="button"
                    value={page}
                    className={`pagination-button pageNumber ${
                      page === currentPage ? "active" : ""
                    }`}
                    onClick={(e) => handlePageClick(e)}
                  />
                ))}
              </div>
              <div>

              <button
                className="pagination-button switchPage nextPage"
                onClick={handlePageControlClick}
                // disabled={paginationRange.lastIndexOf(currentPage) === 4}
                disabled={paginationRange[paginationRange.length - 1] === currentPage}
              >
                {">>"}
              </button>
            </div>
              <div className="pagination-controls">
                <button
                  className="pagination-button switchPage nextPage"
                  onClick={handleGoToLastPage}
                  disabled={paginationRange[paginationRange.length - 1] === currentPage}
                  title="Go to the last page"
                >
                  {">>|"}
                </button>
              </div>
              </div>
       </div>
   </div>
    </>
  )
}

// Create a styled container to constrain the table
const TableContainer = styled.div`
  width: 100%;
  // overflow-x: auto;
  position: relative;
`;

const ResponsiveTable = styled(Table)`
  width: 100%;
  min-width: 800px; // Set a minimum width for the table
  table-layout: fixed; // This helps with consistent column widths
`;
export default ProjectsListTable