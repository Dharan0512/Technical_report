import React, { useMemo } from 'react'
import NumberTransition from '../Animations/NumberTransition';
import CustomCol from '../BootStrap/Col';
import CustomCard, { CustomCardBody } from '../BootStrap/Card';
import styled from 'styled-components';

const StatusCard = React.memo(({ title, count, color, key }) => {
  const cardStyles = {
    totalCard: {
      backgroundColor: "#0a2057",
      color: "white",
      borderRadius: "5px",
    },
    totalNumber: {
      color: "#dc3545",
      fontSize: "2.5rem",
      fontWeight: "bold",
    },
    20: {
      borderTop: "4px solid #0d6efd",
      color: "#0d6efd",
    },
    30: {
      borderTop: "4px solid #28a745",
      color: "#28a745",
    },
    40: {
      borderTop: "4px solid #856404",
      color: "#856404",
    },
    60: {
      borderTop: "4px solid #dc3545",
      color: "#dc3545",
    },
    50: {
      borderTop: "4px solid #198754",
      color: "#198754",
    },
    statusTitle: {
      //   fontSize: '1rem',
      //   textTransform: 'uppercase',
      color: "#5c5c5c ",
      fontWeight: "regular",
    },
    statusNumber: {
      fontSize: "2rem",
      fontWeight: "bold",
      fontFamily: "'roboto', sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center", // Fixed typo from alignItem to alignItems
      position: "absolute",
      right: "1rem", // Use fixed distance instead of percentage transform
      top: "31%",
      transform: "none", // Remove the transform that's causing the issue
    },
  };
    const animatedCount = useMemo(() => {
    return count > 0 ? <NumberTransition isVisible={true}>{count}</NumberTransition> : 0;
}, [count]); 
    return (
      <>
          <CustomCol>
            <CustomCard>
              <CustomCardBody className="text-center p-3">
                <ProgressWrapper>
                  <div
                    className="d-flex flex-row justify-content-between"
                    key={key}
                  >
                    <span className="titles" style={cardStyles.statusTitle}>
                      {title}
                    </span>
                    <div style={{ ...cardStyles.statusNumber, color }}>
                      {animatedCount} 
                    </div>
                  </div>
                </ProgressWrapper>
              </CustomCardBody>
            </CustomCard>
          </CustomCol>
      </>
    );
  });

const ProgressWrapper = styled.div`
  padding-bottom: 20px;

  span {
    font-size: clamp(2rem, 5vw, 5rem); /* Fixes missing px */
    line-height: 1;
    font-family: "Antonio", sans-serif; /* Apply Antonio font */
    margin-bottom: 0px;
  }

  .titles {
    position: relative; /* Ensure pseudo-element is positioned correctly */
    text-transform: uppercase;
    color: rgb(92, 92, 92);
    font-size: clamp(0.9rem, 1.2vw, 1.2rem);
    display: inline-block;
    fontfamily: "Antonio", sans-serif;
  }

  .titles::after {
    content: "";
    position: absolute;
    display: inline-block;
    bottom: -0.3rem;
    left: 37%; /* Center the underline */
    width: 70%; /* Adjust width based on text length */
    height: 0.15em;
    background-color: red;
    transform: translateX(-50%); /* Center it under the text */
    top: 100%; /* Position below the text */
    margin-top: 0.5em;
  }
  div {
    align-item: baseline;
  }

  /* 🔹 Responsive Adjustments */
  @media (max-width: 768px) {
    .titles::after {
      width: 70%; /* Increase width on smaller screens */
    }
  }

  @media (max-width: 480px) {
    .titles::after {
      width: 90%; /* Almost full width on very small screens */
      height: 0.1em; /* Slightly thinner line */
    }
  }
`;
export default StatusCard