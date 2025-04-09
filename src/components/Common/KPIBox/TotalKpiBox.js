import React, { useState, useEffect, useRef, useMemo } from "react";
import styled from "styled-components";
import axios from "axios"; // Assuming axios is used for API calls
import NumberTransition from "../Animations/NumberTransition";
import { getTeamId, getUserId } from "../utils/localStorage";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { handleTeamCountryIcon } from "../../Enrichment/utils/tableUI";

const TotalKpiBox = ({ initialTitle = "ALL PROJECTS", apiURL,statusBoxAPIURL,totalCount,dropDownListOptions,isLoading}) => {
  const {handleProjectListQueryChange,projectListColumnQuery} = useProjectContext();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(initialTitle);
  const [totalNumber, setTotalNumber] = useState(totalCount);
  const [teamOptions, setAllOptions] = useState([
    // "ALL PROJECTS",
    // "My Projects",
    // "My Team Projects",
    // "B2B_INDIA",
    // "B2B_HKG",
    // "B2B_US"
    "ALL Projects",
    "All Active",
    "My Projects",
    "My Team",
    ...dropDownListOptions,

  ]);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);




  const getQueryFromOption = (option) => {
    switch (option) {
      case "All Active":
        return { status: "20,30,40" };
      case "My Projects":
        return { lead:getUserId() };
      case "My Team":
        return {team: getTeamId() };
      case "My Active":
        return {lead:getUserId(), status: "20,30,40" };
      case "My Team Active":
        return {team: getTeamId(), status: "20,30,40" };
      case "ECOM_HO":
        return {team: 1001 };
      case "ECOM_HO_B2B":
        return { team: 1002 };
      case "ECOM_HO_WEB":
        return { team:1003 };
      case "ECOM_HKG_B2B":
        return { team:1004 };
      case "ECOM_MDR_B2B":
        return { team:1005 };
      case "ECOM_US_B2B":
        return { team:1006 };
      default:
        return { view: "All Projects" };
    }
  };

  useEffect(()=>{
    setAllOptions(()=>{
      return ["ALL Projects","All Active","My Projects","My Team","My Active","My Team Active",...dropDownListOptions] 
    })
  },[dropDownListOptions])

  // Mock API function - replace with your actual API implementation


  // Mock response for demonstration - remove in production
const animatedCount = useMemo(() => {
  return (
    <NumberWrapper>
      {totalCount > 0 ? (
        <NumberTransition isVisible={true}>{totalCount}</NumberTransition>
      ) : (
        <span>0</span>
      )}
    </NumberWrapper>
  );
}, [totalCount]);


  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  useEffect(()=>{
      setTotalNumber(totalCount)
  },[totalCount])


    // Call API when selected option changes
  useEffect(() => {
    if(selectedOption){
      const query = getQueryFromOption(selectedOption);
      // if(query?.team && query?.lead){
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
      //   // handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'team'},{label:query?.team,value:query?.team})
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'lead'},{label:query?.lead,value:query?.lead})
      // }
      if(selectedOption === "All Projects"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'status'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'view'},{label:'All Projects',value:'All Projects'})
      }else if(selectedOption === "All Active"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'status'},{label:query.status,value:query.status})
      }else if(selectedOption === "My Projects"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'status'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'lead'},{label:query?.lead,value:query?.lead})
      }else if(selectedOption === "My Team"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'status'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'team'},{label:query?.team,value:query?.team})
      }else if(selectedOption === "My Active"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'status'},{label:query?.status,value:query?.status})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'lead'},{label:query?.lead,value:query?.lead})
      }else if(selectedOption === "My Team Active"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'team'},{label:query?.team,value:query?.team})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'status'},{label:query?.status,value:query?.status})
      }else if(selectedOption === "ECOM_HO" || selectedOption === "ECOM_HO_B2B" || selectedOption === "ECOM_HO_WEB" || selectedOption === "ECOM_HKG_B2B" || selectedOption === "ECOM_MDR_B2B" || selectedOption === "ECOM_US_B2B"){
        handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
        handleProjectListQueryChange({action:'clear',option:undefined,name:'status'},{label:'',value:''})
        handleProjectListQueryChange({action:'select-option',option:undefined,name:'team'},{label:query?.team,value:query?.team})
      }
      
      
      
      
      // else if(query?.team){
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'team'},{label:query?.team,value:query?.team})
      // }else if(query?.lead){
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'view'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'lead'},{label:query?.lead,value:query?.lead})
      // }else if(query?.view){
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'team'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'clear',option:undefined,name:'lead'},{label:'',value:''})
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'view'},{label:'All Projects',value:'All Projects'})
      // }else if(query?.status){
      //   handleProjectListQueryChange({action:'select-option',option:undefined,name:'status'},{label:query?.status,value:query?.status})
      // }
      // apiURL(query);
      statusBoxAPIURL(query);
    }
       
  }, [selectedOption]);


  return (
    <WrapperText ref={dropdownRef}>
      <FlexRow>
        <ContentBox>
          <h1>{animatedCount}</h1>
          <DropdownContainer>
            <StyledDropdownTitle 
              onClick={() => setIsOpen(!isOpen)}
              isOpen={isOpen}
            >
              <span style={{fontSize:selectedOption.length>13?'1.5rem':'1.7rem'}}>
                {selectedOption?.toUpperCase()}
              </span>
              <DropdownArrow isOpen={isOpen}>▼</DropdownArrow>
            </StyledDropdownTitle>
            
            {isOpen && (
              <DropdownList>
                {teamOptions.map((option, index) => (
                  <React.Fragment key={index}>

                  <DropdownItem 
                    key={index} 
                    onClick={() => handleOptionClick(option)}
                    isSelected={option === selectedOption}
                  >
                    {option} &nbsp;
                    {handleTeamCountryIcon(option)}
                  </DropdownItem>
                  {[1,5].includes(index) && <DropdownDivider />}
                  </React.Fragment>
                ))}
              </DropdownList>
            )}
          </DropdownContainer>
        </ContentBox>
      </FlexRow>
    </WrapperText>
  );
};

const DropdownDivider = styled.div`
  height: 1px;
  background-color: #ccc;
  margin: 0.5rem 0;
  opacity: 0.5;
`;
const FlexRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
  user-input: none; 
`;

const NumberWrapper = styled.div`
  min-width: 60px; /* Adjust based on max digit count */
  text-align: right;
  font-size: clamp(1.5rem, 4vw, 4rem);
  line-height: 1;
  font-family: "Antonio", sans-serif;
  color: red;
`;

const WrapperText = styled.div`
  h1 {
    color: red;
    font-size: clamp(1.5rem, 4vw, 4rem);
    line-height: 1;
    font-family: "Antonio", sans-serif;
    margin-bottom: 0px;
  }
  h3 {
    color: #04246a;
    font-size: clamp(1rem, 1.6vw, 1.8rem);
    font-family: "Antonio", sans-serif;
    font-weight: 400;
    margin-bottom: 0px;
  }
  
  @media (min-width: 1200px) {
    h3 {
      font-size: 1.5rem;
    }
  }
  
  @media (min-width: 1600px) {
    h3 {
      font-size: 1.7rem;
    }
  }
`;

const ContentBox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
`;

const DropdownContainer = styled.div`
  position: relative;
  cursor: pointer;
`;

const StyledDropdownTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #04246a;
  transition: color 0.2s;
  &:hover {
    color: #0056b3;
  }
`;

const DropdownArrow = styled.span`
  font-size: 0.8rem;
  transition: transform 0.3s ease;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0)'};
  margin-left: 4px;
`;

const DropdownList = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 180px;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  margin-top: 5px;
`;

const DropdownItem = styled.div`
  padding: 10px 15px;
  cursor: pointer;
  transition: background-color 0.2s;
  background-color: ${props => props.isSelected ? '#f0f7ff' : 'transparent'};
  
  &:hover {
    background-color: #f5f5f5;
  }
`;

export default TotalKpiBox;