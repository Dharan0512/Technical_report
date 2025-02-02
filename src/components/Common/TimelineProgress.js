import React from 'react'
import { Card } from 'react-bootstrap';
import styled from 'styled-components';

const TimelineProgress = ({title,steps}) => {
   const tempDates = {
    requestedDate: "",
    validatedDate: "",
    expectedStartDate: "",
    expectedEndDate: "",
    actualStartDate: "",
    actualEndDate: "",
}
const dateLabels = {
    requestedDate: "Requested Date",
    validatedDate: "Validated Date",
    expectedStartDate: "Expected Start Date",
    expectedEndDate: "Expected End Date",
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

  return (
    // <TimelineWrapper>
    // <Card>
    //     <Card.Title>{title}</Card.Title>
    //   <Card.Body>
    // <div className="container1">
    //     <ul className='step-menu'>
    //     {Object.entries(timelineSteps).map(([key,value], index,array) => (
    //     <>
    //       <li role='banner'  
    //        className={
    //         `${value ? 'current' : 'disabled'} 
    //         ${index === firstEmptyIndex ? 'blink': ''}
    //         ${index === array.length - 1 ? 'step-last' : ''}
    //         `}
    //        style={{ color: value ? "#04246A" : "grey"}}
    //       >
    //         <span className='d-flex step-header' style={{color: value? " #04246A" : "grey"}}>
    //           <h4 className='step-header'>
    //             &nbsp;&nbsp;{dateLabels[key]}
    //           </h4>
    //         </span>
    //         <span className='text-black'>
    //           {formatDate(value)} 
    //         </span>
    //       </li>
    //     </>
    //     ))}
    //     </ul>
    // </div>
    //   </Card.Body>
    // </Card>
    // </TimelineWrapper>
     <TimelineWrapper>
      <Card>
        <Card.Title>{title}</Card.Title>
        <Card.Body>
          <div className="container1">
            <ul className="step-menu">
              {stepEntries.map(([key, value], index) => {
                const isCompleted = !!value;
                const isFirstEmpty = index === firstEmptyIndex;
                const isHidden = !isCompleted && !isFirstEmpty; // Hide all other empty steps

                return (
                  <li
                    key={key}
                    role="banner"
                    className={`${isCompleted ? "completed" : isFirstEmpty ? "first-empty" : "hidden-step"}`}
                  >
                      <h3 className="d-flex mt-3 step-header">
                        &nbsp;&nbsp;{dateLabels[key]}
                      </h3>
                    {/* <span className="text-black"> */}
                      <h5 className='mt-3'>
                        {formatDate(value)}
                      </h5>
                    {/* </span> */}
                  </li>
                );
              })}
            </ul>
          </div>
        </Card.Body>
      </Card>
    </TimelineWrapper>
  );
}



const TimelineWrapper = styled.div`
  @keyframes blink {
  0% { opacity: 1; }
  50% { opacity: 0.3; }
  100% { opacity: 1; }
}

.step-menu {
  list-style-type: none;
  width: 100%;
  margin: 0;
  display: flex;
  flex-direction: row;
  padding-left: 0;
}

.step-menu li {
  box-sizing: border-box;
  background: #ddd;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-grow: 1;
  padding: 15px 20px;
  position: relative;
  margin-left: 10px;
  text-align: center;
  white-space: nowrap;
  min-width: 120px;
}

.step-menu li.completed {
  background:#04246A;
  color: white;
}

.step-menu li.first-empty {
  background: rgba(255, 166, 0, 0.75); /* Highlight color */
  color: black;
  animation: blink 1s infinite;
}
.step-menu li.first-empty:after {
    content: '';
    position: absolute;
    border: 25px solid transparent;
    border-left-color: rgba(255, 165, 0, 0.75);
    top: 0;
    right: -50px;
  }

.step-menu li.hidden-step {
  visibility: hidden;
}
.step-menu li:before {
    content: '';
    position: absolute;
    border: 25px solid transparent;
    border-left-color: #fff;
    top: 0;
    right: -60px;
  }
  .step-menu li:after {
    content: '';
    position: absolute;
    border: 25px solid transparent;
    border-left-color: #04246A;
    top: 0;
    right: -50px;
  }
  .step-menu li:first-child {
    margin-left: 0;
  }

  .step-menu li.current {
    background: #04246A;
    color: white;
  }

  .step-menu li.current:after {
    border-left-color: #04246A;
  }

  .step-menu li.complete {
    background: #04246A;
    color: white;
  }

   .step-menu li:nth-child(1) {
      z-index:60;
      margin-left: 0;
      padding-left: 30px
    }
    .step-menu li:nth-child(2) {
      z-index:50;
    }
    .step-menu li:nth-child(3) {
      z-index:40;
    }
    .step-menu li:nth-child(4) {
      z-index:30;
    }
    .step-menu li:nth-child(5) {
      z-index:20;      
    }
    .step-menu li:nth-child(6) {
      z-index:10;
      padding-right:10px;
    }

    .step-menu li:nth-child(6):after,
    .step-menu li:nth-child(6):before {
      border: none
      
    }
`;


export default TimelineProgress