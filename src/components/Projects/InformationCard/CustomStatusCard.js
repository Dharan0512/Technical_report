import React, { useEffect } from 'react'
import CustomCard, { CustomCardBody, CustomCardTitle } from '../../Common/BootStrap/Card'
import CustomRow from '../../Common/BootStrap/Row'
import { handleStatus } from '../../Enrichment/utils'
import { IconCircleFilled } from '@tabler/icons-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCloud, faCloudRain, faExclamationCircle, faFlagCheckered, faMehBlank, faMinusCircle, faSun, faThunderstorm, faTimesCircle, faTrophy, faVial } from '@fortawesome/free-solid-svg-icons'

const CustomStatusCard = ({ statusTitle }) => {
  useEffect(()=>{
  },[statusTitle])
  return (
    <CustomCard style={handleStatusCardColor(statusTitle)}>
      <CustomRow className="d-flex align-items-center justify-content-between">
        <CustomCardTitle className="d-flex align-items-center justify-content-between mx-2 gap-3 mb-3 fw-bold" style={{userSelect:"none",maxWidth: "100%",fontSize:"large"}}>
            <span style={{ whiteSpace: "nowrap",fontSize:"large" }} className='lh-2'>
          {statusTitle?.value?.toUpperCase() || ""}
            </span>
            <span style={{ flexShrink: 0 }}
            className='mx-2'
            >

          {handleStatusIcon(statusTitle?.value, "icon")}
            </span>
        </CustomCardTitle>
      </CustomRow>
    </CustomCard>
  );
};



const handleStatusCardColor = (status, mode = 'light') => {
  const isDark = mode === 'dark';

  switch (status?.value) {
    case 'To be Started':
      return {
        backgroundColor: isDark ? '#93c5fd' : '#dbeafe', // soft blue
      };
    case 'Delayed':
      return{
        backgroundColor: isDark ? '#fecaca' : '#ffe4e6', // light red
      }
    case 'In-Progress':
      return {
        backgroundColor: isDark ? '#d1fae5' : '#bbf7d0', // minty green
      };
    case 'Completed':
      return {
        backgroundColor: isDark ? '#d1fae5' : '#bbf7d0', // minty green
      };

    case "Cancelled":
      return {
        backgroundColor: isDark ? '#fecaca' : '#ffe4e6', // light red
      };
    case 'Inactive':
      return {
        backgroundColor: isDark ? '#fecaca' : '#ffe4e6', // light red
      };

    case 'Pending':
      return {
        backgroundColor: isDark ? '#fde68a' : '#fef3c7', // soft yellow
      };

    case 'Sunny':
      return {
        backgroundColor: isDark ? '#fef08a' : '#fef9c3', // pale yellow
        fontSize: "1.2rem",
        fontWeight: "500",
      };

    case 'Stormy':
      return {
        backgroundColor: isDark ? '#cbd5e1' : '#e2e8f0', // soft gray
      };

    case 'Rainy':
      return {
        backgroundColor: isDark ? '#93c5fd' : '#dbeafe', // soft blue
      };

    case 'Cloudy':
      return {
        backgroundColor: isDark ? '#d1d5db' : '#dbeafe', // light gray
      };

    default:
      return {
        backgroundColor: isDark ? '#e5e7eb' : '#f3f4f6', // fallback neutral
      };
  }
};



  const handleStatusIcon = (str, returnType) => {
  let icon;
  let color;

  switch (str) {
    case "Blocked":
    case "Cancelled":
      color = "#CD201F"; // dark red
      icon = <FontAwesomeIcon icon={faTimesCircle} color={color} size="lg" />;
      break;

    case "Completed":
      color = "#5EBA00"; // niya v1 status green
      icon = <FontAwesomeIcon icon={faTrophy} color={color} size="lg" />;
      break;

    case "In-Progress":
      color = "#15803d"; // deep green
      icon = <FontAwesomeIcon icon={faVial} color={color} size="lg" />;
      break;

    case "To Be Started":
      color = "#6b21a8"; // purple
      icon = <FontAwesomeIcon icon={faFlagCheckered} color={color} size="lg" />;
      break;

    case "Sunny":
      color = "#facc15"; // dark yellow
      icon = <FontAwesomeIcon icon={faSun} color={color} size="lg" />;
      break;

    case "Stormy":
      color = "#1e3a8a"; // dark blue
      icon = <FontAwesomeIcon icon={faThunderstorm} color={color} size="lg" />;
      break;

    case "Rainy":
      color = "#0369a1"; // blue shade
      icon = <FontAwesomeIcon icon={faCloudRain} color={color} size="lg" />;
      break;

    case "Cloudy":
      color = "#4b5563"; // gray
      icon = <FontAwesomeIcon icon={faCloud} color={color} size="lg" />;
      break;

    case "Delayed":
      color = "#CD201F"; // dark red
      icon = <FontAwesomeIcon icon={faExclamationCircle} color={color} size="lg" />;
      break;


    default:
      color = "#9ca3af"; // neutral gray
      icon = <FontAwesomeIcon icon={faMehBlank} color={color} size="lg" />;
      break;
  }

  return returnType === "icon" ? icon : color;
};


export default CustomStatusCard