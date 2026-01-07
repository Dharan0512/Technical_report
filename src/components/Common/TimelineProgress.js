import { IconChecks, IconHourglass, IconHourglassFilled } from '@tabler/icons-react';
import React from 'react'
import { Card } from 'react-bootstrap';
import styled from 'styled-components';
import SkeletonLoading from './SkeletonLoading';

const TimelineProgress = ({loader,steps}) => {
   const tempDates = {
    requestedDate: "",
    validatedDate: "",
    actualStartDate: "",
    actualEndDate: "",
}
const dateLabels = {
    requestedDate: "Requested Date",
    validatedDate: "Validated Date",
    actualStartDate: "Actual Start Date",
    actualEndDate: "Actual End Date",
};

const formatDate = (dateString) => {
  if(dateString){
    const [day, month, year] = dateString.split('-');
    return `${day} ${month} ${year}`;
  }
  return null;
};
  const timelineSteps = {...tempDates, ...steps};
  const stepEntries = Object.entries(timelineSteps);
  
  const firstEmptyIndex = Object.values(timelineSteps).findIndex(val => !val);
  const hasEmptyValues = Object.values(timelineSteps).some(val => !val);
  const safeFirstEmptyIndex = hasEmptyValues ? firstEmptyIndex : stepEntries.length;
  if (!stepEntries || stepEntries.length === 0) {

    return <div>No timeline data available</div>;
  }

  // Calculate chevron width based on number of steps
  const chevronWidth = 250;
  return (
     <TimelineWrapper>
      <Card>
        {loader ? 
          <span className='mx-3 mt-4'>
            <SkeletonLoading count={1} height={"71px"} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
          </span>
           : (
        <Card.Body>
          
          <div className="w-full max-w-4xl mx-auto">
      <style>
        {`
          @keyframes flicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          .flicker-animation {
            animation: flicker 2s infinite ease-in-out;
          }
        `}
      </style>
      <svg 
        viewBox={`0 0 ${chevronWidth * stepEntries?.length + 20} 50`} 
        xmlns="http://www.w3.org/2000/svg"
      >
        {Array.isArray(stepEntries) && stepEntries.map(([key, value], index) => {
          // Safety check for key
          if (!key || index > safeFirstEmptyIndex ) return null;
          
          // Calculate x offset for each chevron
          const xOffset = index * chevronWidth;
          
          // Generate path coordinates
          const pathD = `M ${xOffset},10 
                        L ${xOffset + 230},10 
                        L ${xOffset + 250},30 
                        L ${xOffset + 230},50 
                        L ${xOffset},50 
                        L ${xOffset + 20},30 Z`;
          
          // Text positions
          const labelX = xOffset + 30;
          const dateX = xOffset + 30;
          
          const isLast = index === stepEntries.length - 1;

          // const isFirstEmpty = index === firstEmptyIndex;
          const isFirstEmpty = index === safeFirstEmptyIndex;
          const isCompleted = Boolean(value);
return (
  <g key={`chevron-${key}-${index}`}>
  {isFirstEmpty ? (
    // Last chevron with flicker animation
    <g className="flicker-animations">
      <path d={pathD} className="chevron-last" />
      <text x={labelX} y="34" className="chevron-text">
        {dateLabels[key] || "Res"}
      </text>
      <text x={dateX} y="65" className="chevron-text">
        {value ? formatDate(value):"\t"}
      </text>
      {/* <svg x={xOffset + 195} y="18">
          {<IconHourglassFilled color='red' size={25} stroke={0.22}/>}
      </svg> */}
    </g>
  ) : (
    // Regular chevron
    <>
      <path d={pathD} className="chevron-regular" />
      <text x={labelX} y="25" className="chevron-label">
        {dateLabels[key]}
      </text>
      <text x={dateX} y="40" className="chevron-label">
        {value ? formatDate(value) : "\t"}
      </text>
        <svg x={xOffset + 195} y="18">
          {isCompleted && <IconChecks color='green' size={25}/>}
        </svg>
    </>
  )}
</g>
  );
  })}
  </svg>
</div>
      </Card.Body>
          )}
 </Card>
</TimelineWrapper>
  );
}



const TimelineWrapper = styled.div`
.chevron-last {
  fill: grey; /* grey */
}

.chevron-last .chevron-text {
  fill: white;
  font-family: sans-serif;
  font-size: 10px;
}
.chevron-regular {
  fill: #00205B; /* Slightly darker blue */
}

.chevron-text {
  fill: #CCCCCC; /* Light gray */
  font-family: sans-serif;
  font-size: 13px; /* Equivalent to Tailwind's 'text-sm' */
}

.chevron-label {
  fill: white;
  font-family: sans-serif;
  font-size: 10px;
}

/* Flicker animation */
.flicker-animation {
  animation: flicker 1.5s infinite alternate;
}

@keyframes flicker {
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
}

`;


export default TimelineProgress