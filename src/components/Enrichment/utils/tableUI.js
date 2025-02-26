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
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import cma from "../../../assets/images/carrierIcons/0001.png";
import anl from "../../../assets/images/carrierIcons/0002.png";
import cma3 from "../../../assets/images/carrierIcons/0011.png";
import cma4 from "../../../assets/images/carrierIcons/0015.png";
import { Image } from "react-bootstrap";
const currentDomain = REDIRECTDOMAIN;
const handleLeadss = (data, zindex=0) => {
  return data.map((char, index) => {
    if (data.length >= 2) {
      if (index <= 1) {
        return (
          <>
            <span
              className="avatar avatar-sm round icon-eye"
              key={index}
              style={{ zIndex: zindex}}
            >
              {`${char[0][0]}...`}
            </span>
          </>
        );
      }
    } else {
      return (
        <>
          <span
            className="avatar avatar-sm round icon-eye"
            style={{ zIndex: zindex}}
              key={index}
          >
            {`${char[0][0]}`}
          </span>
        </>
      );
    }
  });
};

const handleLeads = (data, zindex=0) => {
  return data.map((char, index) => {
    if (data.length >= 2) {
      if (index <= 1) {
        return (
          <>
            <span
              className="avatar avatar-sm round icon-eye"
              key={index}
              style={{ zIndex: zindex}}
            >
              {`${char[0][0]}${data.length>2?"...":""}`}
            </span>
          </>
        );
      }
    } else {
      let charSplit = char.split(" ");
      return (
        <>
          <span
            className="avatar avatar-sm round icon-eye"
            style={{ zIndex: zindex}}
              key={index}
          >
            {`${charSplit[0][0]+charSplit[1][0]}`}
          </span>
        </>
      );
    }
  });
};


const handleStatus = (data) => {
  switch (data) {
    case "To be Started":
      return (
        <>
          <span class="status status-blue">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Uat Setup In Progress":
      return (
        <>
          <span class="status status-orange">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "UAT setup In progress":
      return(
        <>
          <span class="status status-orange">
            <small>{data}</small>
          </span>
        </>
      )
    case "Uat Setup Completed":
      return (
        <>
          <span class="status status-limegreen">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "UAT Setup Completed":
      return (
        <>
          <span class="status status-limegreen">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Uat Completed":
      return (
        <>
          <span class="status status-green">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Prod Setup In Progress":
      return (
        <>
          <span class="status status-yellow">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Prod Setup Completed":
      return (
        <>
          <span class="status status-green">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "In-progress":
      return (
        <>
          <span class="status status-yellow">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "In-Progress":
      return (
        <>
          <span class="status status-yellow">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Completed":
      return (
        <>
          <span class="status status-green">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Cancelled":
      return (
        <>
          <span class="status status-red">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "No setup Required":
      return (
        <>
          <span class="status status-yellow">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "No setup Required":
      return (
        <>
          <span class="status status-yellow">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Go Live":
      return (
        <>
          <span class="status status-green">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Blocked":
      return (
        <>
          <span class="status status-orange">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "On-hold":
      return (
        <>
          <span class="status status-orange">
            <small>{data}</small>
          </span>
        </>
      );
      break;
    case "Active":
      return(
        <>
          <span class="status status-green">
            <small>{data}</small>
          </span>
        </>
      )
    default:
      return <>{data}</>;
  }
};

const handleCountryIcon = (data) => {
  let country = "";
  if (data === "WWW") {
    country = `<small><svg xmlns="http://www.w3.org/2000/svg" height="1.5rem" viewBox="0 0 512 512"><!--! Font Awesome Free 6.4.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"/></svg>&nbsp;&nbsp;</small>`;
  } else if (data?.length >= 3) {
    country = `</br><h6>${data}</h6>`;
  } else {
    // countryDiv = "<h3 class=\"text-info\"><i class=flag flag-sm flag-country-en></i> </h3>"
    country = `<small class=\"text-info\"><span class=\"flag flag-sm flag-country-${data?.toLowerCase()}\"></span> &nbsp;</small>`;
  }
  return country;
};

const handleCarrierIcon = (item) => {

  let CarrierIcons = {
    "0001": cma,
    "0002": anl,
    "0011": cma3,
    "0015": cma4,
  };
  const carrierResult = item.carrier.split(",").map((icon, index) => (
    <Image
      key={index}
      src={CarrierIcons[icon]}
      alt={icon}
      className="navbar-brand-image"
      style={{ width: "18px", height: "auto", marginRight: "10px" }} // Adjust styling as needed
    />
  ));
  return carrierResult;
};

const handleReqIconStatus = ({ status }) => {
  let icon;
  let color;

  switch (status) {
    case "No setup Required":
    case "Cancelled":
      icon = faCircleXmark;
      color = "red";
      break;
    case "New":
    case "Blocked":
      icon = faCircleCheck;
      color = status === "Blocked" ? "rgb(214, 57, 57)" : "rgb(32, 107, 196)";
      break;
    case "N":
      icon = faCircleXmark;
      color = "rgb(214, 57, 57)";
      break;
    default:
      icon = faCircleCheck;
      color = status === "Prod Setup In Progress" ? "orange" : "green";
      break;
  }

  return <FontAwesomeIcon icon={icon} color={color} size="lg" />;
};

const handlePriorityIcon = (priority) => {
  let icon;
  let color;
  switch (priority) {
    case "High":
      icon = faCaretUp;
      color = "red";
      break;
    case "Medium":
      icon = faCaretRight;
      color = "orange";
      break;
    case "Low":
      icon = faCaretDown;
      color = "green";
      break;
    default:
      icon = faCaretDown;
      color = "green";
      break;
  }
  return <FontAwesomeIcon icon={icon} color={color} size="xl" />;
};

const handleTypeIcon = (type) => {
  let icon;
  let color;
  switch (type) {
    case "New Deployment":
      icon = faHandshake;
      color = "green";
      break;
    case "Enhancement":
      icon = faLightbulb;
      color = "orange";
      break;
    case "Bug Fix":
      icon = faBug;
      color = "red";
      break;
    case "Acknowledgement":
      icon = faHandshake;
      color = "blue";
      break;
    case "Connection Change":
      icon = faCodeBranch;
      color = "lightblue";
      break;
  }

  return <FontAwesomeIcon icon={icon} color={color} size="lg" />;
};

const handleProductSquare = (color) => {
  return <FontAwesomeIcon icon={faSquare} color={color} />;
};

export {
  handleProductSquare,
  handleTypeIcon,
  handlePriorityIcon,
  handleLeads,
  handleStatus,
  handleReqIconStatus,
  handleCountryIcon,
  handleCarrierIcon,
};
