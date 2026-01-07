import "./App.css";
// root packages
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useParams,
  useLocation,
  useNavigate,
  Navigate
  
} from "react-router-dom";
// import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import WebFont from "webfontloader";

// import "bootstrap/dist/css/bootstrap.css";
import "@tabler/core/dist/css/tabler.css";
import "@tabler/core/dist/css/tabler-flags.min.css";
import "react-datepicker/dist/react-datepicker.css";

import { ReactNotifications } from "react-notifications-component";
import "react-notifications-component/dist/theme.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import niyaLogo from "./assets/images/logo-niya.png";
import { useIdleTimer } from "react-idle-timer";

import "./sidebar.css"

import {
  IconArrowBadgeDownFilled,
  IconArrowBadgeUpFilled,
  IconBrandNetflix,
  IconServer2,
  IconUsersGroup,
  IconCloudComputing,
  IconWebhook,
  Icon24Hours,
  IconUser,
} from "@tabler/icons-react";

// HTML Components
import {
  Image,
  Nav,
  Navbar,
  NavDropdown,
  Dropdown,
} from "react-bootstrap";

// Styles
import "./assets/css/cma-cgm-theme-2024.css";
// import "./assets/css/cma-cgm-theme-2023.css";

// Pages
import Enrichment from "./pages/enrichment/Enrichment";
import Login from "./components/Common/Login";
import ViewEnrichmentPage from "./pages/enrichment/ViewEnrichmentPage";
import ViewDashboard from "./pages/dashboard/ViewDashboard";
import ViewAPIDashboard from "./pages/apiDashboard/ViewAPIDashboard";
import { useEnrichmentContext } from "./context/enrichmentContext/enrichmentContext";
import { getLocalStorageItems } from "./components/Common/utils";
import ReportsEnrichment from "./pages/enrichment/ReportsEnrichment";
import ProjectGanttChart from "./pages/projects/ProjectGanttChart";
import Partners from "./pages/partners/Partners";
import CustomerOnboarding from "./pages/customerOnboarding/CustomerOnboarding";
import NetworkStatusNotifier from "./components/Common/NetworkStatusNotifier";
import ViewDashboardListPage from "./pages/dashboard/ViewDashboardListPage";
import { useDashboardContext } from "./context/dashboardContext/dashboardContext";
import { useApiDashboardContext } from "./context/apiDashboardContext/apiDashboardContext";
import { REDIRECTDOMAIN } from "./context/globalContext/redirectContext";
import ViewAPIDashboardListPage from "./pages/apiDashboard/ViewAPIDashboardListPage";
import ViewOnboardingPage from "./pages/customerOnboarding/ViewOnboardingPage";
import ViewProjectsListPage from "./pages/projects/ViewProjectsListPage";
import ReportsOnboarding from "./pages/customerOnboarding/ReportsOnboarding";
import ViewProjectPage from "./pages/projects/ViewProjectPage";
import ReportsProjects from "./pages/projects/ReportsProjects";
import { useSelector } from "react-redux";
import { ProtectedRoute,definedRoles} from "./routes";
import ViewProductsSetupPage from "./pages/customerOnboarding/ViewProductsSetupPage";
import ViewLaraMessageSetupPaga from "./pages/customerOnboarding/ViewLaraMessageSetupPaga";
import ProjectTagsPage from "./pages/projects/ProjectTagsPage";
import ProjectMilestonePage from "./pages/projects/ProjectMilestonePage";
import ProjectProductSetupPage from "./pages/projects/ProjectProductSetupPage";

function useAdjustRootFontSize() {
  useEffect(() => {
    function adjustRootFontSize() {
      // const innerWidth = window.innerWidth;
      // let scale = 1;

      // if (innerWidth <= 1280) {
      //   scale = 0.67; // simulate 67% zoom
      // } else if (innerWidth >= 1920) {
      //   scale = 0.8; // simulate 80% zoom
      // } else {
      //   // Linearly interpolate between 67% and 80%
      //   const minWidth = 1280;
      //   const maxWidth = 1920;
      //   scale =
      //     0.67 + ((innerWidth - minWidth) / (maxWidth - minWidth)) * (0.8 - 0.67);
      // }

      // const baseFontSize = 16; // px
      // const adjustedFontSize = baseFontSize * scale;

      // document.documentElement.style.fontSize = `${adjustedFontSize+2}px`;

      // console.log("innerWidth:", window.innerWidth);
    }

    adjustRootFontSize(); // on mount
    window.addEventListener("resize", adjustRootFontSize);

    return () => {
      window.removeEventListener("resize", adjustRootFontSize);
    };
  }, []);
}

const App = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const {
    getAllDeployedProjectsList,
    getAllUpComingDeliveriesList,
    getAllNewRequestList,
    getAllNoUpdateList,
    getAllBacklogList,
    getAllToBeStartedList,
    getAllInProgressList,
    getAllBlockedList,
    getAllInUATList,
    getAllCancelledList,
    // dashboardFilterQuery
  } = useDashboardContext();
  const {
    getAllNewRequestAPIList,
    getAllCompletedList,
    getAllBacklogAPIList,
    getAllToBeStartedAPIList,
    getAllInProgressAPIList,
    getAllBlockedAPIList,
    getAllCancelledAPIList,
    getAllTotalCustomerAPIList,
    getAllTotalEnrichmentAPIList,
    apiDashboardFilterQuery,
  } = useApiDashboardContext();  
  const [isHovered, setIsHovered] = useState(false);
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const isAuth = localStorage.getItem("auth");
  const user = localStorage.getItem("userDetails");
  const [isDropdownOpen, setDropdownOpen] = useState(false); // dropdown arrow
  const [isRoadmapDropdownOpen, setRoadmapDropdownOpen] = useState(false);
  const [isProjectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [isPartnersDropdownOpen, setPartnersDropdownOpen] = useState(false);
  const [isCustomerDropdownOpen, setCustomerDropdownOpen] = useState(false);
  const [isEnrichmentDropdownOpen, setEnrichmentDropdownOpen] = useState(false);
  const [isL3DropdownOpen, setL3DropdownOpen] = useState(false);
  const { ClearEnrichmentData } = useEnrichmentContext();
  const loginStates = useSelector(state => state)

  const {permissions,roles} = loginStates?.login;
  const { id } = useParams(); // to use view enrichment page
  const currentDomain = REDIRECTDOMAIN;
  // const query = new URLSearchParams(location.search);
//   const filterQueryString = query.get('filter');
//   function queryStringToObject(queryString) {
//     // Create a URLSearchParams object from the query string
//     const params = new URLSearchParams(atob(queryString));

//   // Convert the parameters to an object
//   const obj = {};
//   params.forEach((value, key) => {
//     obj[key] = value;
//   });

//   return obj;
// }
//   // Decode the string and convert to an object
//   const dashboardFilterQuery = filterQueryString
//     ? queryStringToObject(filterQueryString)
//     : {};

  // idle-timer
  const [idleState, setIdleState] = useState("Active");
  const [count, setCount] = useState(0);

  const onIdle = () => {
    setIdleState("Idle");
  };

  const onActive = () => {
    setIdleState("Active");
  };

  const onAction = () => {
    setCount(count + 1);
  };

  const { isIdle } = useIdleTimer({
    onIdle,
    onActive,
    onAction,
    timeout: 60 * 60 * 1000,
    // timeout: 10 * 1000,
    throttle: 500,
  });
  //-----------------------
  const handleRoadmapDropdownToggle = () => {
    setRoadmapDropdownOpen(!isRoadmapDropdownOpen);
  };

  const handleProjectsDropdownToggle = () => {
    setProjectsDropdownOpen(!isProjectsDropdownOpen);
  };

  const handleProjectsDropdownToggleFalse = ()=>{
    setProjectsDropdownOpen(false)
  }


  const handlePartnersDropdownToggle = () => {
    setPartnersDropdownOpen(!isPartnersDropdownOpen);
  };
  const handlePartnersDropdownToggleFalse = ()=>{
    setPartnersDropdownOpen(false);
  }

  const handleCustomerDropdownToggle = () => {
    setCustomerDropdownOpen(!isCustomerDropdownOpen);
  };

  const handleCustomerDropdownToggleFalse = ()=>{
    setCustomerDropdownOpen(false);
  }

  const handleEnrichmentDropdownToggle = () => {
    setEnrichmentDropdownOpen(!isEnrichmentDropdownOpen);
  };

  const handleEnrichmentDropdownToggleFalse=()=>{
    setEnrichmentDropdownOpen(false);
  }

  const handleL3DropdownToggle = () => {
    setL3DropdownOpen(!isL3DropdownOpen);
  };

  const handleDropdownToggle = (e) => {
    setDropdownOpen(!isDropdownOpen);
  };
  const handleDropdownToggleFalse = (e) => {
    setDropdownOpen(false);
  };

  // Function to handle mouse enter event
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const removeUserFromLocalStorage = () => {
    // localStorage.removeItem("auth");
    // localStorage.removeItem("userDetails")
    setIsMenuVisible(false)
    localStorage.clear()
    navigate("/v2/login");
  };
  // const location = useLocation();
  // const [useSearchParams, setSearchParams] = useSearchParams();

  const handleMenuItemClick = (item) => {
    setCurrentMenuItem(item.toLowerCase());
  };
  const hasPermission = (permission) => {

    if (permissions?.length === 0) {
      const localStorePermissions = getLocalStorageItems("userDetails");
      return permission.some((role) => JSON.parse(localStorePermissions)?.permissions.includes(role));
    } else {
      return permission.some((role) => permissions.includes(role));
    }
  };

  const hasRoles = (role) => {
    if (definedRoles) {
      const localStorePermissions = getLocalStorageItems("userDetails");
      return role.some((role) => JSON.parse(localStorePermissions)?.roles.includes(role));
    } else {
      return role.some((role) => roles?.includes(role));
    }
  };

  // function adjustRootFontSize() {
  //   const baseFontSize = 15; // default px
  //   const scale = window.devicePixelRatio || 1; // e.g., 1.25 or 1.5
  //   document.documentElement.style.fontSize = (baseFontSize / scale) + "px";
  // }

  // useEffect(() => {
  //   // Call once on mount
  //   adjustRootFontSize();

  //   // Add resize listener
  //   window.addEventListener("resize", adjustRootFontSize);

  //   // Cleanup listener on unmount
  //   return () => {
  //     window.removeEventListener("resize", adjustRootFontSize);
  //   };
  // }, []);

  useEffect(() => {
    // clear all the data of array which is used to fetch from url.
    ClearEnrichmentData();
  }, [id]);

  useEffect(() => {
    const path = location.pathname;
    if(path == "/v2/login"){
      setIsMenuVisible(false)
    }else{
      setIsMenuVisible(true)
    }
  }, [location]);

  useEffect(() => {
    const path = window.location.pathname;
    // console.log("log path",path,window.location.pathname.split("/"),path)
    const pathSplit = path.split("/");
    const currentMenuItem = pathSplit[1] || "home";
    setCurrentMenuItem(currentMenuItem.toLowerCase());
    WebFont.load({
      custom: {
        families: [
          "Antonio-Bold",
          "Roboto",
          "Roboto-Bold",
          "Roboto-Medium",
          "RobotoCondensed-Bold",
        ],
      },
    });

  }, []);

  useEffect(() => {
    if (idleState === "Idle" && location.pathname !== "/login") {
      removeUserFromLocalStorage();
    }
    
  }, [idleState]);

  // TODO: remove this in the after project module release
  useEffect(() => {
  const userData = JSON.parse(localStorage.getItem("userDetails"));

  // Check if user is logged in and roles exist
  if (!userData || !userData?.roles || userData?.roles.length === 0) {
    // If roles are missing, redirect to login
    localStorage.clear(); // Optional: clear corrupted/incomplete data
    // window.location.href = "/login"; // Or use your router's redirect method
    navigate("/v2/login");
  }
}, []);

//  useAdjustRootFontSize();

  return (
    <>
      <div className="page" id="page" style={{ minHeight: "100vh",height:"100vh" }}>
      {/* <div className="page" id="page"> */}
        {/* header */}
        <header
          className="navbar navbar-expand-md navbar-light d-print-none justify-content-between"
          id="nav-top"
        >
          {/* new font logo */}
          <div className="nav">
            {/* <span className="niya-logo">
              <span className="navbar-brand-image">Niya</span>
            </span> */}
            <h1 className="navbar-brand navbar-brand-autodark d-none-navbar-horizontal index-1000">
              <a href="/v2/login">
                <Image
                  src={niyaLogo}
                  className="navbar-brand-image"
                  alt="CMA CGM Logo"
                />
              </a>
            </h1>
            {/* <p>Current State: {idleState}</p>
              <p>&nbsp;{remaining} seconds remaining</p> */}
          </div>
          {/* <div className="d-flex order-lg-2 ml-auto py-3"><h2>User</h2></div> */}
          {(isAuth &&  window.location.pathname !== "/v2/login") && (
          <div className="d-flex py-2" style={{marginRight:"1.5%"}}>
            <Dropdown style={{zIndex:1000,boxShadow:"none"}}>
              <Dropdown.Toggle variant="outline" id="dropdown-basic" style={{boxShadow:"none"}}>
              <span
              className="avatar avatar-sm round"
              style={{ zIndex: 1 }}
            >
             {JSON.parse(user)?.userName?.charAt(0)?.toUpperCase()} 
            </span>
                <h2>{JSON.parse(user)?.userName?.split(" ")[0]}</h2>{" "}
                <IconArrowBadgeDownFilled className="mt-1" stroke={6}/>
              </Dropdown.Toggle>
              <Dropdown.Menu
                style={{ position: "relative", whiteSpace: "normal",minWidth:"100%" }}
                // className="small-width"
              >
                <Dropdown.Item
                  href="#"
                  className="small-width index-1000"
                  onClick={removeUserFromLocalStorage}
                  active
                >
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          )}
        </header>
        <div className="page-wrapper">
          <div id="wrapper" className={`toggled`}>
            <NetworkStatusNotifier/>
            <ToastContainer />
            <ReactNotifications />
            {/* Sidebar */}
            {isMenuVisible && (
            <Navbar
              defaultChecked={"/v2/dashboard"}
              className="navbar show navbar-inverse fixed-top col-md-3 col-lg-2 index-1000"
              id="sidebar-wrapper"
              role="navigation"
              style={{ width: isHovered === true ? 220 : 50}}
              // style={{ width: isHovered === true ? 220 : 220}}
              onMouseEnter={() => handleMouseEnter()}
              onMouseLeave={() => handleMouseLeave()}
            >
              <Nav className="nav sidebar-nav flex-column dropdown-title">
                {
                hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                <NavDropdown
                  as={Link}
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isDropdownOpen?"nav-content":""} `}>
                        <IconBrandNetflix className="resp-nav-icon"/>
                      </span>
                      <span className={`${isDropdownOpen?"nav-content":""}`}>
                        Dashboard</span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  active={window.location.pathname.split("/")[2] === "dashboard" || window.location.pathname.split("/")[2] === "api" ? true : false}
                  to="/v2/dashboard"
                  show={isDropdownOpen && isHovered}
                  onToggle={handleDropdownToggle}
                  onMouseLeave={handleDropdownToggleFalse}
                  id="basic-nav-dropdown"
                  className={`dropdown dropdown-navbar animated `}
                  >
                {
                hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                <NavDropdown.Item
                  as={Link}
                  active={window.location.pathname.split("/")[2] === "dashboard" ? true : false}
                  to="/v2/dashboard"
                  >
                  Project Dashboard
                </NavDropdown.Item>
                  )
                }
                {
                hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                <NavDropdown.Item
                  as={Link}
                  active={window.location.pathname.split("/")[2] === "api" ? true : false}
                  to="/v2/api/dashboard"
                  >
                  API Dashboard
                </NavDropdown.Item>
                  )
                }
                </NavDropdown>
                  )
                }
              
                {
                 hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                ]) && 
                 (
                <NavDropdown
                  active={
                    window.location.pathname.split("/")[2] === "projects" ? true : false
                  }
                  title={
                    <span
                      className={`dropdown-arrow ${isProjectsDropdownOpen?"show":""}  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isProjectsDropdownOpen?"nav-content":""}`}>
                        <IconServer2 className="resp-nav-icon"/>
                      </span>
                      <span className={`${isProjectsDropdownOpen?"nav-content":""}`}>
                        Projects
                        </span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isProjectsDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isProjectsDropdownOpen && isHovered}
                  // show={true}
                  onToggle={handleProjectsDropdownToggle}
                  onMouseLeave={handleProjectsDropdownToggleFalse}
                  id={`basic-nav-dropdown `}
                  // className={`dropdown dropdown-navbar animated `}
                  className={` dropdown dropdown-navbar animated `}
                  style={{width: "100%"}}
                >
                                      
                {
                hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                 (
                <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects`}
                    to={"/v2/projects"}
                    // target="_top"
                    >
                    Manage Projects 
                </NavDropdown.Item>
                 )} 
                  {hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects/create`}
                    to={`/v2/projects/show/new`}
                    // target="_top"
                  >
                    New Projects 
                  </NavDropdown.Item>
                 )}
                 {hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) &&(
                   <NavDropdown.Item
                   as={Link}
                   to="/v2/projects/gantt"
                   >
                      Gantt Chart 
                  </NavDropdown.Item>
                 )}
                 {hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) &&(
                   <NavDropdown.Item
                   as={Link}
                  //  to={`https://${currentDomain}/projects/reports`}
                   to={`/v2/projects/reports`}
                  //  target="_top"
                   >
                    Reports
                  </NavDropdown.Item>
                 )}
                  {hasRoles([
                  "ADMINISTRATOR",
                  ]) &&(
                 <NavDropdown.Divider/>
                  )}
                 {hasRoles([
                  "ADMINISTRATOR",
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects/tags`}
                    to={`/v2/projects/tagsetups`}
                    // target="_top"
                  >
                    Tags
                  </NavDropdown.Item>
                 )}
                 {hasRoles([
                  "ADMINISTRATOR",
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects/productsetups`}
                    to={`/v2/projects/productsetups`}
                    // target="_top"
                  >
                    Product Setup
                  </NavDropdown.Item>
                 )}
                 {hasRoles([
                  "ADMINISTRATOR",
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects/milestonesetups`}
                    to={`/v2/projects/milestonesetups`}
                    // target="_top"
                  >
                    Milestone Setup
                  </NavDropdown.Item>
                 )}
                </NavDropdown>
                 )
                }
                {/* project modules end */}

                {/* Partners modules */}

                {
                  hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                  (
                    <NavDropdown
                    active={
                      window.location.pathname.split("/")[2] === "partners" ? true : false
                    }
                    title={
                      <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                      >
                      <span className={`${isPartnersDropdownOpen?"nav-content":""}`}>
                        <IconUsersGroup className="resp-nav-icon" />
                      </span>
                      <span className={`${isPartnersDropdownOpen?"nav-content":""}`}>
                        Partners</span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isPartnersDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isPartnersDropdownOpen && isHovered}
                  onToggle={handlePartnersDropdownToggle}
                  onMouseLeave={handlePartnersDropdownToggleFalse}
                  id="basic-nav-dropdown"
                  className={`dropdown dropdown-navbar animated `}
                >
                {   hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/partners"
                    className={
                      location.pathname === "/v2/partners" ? "active" : ""
                    }
                  >
                    Manage Partners
                  </NavDropdown.Item>
                  }

                {  hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/partners/show/new"
                    className={
                      location.pathname === "/v2/partners/show/new" ? "active" : ""
                    }
                  >
                    New Partners
                  </NavDropdown.Item>
              }
                {  hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/projects/partners/reports`}
                    target="_top"
                  >
                    Reports 
                  </NavDropdown.Item>
              }
                </NavDropdown>
                )}
                {/* Partners modules end*/}

                {/* Customer onboarding modules */}
                { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ])
                 && (
                <NavDropdown
                  active={
                    window.location.pathname.split("/")[2] === "b2b-onboarding" ? true : false
                  }
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isCustomerDropdownOpen ?"nav-content":""}`}>
                        <IconCloudComputing className="resp-nav-icon" />
                      </span>
                      <span className={`${isCustomerDropdownOpen ?"nav-content":""}`}>
                        Cust. Onboarding</span>{" "}
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isCustomerDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isCustomerDropdownOpen && isHovered}
                  onToggle={handleCustomerDropdownToggle}
                  onMouseLeave={handleCustomerDropdownToggleFalse}
                  id="basic-nav-dropdown"
                  className={`dropdown dropdown-navbar animated `}
                >
                { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/b2b-onboarding"
                    className={
                      location.pathname === "/v2/b2b-onboarding" ? "active" : ""
                    }
                    // target="_top"
                    // to={`https://${currentDomain}/b2b-onboarding`}
                  >
                    Manage Onboarding
                  </NavDropdown.Item>
                  )}
                { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/b2b-onboarding/show/new"
                    className={
                      location.pathname === "/v2/b2b-onboarding/show/new" ? "active" : ""
                    }
                    // target="_top"
                  >
                    New Onboarding
                  </NavDropdown.Item>
                  )}
                  { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/b2b-onboarding/reports"
                    className={
                      location.pathname === "/v2/b2b-onboarding/reports" ? "active" : ""
                    }
                    // target="_top"
                  >
                    Onboarding Reports
                  </NavDropdown.Item>
                  )}
                  {(hasRoles([
                  "ADMINISTRATOR",
                  ]) || hasPermission(["PROJECTS_FULLACCESS"])) &&(
                 <NavDropdown.Divider/>
                  )}
                 {/* {hasRoles([
                  "ADMINISTRATOR",
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/projects/productsetups`}
                    target="_top"
                  >
                    Lara Message Setup 
                  </NavDropdown.Item>
                 )} */}
                 {(hasRoles([
                  "ADMINISTRATOR",
                  ])|| hasPermission(["PROJECTS_FULLACCESS"])) &&(
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/b2b-onboarding/messagesetups"
                    className={
                      location.pathname === "/v2/b2b-onboarding/messagesetups" ? "active" : ""
                    }
                  >
                    Lara Message Setup 
                  </NavDropdown.Item>
                 )}

                 {hasRoles([
                  "ADMINISTRATOR",
                  ])  &&(
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/b2b-onboarding/productsetups"
                    className={
                      location.pathname === "/v2/b2b-onboarding/productsetups" ? "active" : ""
                    }
                  >
                    API Product Setup
                  </NavDropdown.Item>
                 )}
                </NavDropdown>
                )}
                {/* Customer onboarding modules end */}

                {/* Enrichment onboarding modules */}
                 {
                  hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && 
                 (
                <NavDropdown
                  active={
                    window.location.pathname.split("/")[2] === "enrichment"  ? true : false
                  }
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isEnrichmentDropdownOpen ?"nav-content":""}`}>
                        <IconWebhook className="resp-nav-icon"/>
                      </span>
                      <span className={`${isEnrichmentDropdownOpen ?"nav-content":""}`}>
                        API Enrichment</span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isEnrichmentDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isEnrichmentDropdownOpen && isHovered}
                  onToggle={handleEnrichmentDropdownToggle}
                  onMouseLeave={handleEnrichmentDropdownToggleFalse}
                  id={`basic-nav-dropdown `}
                  // className={`dropdown dropdown-navbar animated `}
                  className={` dropdown dropdown-navbar animated `}
                >
                                      
                { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) && (
                <NavDropdown.Item
                    as={Link}
                    to="/v2/enrichment"
                    className={
                      location.pathname === "/v2/enrichment" ? "active" : ""
                    }
                    >
                    Manage Enrichment 
                </NavDropdown.Item>
              )}
                 
              { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/enrichment/show/new"
                    // className={
                    //   location.pathname === "/newprojects" ? "active" : ""
                    // }
                  >
                    New Enrichment 
                  </NavDropdown.Item>
                 )}
                 { hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER"
                  ]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to="/v2/enrichment/reports"
                    // className={
                    //   location.pathname === "/newprojects" ? "active" : ""
                    // }
                  >
                    Enrichment Reports
                  </NavDropdown.Item>
                 )}
                </NavDropdown>
                 )
                 }
                {/* enrichement onboarding modules end */}

                {/* L3 support modules */}
                {hasPermission(["L3SUPPORT_FULL_ACCESS","L3SUPPORT_WRITE"]) &&(
                <NavDropdown
                  // active={`${location.pathname === "/projects" || location.pathname === "newprojects" ? true : false}`}
                  title={
                    <span
                      className={`dropdown-arrow d-flex justify-content-between align-items-center`}
                    >
                      <span>
                        <Icon24Hours className="resp-nav-icon"/>
                      </span>
                      <span>L3 support</span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isL3DropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isL3DropdownOpen && isHovered}
                  onToggle={handleL3DropdownToggle}
                  onMouseLeave={handleL3DropdownToggle}
                  id="basic-nav-dropdown"
                  className={`dropdown dropdown-navbar animated `}
                >
                  <NavDropdown.Item
                    as={Link}
                    to="/projects"
                    className={
                      location.pathname === "/projects" ? "active" : ""
                    }
                  >
                    Manage Onboarding
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to="/newprojects"
                    className={
                      location.pathname === "/newprojects" ? "active" : ""
                    }
                  >
                    New Onboarding
                  </NavDropdown.Item>
                </NavDropdown>
                )}
                {/* l3 support modules end */}
                {/* Reports start */}
                {
                hasRoles([
                  "PROJECT_MANAGEMENT",
                  "ADMINISTRATOR",
                  "PROJECT_MANAGER",
                  "SUPER_MANAGER",
                  "REPORTS-MANAGEMENT"
                  ]) && (
                <Nav.Link
                  as={Link}
                  active={window.location.pathname === "/reports" ? true : false}
                  // to="https://niya-uat.cma-cgm.com/reports"
                  to={`https://${currentDomain}/reports`}
                  target="_top"
                  // onClick={() => navigate('/login')}
                  >
                  <Icon24Hours className="resp-nav-icon"/>
                  <span>Reports</span>
                </Nav.Link>
                  )
                }
                {/* Reports end*/}
              </Nav>
            </Navbar>
            )}
            {/* Page Content */}
            <div id="page-content-wrapper">
              <div className="mt-7">
                <div className="row">
                  <div className="col-md-11 col-lg-11 col-lg-offset-2">
                    <Routes>
                      {/* enrichment route */}
                      <Route path="/v2" element={<Navigate to="/v2/dashboard" />} />
                      <Route exact path={"/v2/login"} element={<Login />} />
                      {/* EDI dashbaord */}
                      <Route exact path={"/v2/dashboard"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboard/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/active/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardListFilterQuery,range)=>getAllBacklogList(dashboardListFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/tobestarted/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllToBeStartedList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/inprogress/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllInProgressList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/blocked/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardListFilterQuery,range)=>getAllBlockedList(dashboardListFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/inuat/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllInUATList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/cancelled/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllCancelledList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/noupdate/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllNoUpdateList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/newrequest/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllNewRequestList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/deployedprojects/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllDeployedProjectsList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/upcomingdeliveries/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllUpComingDeliveriesList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      {/* EDI dashboard end */}
                      {/* API dashboard start*/}
                       <Route exact path={"/v2/api/dashboard"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboard/>
                          </ProtectedRoute>
                        }
                      />
                        <Route exact path={"/v2/api/dashboard/newrequest/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllNewRequestAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                        <Route exact path={"/v2/api/dashboard/completed/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllCompletedList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/active/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllBacklogAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/tobeStarted/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllToBeStartedAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/inprogress/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllInProgressAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/blocked/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllBlockedAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/cancelled/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllCancelledAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/totalcustomer/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllTotalCustomerAPIList(apiDashboardFilterQuery,range)} isPartnerHeader={true}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/totalenrichment/projects/show"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllTotalEnrichmentAPIList(apiDashboardFilterQuery,range)} isPartnerHeader={true}/>
                          </ProtectedRoute>
                        }
                      />
                      {/* API dashboard end */}
                      {/* Projects Moduel Start */}
                       <Route
                        exact
                        path={"/v2/projects"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewProjectsListPage/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/projects/show/new"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewProjectsListPage/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/projects/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewProjectPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                       {/* projects gantt chart */}
                      <Route
                        exact
                        path={"/v2/projects/gantt"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ProjectGanttChart/>
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/projects/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ReportsProjects />
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/projects/tagsetups"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ProjectTagsPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/projects/productsetups"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ProjectProductSetupPage />
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/projects/milestonesetups"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ProjectMilestonePage />
                          </ProtectedRoute>
                        }
                      />
                      {/* Partners */}
                      <Route exact path={"/v2/partners"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <Partners/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/partners/show/new"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <Partners/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/b2b-onboarding"} element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <CustomerOnboarding/>
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/b2b-onboarding/show/new"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <CustomerOnboarding/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewOnboardingPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ReportsOnboarding />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/messagesetups"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewLaraMessageSetupPaga />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/productsetups"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewProductsSetupPage />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <Enrichment/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/show/new"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <Enrichment />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ViewEnrichmentPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[definedRoles.PROJECT_MANAGEMENT]} perms={permissions}>
                            <ReportsEnrichment/>
                          </ProtectedRoute>
                        }
                      />
                     
                    </Routes>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* </header> */}
      </div>
    </>
  );
};

export default App;
