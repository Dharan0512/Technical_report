import React, { useState, useEffect, useRef, useMemo } from "react";
import styled from "styled-components";
import axios from "axios"; // Assuming axios is used for API calls
import NumberTransition from "../Animations/NumberTransition";
import { getTeamId, getUserId } from "../utils/localStorage";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import { handleTeamCountryIcon } from "../../Enrichment/utils/tableUI";

const TotalKpiBox = ({
  initialTitle = "All PROJECTS",
  apiURL,
  statusBoxAPIURL,
  totalCount,
  dropDownListOptions,
  isLoading,
}) => {
  const { handleProjectListQueryChange, projectListColumnQuery } =
    useProjectContext();
  const [isOpen, setIsOpen] = useState(false);
  const getSelectedTeamFromLocalstorage = localStorage.getItem("userSelectedProjectOption")
  const [selectedOption, setSelectedOption] = useState(getSelectedTeamFromLocalstorage || initialTitle);
  const [totalNumber, setTotalNumber] = useState(totalCount);
  const [teamOptions, setAllOptions] = useState([
    "All Projects",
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
      case "All Projects":
        return { view: "All Projects" };
      case "All Active":
        return { status: "20,30,40" };
      case "My Projects":
        return { lead: getUserId() };
      case "My Team":
        return { team: getTeamId() };
      case "My Active":
        return { lead: getUserId(), status: "20,30,40" };
      case "My Team Active":
        return { team: getTeamId(), status: "20,30,40" };
      case "ECOM_HO":
        return { team: 1001 };
      case "ECOM_HO_B2B":
        return { team: 1002 };
      case "ECOM_HO_WEB":
        return { team: 1003 };
      case "ECOM_HKG_B2B":
        return { team: 1004 };
      case "ECOM_MDR_B2B":
        return { team: 1005 };
      case "ECOM_US_B2B":
        return { team: 1006 };
      default:
        return { view: "All Projects" };
    }
  };

  useEffect(() => {
    setAllOptions(() => {
      return [
        "All Projects",
        "All Active",
        "My Projects",
        "My Active",
        "My Team",
        "My Team Active",
        ...dropDownListOptions,
      ];
    });
  }, [dropDownListOptions]);

  // Mock API function - replace with your actual API implementation

  // Mock response for demonstration - remove in production
  const animatedCount = useMemo(() => {
    return (
      <NumberWrapper>
        {totalCount > 0 ? (
          <NumberTransition isVisible={true}>{totalCount}</NumberTransition>
        ) : (
          <h1>0</h1>
        )}
      </NumberWrapper>
    );
  }, [totalCount]);

  const handleOptionClick = (option,e) => {
    localStorage.setItem("userSelectedProjectOption",option)
    setSelectedOption(option);
    setIsOpen(false);
    e.stopPropagation(); // Prevent the dropdown from closing immediately
  };

  useEffect(() => {
    setTotalNumber(totalCount);
  }, [totalCount]);

 
const queryFromSelectedOption = useMemo(() => {
  if (!selectedOption) return null;
  return getQueryFromOption(selectedOption);
}, [selectedOption]);
useEffect(() => {
  if (!queryFromSelectedOption || !selectedOption) return;

  const query = queryFromSelectedOption;
  const clearField = (name) =>
    handleProjectListQueryChange({ action: "clear", option: undefined, name }, { label: "", value: "" });

  const selectField = (name, label, value) =>
    handleProjectListQueryChange({ action: "select-option", option: undefined, name }, { label, value });

//   [
//   "projectId",
//   "lead",
//   "crmId",
//   "type",
//   "priority",
//   "product",
//   "channel",
//   "channelType",
//   "messageType",
//   "platform",
//   "partner",
//   "partnerType",
//   "partnerCode",
//   "uoCode",
//   "category",
//   "Segment",
//   "title",
//   "shipcompCode",
//   "tags",
//   "region",
//   "Track",
//   "status",
//   "milestoneIds",
//   "StrategicAccount",
//   "milestoneUpdatedAt",
//   "team",
//   "weather",
//   "updatedAt",
//   "view"
// ].forEach(clearField)
  switch (selectedOption) {
    case "All Projects":
      ["view", "team", "lead", "status","priority"].forEach(clearField);
      selectField("view", query.view, query.view);
      break;

    case "All Active":
      selectField("view", "All Active", "All Active");
      ["team", "lead"].forEach(clearField);
      selectField("status", query.status, query.status);
      break;

    case "My Projects":
      ["view", "team", "status"].forEach(clearField);
      selectField("lead", query?.lead, query?.lead);
      break;

    case "My Team":
      ["view", "lead", "status"].forEach(clearField);
      selectField("team", query?.team, query?.team);
      break;

    case "My Active":
      ["view", "team"].forEach(clearField);
      selectField("status", query?.status, query?.status);
      selectField("lead", query?.lead, query?.lead);
      break;

    case "My Team Active":
      ["view", "lead"].forEach(clearField);
      selectField("team", query?.team, query?.team);
      selectField("status", query?.status, query?.status);
      break;

    default:
      if (
        [
          "ECOM_HO",
          "ECOM_HO_B2B",
          "ECOM_HO_WEB",
          "ECOM_HKG_B2B",
          "ECOM_MDR_B2B",
          "ECOM_US_B2B",
        ].includes(selectedOption)
      ) {
        // ["view", "team", "lead", "status"].forEach(clearField);
        selectField("team", query?.team, query?.team);
      }
      break;
  }

  statusBoxAPIURL(query);
}, [queryFromSelectedOption, selectedOption]);


  return (
    <WrapperText ref={dropdownRef}>
      <FlexRow>
        <ContentBox>
          <h1>{animatedCount}</h1>
          <div></div>
          <DropdownContainer>
            <StyledDropdownTitle
              onClick={() => setIsOpen(!isOpen)}
              isOpen={isOpen}
            >
              <span
                style={{
                  // fontSize: selectedOption.length > 13 ? "1.5rem" : "1.7rem",
                }}
              >
                <SelectedOptionText>

                {selectedOption?.toUpperCase()}
                </SelectedOptionText>
              </span>
              <DropdownArrow isOpen={isOpen}>▼</DropdownArrow>
            </StyledDropdownTitle>

            {isOpen && (
              <DropdownList>
                {teamOptions.map((option, index) => (
                  <React.Fragment key={index}>
                    <DropdownItem
                      key={index}
                      onClick={(e) => handleOptionClick(option,e)}
                      isSelected={option === selectedOption}
                    >
                      {option} &nbsp;
                      {handleTeamCountryIcon(option)}
                    </DropdownItem>
                    {[1, 5].includes(index) && <DropdownDivider />}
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
  justify-content: space-around;
  align-items: baseline;
  gap: 2px;

  * > h1{
    display: inline-flex;
  }
`;

const DropdownContainer = styled.div`
  position: relative;
  cursor: pointer;
  min-width: 100px;
  max-width: 100%;
  width: fit-content;
  user-select: none;
`;

const StyledDropdownTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0px;
  cursor: pointer;
  color: #04246a;
  transition: color 0.2s;
  &:hover {
    color: #0056b3;
  }
`;

const SelectedOptionText = styled.span`
  white-space: nowrap;
  // overflow: hidden;
  text-overflow: ellipsis;
  display: inline-block;
  max-width: 180px; /* You can tweak this width or make it % based on parent */
  font-size: clamp(0.9rem, 1.6vw, 1.6rem);
  font-weight: 500;
  font-family: "Antonio", sans-serif;
`;

const DropdownArrow = styled.span`
  font-size: 0.8rem;
  transition: transform 0.3s ease;
  transform: ${(props) => (props.isOpen ? "rotate(180deg)" : "rotate(0)")};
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
  background-color: ${(props) =>
    props.isSelected ? "#f0f7ff" : "transparent"};

  &:hover {
    background-color: #f5f5f5;
  }
`;

export default TotalKpiBox;
