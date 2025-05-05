import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleXmark,
  faCircleCheck,
  faCaretUp,
  faCaretDown,
  faCaretRight,
  faHandshake,
  faLightbulb,
  faBug,
  faCodeBranch,
  faSquare,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import cma from "../../../assets/images/carrierIcons/0001.png";
import anl from "../../../assets/images/carrierIcons/0002.png";
import cma3 from "../../../assets/images/carrierIcons/0011.png";
import cma4 from "../../../assets/images/carrierIcons/0015.png";
import { Image, OverlayTrigger, Tooltip } from "react-bootstrap";

const currentDomain = REDIRECTDOMAIN;

// Constants
const CARRIER_ICONS = {
  "0001": cma,
  "0002": anl,
  "0011": cma3,
  "0015": cma4,
};

const STATUS_CONFIG = {
  "To be Started": { className: "status-blue" },
  "Uat Setup In Progress": { className: "status-orange" },
  "UAT setup In progress": { className: "status-orange" },
  "UAT Setup Completed": { className: "status-limegreen" },
  "Uat Completed": { className: "status-green" },
  "Prod Setup In Progress": { className: "status-yellow" },
  "In-progress": { className: "status-yellow" },
  "In-Progress": { className: "status-yellow" },
  "Completed": { className: "status-green" },
  "Cancelled": { className: "status-red" },
  "No setup Required": { className: "status-yellow" },
  "Go Live": { className: "status-green" },
  "Blocked": { className: "status-orange" },
  "On-hold": { className: "status-orange" },
  "Active": { className: "status-green" },

  "High": { className: "status-red" },
  "Medium": { className: "status-orange" },
  "Low": { className: "status-green" },
};

// const handleLeads = (data, zindex = 0, showEllipsis = true) => {
//   const renderTooltip = (char) => {
//     return (
//       <Tooltip id={`tooltip-${char}`} placement="top" overlay={char}>
//         {char}
//       </Tooltip>
//     );
//   };
//   return data.map((char, index) => {
//     if (data.length >= 2) {
//       if (index <= 1) {
//         return (
//           <OverlayTrigger placement="top" overlay={renderTooltip}>
//           <span
//             key={index}
//             className="avatar avatar-sm round icon-eye"
//             style={{ zIndex: zindex }}
//           >
//             {`${char[0][0]}${showEllipsis && data.length > 2 ? "..." : ""}`}
//           </span>
//           </OverlayTrigger>
//         );
//       }
//     } else {
//       const charSplit = char.split(" ");
//       return (
//           <OverlayTrigger placement="top" overlay={renderTooltip}>

//         <span
//           key={index}
//           className="avatar avatar-sm round icon-eye"
//           style={{ zIndex: zindex }}
//         >
//           {`${charSplit[0][0]}${charSplit[1] ? charSplit[1][0] : ""}`}
//         </span>
//           </OverlayTrigger>
//       );
//     }
//     return null; // Handle case when index > 1
//   });
// };
const handleLeads = (data, zindex = 0, showEllipsis = true) => {
  const renderTooltip = (char) => (
    <Tooltip id={`tooltip-${char}`} placement="bottom" overlay={char}>
      {char}
    </Tooltip>
  );

  return data.map((char, index) => {
    if (data.length >= 2) {
      if (index <= 1) {
        return (
          <OverlayTrigger key={index} placement="top" overlay={renderTooltip(char)}>
            <span
              className="avatar avatar-sm round icon-eye"
              style={{ zIndex: zindex }}
            >
              {`${char[0][0]}${showEllipsis && data.length > 2 ? "..." : ""}`}
            </span>
          </OverlayTrigger>
        );
      }
    } else {
      const charSplit = char?.split(" ");
      return (
        <OverlayTrigger key={index} placement="top" overlay={renderTooltip(char)}>
          <span
            className="avatar avatar-sm round icon-eye"
            style={{ zIndex: zindex }}
          >
            {`${charSplit[0][0]}${charSplit[1] ? charSplit[1][0] : ""}`}
          </span>
        </OverlayTrigger>
      );
    }

    return null;
  });
};


const handleStatus = (data) => {
  const statusConfig = STATUS_CONFIG[data];
  if (!statusConfig) return <>{data}</>;

  return (
    <span className={`status ${statusConfig.className}`}>
      <small>{data}</small>
    </span>
  );
};

const handleCountryIcon = (data) => {
  if (data === "WWW") {
    return (
      <small>
        <svg xmlns="http://www.w3.org/2000/svg" height="1.5rem" viewBox="0 0 512 512">
          <path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"/>
        </svg>
        &nbsp;&nbsp;
      </small>
    );
  }

  if (data?.length >= 3) {
    return <h6>{data}</h6>;
  }

  return (
    <small className="text-info">
      <span className={`flag flag-sm flag-country-${data?.toLowerCase()}`}></span>
      &nbsp;
    </small>
  );
};

const handleCarrierIcon = (item) => {
  if (!item?.carrier) return null;

  const carriers = item?.carrier?.split(",");
  const imageStyle = { width: "18px", height: "auto", marginRight: "10px" };

  if (carriers.length > 1) {
    return carriers.map((carrier, index) => (
      <Image
        key={index}
        src={CARRIER_ICONS[carrier]}
        alt={carrier}
        className="navbar-brand-image"
        style={imageStyle}
      />
    ));
  }

  return (
    <Image
      src={CARRIER_ICONS[item?.carrier]}
      alt={item?.carrier}
      className="navbar-brand-image"
      style={imageStyle}
    />
  );
};

const handleTagsIcon = (tags) => {
  if (!tags) return null;

  if (typeof tags === "string") {
    // Single tag as string
    return (
      <span>
        <FontAwesomeIcon icon={faTag} color="#436DCE" size="lg"/> {tags}
      </span>
    );
  }

  if (Array.isArray(tags) && tags.length < 2) {
    return (
      <span>
        <FontAwesomeIcon icon={faTag} color="#436DCE" size="lg"/> {tags[0]}
      </span>
    );
  }

  return (
    <>
      {tags.map((tag, index) => (
        <span key={index} style={{ marginRight: "0.5rem" }}>
          <FontAwesomeIcon icon={faTag} /> {tag}
        </span>
      ))}
    </>
  );
};


const handleReqIconStatus = ({ status }) => {
  const iconConfig = {
    "No setup Required": { icon: faCircleXmark, color: "red" },
    "Cancelled": { icon: faCircleXmark, color: "red" },
    "New": { icon: faCircleCheck, color: "rgb(32, 107, 196)" },
    "Blocked": { icon: faCircleCheck, color: "rgb(214, 57, 57)" },
    "N": { icon: faCircleXmark, color: "rgb(214, 57, 57)" },
  };

  const config = iconConfig[status] || {
    icon: faCircleCheck,
    color: status === "Prod Setup In Progress" ? "orange" : "green"
  };

  return <FontAwesomeIcon icon={config.icon} color={config.color} size="lg" />;
};

const handlePriorityIcon = (priority) => {
  const priorityConfig = {
    "High": { icon: faCaretUp, color: "orange" },
    "Medium": { icon: faCaretRight, color: "orange" },
    "Low": { icon: faCaretDown, color: "green" },
    "Critical": { icon: faCaretUp, color: "red" },
  };

  const config = priorityConfig[priority] || { icon: faCaretDown, color: "green" };
  return <FontAwesomeIcon icon={config.icon} color={config.color} size="xl" />;
};

const handleTypeIcon = (type) => {
  const typeConfig = {
    "New Deployment": { icon: faHandshake, color: "green" },
    "Enhancement": { icon: faLightbulb, color: "orange" },
    "Bug Fix": { icon: faBug, color: "red" },
    "Acknowledgement": { icon: faHandshake, color: "blue" },
    "Connection Change": { icon: faCodeBranch, color: "royalblue" },
  };

  const config = typeConfig[type];
  if (!config) return null;

  return <FontAwesomeIcon icon={config.icon} color={config.color} size="lg" />;
};

const handleProductSquare = (color) => {
  return <FontAwesomeIcon icon={faSquare} color={color} />;
};

const handleChannelIcon = (channel)=>{
  const channelConfig = {
    "API": {color: "yellow"},
    "EDI": {color: "green"},
  }
  const config = channelConfig[channel] || {color: "blue"}
  
  return <span className={`status status-${config.color}`}>
                      {channel}
    </span>
}

const handleTeamCountryIcon = (team)=>{
  const teamConfig = {
    "ECOM_HO": {flag: "FR"},
    "ECOM_HO_B2B": {flag: "FR"},
    "ECOM_HO_WEB": {flag: "FR"},
    "ECOM_HKG_B2B": {flag: "HK"},
    "ECOM_MDR_B2B": {flag: "IN"},
    "ECOM_US_B2B": {flag: "US"},
  }
  const config = teamConfig[team]
  return (
    <>
    {config && (
      <span className={`flag flag-xs flag-country-${config.flag?.toLowerCase()}`}></span>
    )}
    </>
  )
}

const handleActiveNotActive = (status)=>{
  const statusConfig = {
    "Y": {color: "green"},
    "N": {color: "red"},
  }
  const config = statusConfig[status] || {color: false}
  return (
    <>
    {config?.color ? (
      <span className={`status status-${config?.color}`}>
        {status}
      </span>
    ) : (
      <span>
        {"-"}
      </span>
    )}
    </>
  )
}

export {
  handleProductSquare,
  handleTypeIcon,
  handlePriorityIcon,
  handleLeads,
  handleStatus,
  handleReqIconStatus,
  handleCountryIcon,
  handleCarrierIcon,
  handleChannelIcon,
  handleTagsIcon,
  handleTeamCountryIcon,
  handleActiveNotActive,
};
