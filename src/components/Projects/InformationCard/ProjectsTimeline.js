import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Container } from 'react-bootstrap';
import CustomRow from '../../Common/BootStrap/Row';
import CustomCol from '../../Common/BootStrap/Col';

export default function ProjectTimeline({ dates,isOnboardingModule=false,isProjectModule=false }) {
   const transformApiDataToTimelineFormats = (apiDates) => {
  return [
    { label: 'REQUESTED', value: apiDates?.requestedDate || "-", status: 'past' },
    { label: 'VALIDATED', value: apiDates?.validatedDate || "-", status: determineStatus(apiDates, 'validated') },
    { label: 'EST. START', value: apiDates?.estimatedStartDate || "-", status: determineStatus(apiDates, 'estStart') },
    { label: 'ACT. START', value: apiDates?.actualStartDate || "-", status: determineStatus(apiDates, 'actStart') },
    { label: 'EST. END', value: apiDates?.estimatedEndDate || "-", status: determineStatus(apiDates, 'estEnd') },
    { label: 'ACT. END', value: apiDates?.actualEndDate || "-", status: determineStatus(apiDates, 'actEnd') }
  ];
};   
const labelMap = isProjectModule ?{
  requestedDate: "REQUESTED",
  validatedDate: "VALIDATED",
  estimatedStartDate: "EST. START",
  actualStartDate: "ACT. START",
  estimatedEndDate: "EST. END",
  actualEndDate: "ACT. END"
} : {
  requestedDate: "REQUESTED",
  validatedDate: "VALIDATED",
  actualStartDate: "ACT. START",
  actualEndDate: "ACT. END",
};

const keyToStatusType = isProjectModule ?{
  requestedDate: "requested",
  validatedDate: "validated",
  estimatedStartDate: "estStart",
  actualStartDate: "actStart",
  estimatedEndDate: "estEnd",
  actualEndDate: "actEnd"
} : {
  requestedDate: "requested",
  validatedDate: "validated",
  actualStartDate: "actStart",
  actualEndDate: "actEnd"
};
const keyToColor = {
 requestedDate: '#e5e7eb',
 validatedDate: '#fefce8',
 estimatedStartDate: '#dbeafe',
 actualStartDate: '#bbf7d0',
 estimatedEndDate: '#bfdbfe',
 actualEndDate: '#fecaca'
}

const transformApiDataToTimelineFormat = (apiDates)=>{
    return Object.entries(labelMap).map(([key, label]) => ({
        label,
        value: apiDates[key] || "-",
        status: determineStatus(apiDates[key], keyToStatusType[key]),
        color: keyToColor[key]
    }));
}

const [timelineData, setTimelineData] = useState([]);

function determineStatus(dates, stage) {
  // Your logic to determine if a stage is past, current, or future
  // ...
  switch (dates && stage) {
    case "requested"  :
        return "requested"     
    case "validated" :
        return "validated"
    case "estStart":
        return "estStart"
    case "actStart" :
        return "actStart"
    case "estEnd" :
        return "estEnd"
    case "actEnd":
        return "actEnd"
    default:
        return "disabled"
  }

};
  useEffect(() => {
    if (dates) {
      // Format dates in the order they should appear
      setTimelineData(transformApiDataToTimelineFormat(dates));
    //   setTimelineData(formattedDates(dates));
    }
  }, [dates]);

  return (
    // <div>{timelineData}</div>
    // <Container>
      <CustomRow className={"mx-2"}>
        <CustomCol>
          <TimelineContainer>
            <TimelineHeader>
              {timelineData?.map((header, index) => (
                <HeaderItem key={index} isFirst={index === 0}>
                  {header?.label}
                </HeaderItem>
              ))}
            </TimelineHeader>
            
            <ChevronTimeline>
              {timelineData?.map((item, index) => (
                <ChevronItem
                  key={index}
                  className={`chevron ${item.status}`}
                  tabIndex="0"
                >
                  <div>{item.value}</div>
                </ChevronItem>
              ))}
            </ChevronTimeline>
          </TimelineContainer>
        </CustomCol>
      </CustomRow>
    // </Container>
  );
}

// Helper function to get the arrow color based on the box color
function getComputedArrowColor(bgColorClass) {
  const colorMap = {
    'bg-gray-200': '#e5e7eb',
    'bg-yellow-50': '#fefce8',
    'bg-blue-100': '#dbeafe',
    'bg-green-200': '#bbf7d0',
    'bg-blue-200': '#bfdbfe',
    'bg-red-200': '#fecaca'
  };
  
  return colorMap[bgColorClass] || bgColorClass.replace('bg-', '');
}

// Example usage with dates matching your image
const exampleDates = {
  requestedDate: "01-FEB-2024",
  validatedDate: "01-FEB-2024",
  estimatedStartDate: "01-FEB-2024",
  actualStartDate: "01-FEB-2024",
  estimatedEndDate: "01-FEB-2024",
  actualEndDate: "01-FEB-2024"
};

const TimelineContainer = styled.div`
  width: 100%;
  padding: 20px 0;
`;

const TimelineHeader = styled.div`
  display: flex;
  margin-bottom: 5px;
  width: 100%;
`;

const HeaderItem = styled.div`
  flex: 1;
  text-align: left;
  font-weight: bold;
  color: #182433;
  font-size: 0.75rem;
  margin-left: ${props => props.isFirst ? '0' : '-18px'};
`;

const ChevronTimeline = styled.ol`
  container-type: inline-size;
  container-name: chevronTimeline;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  justify-content: space-between;
  width: 100%;
  min-height: 50px;
  max-height: 65px;
  height: 100%;
  padding: 0;
  list-style-type: none;
  margin: 0;

  @container chevronTimeline (width < 550px) {
    & li:has(~ .current),
    & .current ~ li,
    &:not(:has(.current)) li:not(:first-child) {
      flex: 0;
      transition: 1s;
    }

    & li:has(~ .current) div,
    & .current ~ li div,
    &:not(:has(.current)) li:not(:first-child) div {
      opacity: 0;
      display: none;
    }

    & li:has(~ .current):focus,
    & li:has(~ .current):hover,
    & .current ~ li:focus,
    & .current ~ li:hover,
    &:not(:has(.current)) li:not(:first-child):hover,
    &:not(:has(.current)) li:not(:first-child):focus {
      flex: 1;
      transition: 1s;
    }

    & li:has(~ .current):focus div,
    & li:has(~ .current):hover div,
    & .current ~ li:focus div,
    & .current ~ li:hover div,
    &:not(:has(.current)) li:not(:first-child):hover div,
    &:not(:has(.current)) li:not(:first-child):focus div {
      opacity: 1;
      transition: 1s 0.5s;
      display: flex;
    }
  }

  @container chevronTimeline (width >= 550px) and (width < 850px) {
    &:has(> *:nth-child(7)) li:has(~ .past + .current),
    &:has(> *:nth-child(7)) .current + .future ~ .future,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3),
    &:has(> *:nth-child(7)):not(:has(.current)) li:not(:first-child) {
      flex: 0;
    //   min-width: 20px;
      transition: 1s;
    }

    &:has(> *:nth-child(7)) li:has(~ .past + .current) div,
    &:has(> *:nth-child(7)) .current + .future ~ .future div,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3) div {
      opacity: 0;
      display: none;
    }

    &:has(> *:nth-child(7)) li:has(~ .past + .current):focus,
    &:has(> *:nth-child(7)) li:has(~ .past + .current):hover,
    &:has(> *:nth-child(7)) .current + .future ~ .future:focus,
    &:has(> *:nth-child(7)) .current + .future ~ .future:hover,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3):focus,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3):hover,
    &:has(> *:nth-child(7)):not(:has(.current)) li:not(:first-child):focus,
    &:has(> *:nth-child(7)):not(:has(.current)) li:not(:first-child):hover {
      flex: 1;
      transition: 1s;
    }

    &:has(> *:nth-child(7)) li:has(~ .past + .current):focus div,
    &:has(> *:nth-child(7)) li:has(~ .past + .current):hover div,
    &:has(> *:nth-child(7)) .current + .future ~ .future:focus div,
    &:has(> *:nth-child(7)) .current + .future ~ .future:hover div,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3):focus div,
    &:has(> *:nth-child(7)) .future + .future:nth-child(n + 3):hover div,
    &:has(> *:nth-child(7)):not(:has(.current)) li:not(:first-child):focus div,
    &:has(> *:nth-child(7)):not(:has(.current)) li:not(:first-child):hover div {
      opacity: 1;
      transition: 1s 0.5s;
      display: flex;
    }
  }

  @container chevronTimeline (width >= 850px) {
    &:has(> *:nth-child(9)) li:has(~ .past + .current),
    &:has(> *:nth-child(9)) .current + .future ~ .future,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child) {
      flex: 0;
      transition: 1s;
    }

    &:has(> *:nth-child(9)) li:has(~ .past + .current) div,
    &:has(> *:nth-child(9)) .current + .future ~ .future div,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child) div {
      opacity: 0;
      display: none;
    }

    &:has(> *:nth-child(9)) li:has(~ .past + .current):focus,
    &:has(> *:nth-child(9)) li:has(~ .past + .current):hover,
    &:has(> *:nth-child(9)) .current + .future ~ .future:focus,
    &:has(> *:nth-child(9)) .current + .future ~ .future:hover,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child):focus,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child):hover {
      flex: 1;
      transition: 1s;
    }

    &:has(> *:nth-child(9)) li:has(~ .past + .current):focus div,
    &:has(> *:nth-child(9)) li:has(~ .past + .current):hover div,
    &:has(> *:nth-child(9)) .current + .future ~ .future:focus div,
    &:has(> *:nth-child(9)) .current + .future ~ .future:hover div,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child):focus div,
    &:has(> *:nth-child(9)):not(:has(.current)) li:not(:first-child):hover div {
      opacity: 1;
      transition: 1s 0.5s;
      display: flex;
    }
  }
`;

const ChevronItem = styled.li`
  background-color: #E0E0E0;
  flex: 1;
  text-align: center;
  color: #616161;
  padding-left: 10px;
  font-size: 0.85rem;
  box-sizing: content-box !important;
  margin: 0;
  
  &:not(:last-child) {
    padding-right: 15px;
  }
  
  /* First chevron */
  &:first-child {
    min-width: 15px !important;
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%);
    -webkit-clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%);
  }
  
  /* Middle chevrons */
  &:not(:first-child):not(:last-child) {
    clip-path: polygon(calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%, 0 0);
    -webkit-clip-path: polygon(calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%, 0 0);
    margin-left: -20px;
  }
  
  /* Last chevron */
  &:last-child {
    min-width: 30px !important;
    clip-path: polygon(100% 0, 100% 100%, 0 100%, 20px 50%, 0 0);
    -webkit-clip-path: polygon(100% 0, 100% 100%, 0 100%, 20px 50%, 0 0);
    margin-left: -20px;
  }
  
  /* Not first chevron before pseudo-element */
  &:not(:first-child)::before {
    content: " ";
    display: block;
    float: left;
    height: 100%;
    background-color: #fff;
    width: 25px;
    margin-left: -10px;
    -webkit-clip-path: polygon(calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%, 0 0);
  }
  
  /* Status classes */
  &.current {
    background-color: #FDD835;
    font-weight: bold;
    color: #000;
  }
  
  &.past {
    background-color: #C8E6C9;
    font-weight: bold;
    color: #000;
  }
  &.requested { background-color:#e5e7eb !important; font-weight: 500; color:#000}
  &.validated { background-color:#fefce8 !important; font-weight: 500; color:#000}
  &.estStart { background-color:#dbeafe !important; font-weight: 500; color:#000}
  &.actStart { background-color:#bbf7d0 !important; font-weight: 500; color:#000}
  &.estEnd { background-color:#bfdbfe !important; font-weight: 500; color:#000}
  &.actEnd { background-color:#fecaca !important; font-weight: 500; color:#000}  
  &.disabled { background-color:#e5e7eb !important; font-weight: 500; color:#000}

  /* Content div */
  div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    line-height: 1rem;
    word-break: normal;
    min-width: 20px;
  }
`;
