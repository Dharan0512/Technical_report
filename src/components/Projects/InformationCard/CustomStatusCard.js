import React, { useEffect } from 'react'
import CustomCard, { CustomCardBody, CustomCardTitle } from '../../Common/BootStrap/Card'
import CustomRow from '../../Common/BootStrap/Row'
import { handleStatus } from '../../Enrichment/utils'
import { IconCircleFilled } from '@tabler/icons-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCloud, faCloudRain, faExclamationCircle, faFlagCheckered, faMehBlank, faMinusCircle, faSun, faThunderstorm, faTimesCircle, faTrophy, faVial } from '@fortawesome/free-solid-svg-icons'

const CustomStatusCardOld = ({ statusTitle }) => {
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
const CustomStatusCard = ({ statusTitle }) => {
  const statusStyles = handleStatusCardColor(statusTitle);

  return (
    <CustomCard style={{ backgroundColor: statusStyles.backgroundColor }}>
      <CustomRow className="d-inline-flex align-items-center justify-content-between">
        <CustomCardTitle
          className="d-inline-flex align-items-center justify-content-between mx-2 gap-3 mb-3 fw-bold"
          style={{
            userSelect: "none",
            // maxWidth: "100%",
            fontSize: "large",
            color: statusStyles.color, // font color = icon color
          }}
        >
          <span style={{ whiteSpace: "nowrap", fontSize: "large" }} className="lh-2">
            {statusTitle?.value?.toUpperCase() || ""}
          </span>
          <span style={{ flexShrink: 0 }} className="mx-2">
            {handleStatusIcon(statusTitle?.value, "icon")}
          </span>
        </CustomCardTitle>
      </CustomRow>
    </CustomCard>
  );
};




const handleStatusCardColorOld = (status, mode = 'light') => {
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
const handleStatusCardColor = (status, mode = 'light') => {
  const isDark = mode === 'dark';

  let backgroundColor = '#f3f4f6'; // default neutral
  let color = '#9ca3af'; // default neutral gray

  switch (status?.value) {
    case 'To be Started':
    case 'To Be Started':
      backgroundColor = isDark ? '#bfdbfe' : '#dbeafe'; // pale purple
      color = "#1d4ed8";
      break;

    case 'Delayed':
    case 'Cancelled':
    case 'Blocked':
    case 'Inactive':
      backgroundColor = isDark ? '#fecaca' : '#ffe4e6'; // light red
      color = "#CD201F";
      break;

    case 'In-Progress':
      backgroundColor = isDark ? '#d1fae5' : '#bbf7d0'; // minty green
      color = "#15803d";
      break;

    case 'Completed':
      backgroundColor = isDark ? '#d1fae5' : '#bbf7d0'; // minty green
      color = "#5EBA00";
      break;

    case 'Pending':
      backgroundColor = isDark ? '#fde68a' : '#fef3c7'; // soft yellow
      color = "#ca8a04";
      break;

    case 'Sunny':
      backgroundColor = isDark ? '#fef08a' : '#fef9c3'; // pale yellow
      color = "#facc15";
      break;

    case 'Stormy':
      backgroundColor = isDark ? '#cbd5e1' : '#e2e8f0'; // soft gray
      color = "#1e3a8a";
      break;

    case 'Rainy':
      backgroundColor = isDark ? '#93c5fd' : '#dbeafe'; // soft blue
      color = "#0369a1";
      break;

    case 'Cloudy':
      backgroundColor = isDark ? '#d1d5db' : '#e5e7eb'; // light gray
      color = "#4b5563";
      break;
  }

  return {
    backgroundColor,
    color,
  };
};



  const handleStatusIconOld = (str, returnType) => {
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
const handleStatusIcon = (str, returnType) => {
  let color = handleStatusCardColor({ value: str }).color;

  let icon;
  switch (str) {
    case "Blocked":
    case "Cancelled":
      icon = <FontAwesomeIcon icon={faTimesCircle} color={color} size="lg" />;
      break;

    case "Completed":
      icon = <FontAwesomeIcon icon={faTrophy} color={color} size="lg" />;
      break;

    case "In-Progress":
      icon = <FontAwesomeIcon icon={faVial} color={color} size="lg" />;
      break;

    case "To be Started":
      icon = <FontAwesomeIcon icon={faFlagCheckered} color={color} size="lg" />;
      break;

    case "Sunny":
      icon = <FontAwesomeIcon icon={faSun} color={color} size="lg" />;
      break;

    case "Stormy":
      icon = <FontAwesomeIcon icon={faThunderstorm} color={color} size="lg" />;
      break;

    case "Rainy":
      icon = <FontAwesomeIcon icon={faCloudRain} color={color} size="lg" />;
      break;

    case "Cloudy":
      icon = <FontAwesomeIcon icon={faCloud} color={color} size="lg" />;
      break;

    case "Delayed":
      icon = <FontAwesomeIcon icon={faExclamationCircle} color={color} size="lg" />;
      break;

    default:
      icon = <FontAwesomeIcon icon={faMehBlank} color={color} size="lg" />;
      break;
  }

  return returnType === "icon" ? icon : color;
};



export default CustomStatusCard