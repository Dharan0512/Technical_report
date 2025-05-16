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

import "bootstrap/dist/css/bootstrap.css";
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
import { useLoginContext } from "./context/loginContext/loginContext";
import { ProtectedRoute,roles } from "./routes";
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

function useAdjustRootFontSize() {
  useEffect(() => {
    function adjustRootFontSize() {
      const baseFontSize = 16;
      const zoomLevel = window.devicePixelRatio || 1;
      const adjustedFontSize = baseFontSize / zoomLevel;
      document.documentElement.style.fontSize = adjustedFontSize + "px";
    }

    adjustRootFontSize(); // Run on mount

    window.addEventListener("resize", adjustRootFontSize); // Re-run on resize

    return () => {
      window.removeEventListener("resize", adjustRootFontSize); // Cleanup on unmount
      // Optional: reset font size on unmount if you want
      // document.documentElement.style.fontSize = "";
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
  const {permissions} = useLoginContext()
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

  const { getRemainingTime } = useIdleTimer({
    onIdle,
    onActive,
    onAction,
    timeout: 60 * 60 * 1000,
    // timeout: 10000,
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
    // console.log("set permission", permission, permissions,permission.some((role)=>permissions.includes(role)));
    // return permission.some((role)=>permissions.includes(role))
    if (permissions.length === 0) {
      const localStorePermissions = getLocalStorageItems("userDetails");
      return permission.some((role) => JSON.parse(localStorePermissions)?.permissions.includes(role));
    } else {
      return permission.some((role) => permissions.includes(role));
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

 useAdjustRootFontSize();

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
                <IconUser size={25}/><h2>{JSON.parse(user).userName?.split(" ")[0]}</h2>{" "}
                <IconArrowBadgeDownFilled className="mt-1" stroke={9}/>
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
              className="navbar navbar-inverse fixed-top col-md-3 col-lg-2 index-1000"
              id="sidebar-wrapper"
              role="navigation"
              style={{ width: isHovered === true ? 220 : 60}}
              onMouseEnter={() => handleMouseEnter()}
              onMouseLeave={() => handleMouseLeave()}
            >
              <Nav className="nav sidebar-nav flex-column dropdown-title">
                {
                hasPermission([
                  "PROJECTS_FULLACCESS",
                  ]) && (
                <NavDropdown
                  as={Link}
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isDropdownOpen?"nav-content":""}`}>
                        <IconBrandNetflix />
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
                hasPermission([
                  "PROJECTS_FULLACCESS",
                  ]) && (
                <NavDropdown.Item
                  as={Link}
                  active={window.location.pathname.split("/")[2] === "dashboard" ? true : false}
                  to="/v2/dashboard"
                  >
                  EDI Dashboard
                </NavDropdown.Item>
                  )
                }
                {
                hasPermission([
                  "PROJECTS_FULLACCESS",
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
                {/* {
                hasPermission([
                  "PROJECTS_FULLACCESS",
                  ]) && (
                <Nav.Link
                  as={Link}
                  active={window.location.pathname.split("/")[2] === "dashboard" ? true : false}
                  to="/v2/dashboard"
                  >
                  <IconBrandNetflix />
                  <span>EDI Dashboard</span>
                </Nav.Link>
                  )
                } */}
                {/* API dashboard */}
                {/* project modules v1 */}
                {/* {
                hasPermission([
                  "SUPER-USER",
                  "PROJECTS_READONLY",
                  "PROJECTS_FULLACCESS",
                ]) && (
                <Nav.Link
                  as={Link}
                  active={window.location.pathname === "/partners" ? true : false}
                  to="https://niya.cma-cgm.com/projects"
                  target="_blank"
                  // onClick={() => navigate('/login')}
                  >
                   <IconServer2 />
                  <span>Projects</span>
                </Nav.Link>
                  )
                } */}
                {/* project modules v1 end*/}
             
                {/* project modules */}
                {/* {
                  hasPermission(["SUPER-USER","PROJECTS_READONLY","PROJECTS_FULLACCESS"]) && (
                <NavDropdown
                  active={false}
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span>
                        <IconServer2 />
                      </span>

                      <span>Projects</span>
                      <span className={`dropdown-arrow justify-content-end`}>
                        {isProjectsDropdownOpen ? (
                          <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                        ) : (
                          <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                        )}
                      </span>
                    </span>
                  }
                  show={isProjectsDropdownOpen}
                  onToggle={handleProjectsDropdownToggle}
                  id="basic-nav-dropdown"
                  className={`dropdown dropdown-navbar animated `}
                >
                  <NavDropdown.Item
                    as={Link}
                    className={
                      location.pathname === "/manageprojects" ? "active" : ""
                    }
                    // active={window.location.pathname === "/projects" ? true : false}
                    to="https://niya.cma-cgm.com/projects"
                    target="_blank"
                  >
                    <Nav.Link>
                    Manage Projects
                    </Nav.Link>
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to="/newprojects"
                    className={
                      location.pathname === "/newprojects" ? "active" : ""
                    }
                  >
                    New Projects
                  </NavDropdown.Item>
                </NavDropdown>
                )} */}
                {
                 hasPermission([
                  "SUPER-USER",
                  "PROJECTS_MANAGER",
                  "PROJECTS_MANAGEMENT",
                  "PROJECTS_FULLACCESS",
                  "PROJECTS_READONLY",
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
                        <IconServer2 />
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
                >
                                      
                {
                 hasPermission([
                  "SUPER-USER",
                  "PROJECTS_FULLACCESS",
                  "PROJECTS_MANAGER",
                  "PROJECTS_MANAGEMENT",
                  "PROJECTS_READONLY",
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
                  {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
                  <NavDropdown.Item
                    as={Link}
                    // to={`https://${currentDomain}/projects/create`}
                    to={`/v2/projects/show/new`}
                    // target="_top"
                  >
                    New Projects 
                  </NavDropdown.Item>
                 )}
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
                   <NavDropdown.Item
                   as={Link}
                   to="/v2/projects/gantt"
                   >
                      Gantt Chart 
                  </NavDropdown.Item>
                 )}
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS","PROJECTS_READONLY"]) &&(
                   <NavDropdown.Item
                   as={Link}
                  //  to={`https://${currentDomain}/projects/reports`}
                   to={`/v2/projects/reports`}
                  //  target="_top"
                   >
                    Reports
                  </NavDropdown.Item>
                 )}
                 <NavDropdown.Divider/>
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/projects/tags`}
                    target="_top"
                  >
                    Tags
                  </NavDropdown.Item>
                 )}
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/projects/productsetups`}
                    target="_top"
                  >
                    Product Setup
                  </NavDropdown.Item>
                 )}
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/projects/milestonesetups`}
                    target="_top"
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
                  hasPermission([
                    "SUPER-USER",
                    "PROJECTS_READONLY",
                    "PROJECTS_FULLACCESS",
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
                        <IconUsersGroup />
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
                {  hasPermission([
                  "SUPER-USER",
                  "PROJECTS_READONLY",
                  "PROJECTS_FULLACCESS",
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

                { hasPermission([
                  "SUPER-USER",
                  "PROJECTS_FULLACCESS",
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
                { hasPermission([
                  "SUPER-USER",
                  "PROJECTS_FULLACCESS",
                ]) && 
                  <NavDropdown.Item
                    as={Link}
                    to={`https://${currentDomain}/partners/reports`}
                    target="_top"
                  >
                    Reports 
                  </NavDropdown.Item>
              }
                </NavDropdown>
                )}
                {/* Partners modules end*/}

                {/* Customer onboarding modules */}
                {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS","PROJECTS_READONLY"]) && (
                <NavDropdown
                  active={
                    window.location.pathname.split("/")[2] === "b2b-onboarding" ? true : false
                  }
                  title={
                    <span
                      className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
                    >
                      <span className={`${isCustomerDropdownOpen ?"nav-content":""}`}>
                        <IconCloudComputing />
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
                {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS","PROJECTS_READONLY"]) && (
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
                {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) && (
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
                  {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) && (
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
                </NavDropdown>
                )}
                {/* Customer onboarding modules end */}

                {/* Enrichment onboarding modules */}
                 {
                 hasPermission(["SUPER-USER","PROJECTS_FULLACCESS","PROJECTS_READONLY"]) && 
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
                        <IconWebhook />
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
                                      
                {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS","PROJECTS_READONLY"]) && (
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
                 
              {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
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
                 {hasPermission(["SUPER-USER","PROJECTS_FULLACCESS"]) &&(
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
                        <Icon24Hours />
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
                hasPermission([
                  // "SUPER-USER",
                  // "PROJECTS_READONLY",
                  // "PROJECTS_FULLACCESS",
                  "REPORTS-MANAGEMENT",
                  "REPORTS-READONLY"
                ]) && (
                <Nav.Link
                  as={Link}
                  active={window.location.pathname === "/reports" ? true : false}
                  // to="https://niya-uat.cma-cgm.com/reports"
                  to={`https://${currentDomain}/reports`}
                  target="_top"
                  // onClick={() => navigate('/login')}
                  >
                  <Icon24Hours />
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
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboard/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/active/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardListFilterQuery,range)=>getAllBacklogList(dashboardListFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/tobestarted/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllToBeStartedList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/inprogress/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllInProgressList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/blocked/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardListFilterQuery,range)=>getAllBlockedList(dashboardListFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/inuat/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllInUATList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/cancelled/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllCancelledList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/noupdate/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllNoUpdateList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/newrequest/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllNewRequestList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/deployedprojects/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllDeployedProjectsList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/dashboard/upcomingdeliveries/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewDashboardListPage dashAPIURL={(dashboardFilterQuery,range)=>getAllUpComingDeliveriesList(dashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      {/* EDI dashboard end */}
                      {/* API dashboard start*/}
                       <Route exact path={"/v2/api/dashboard"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboard/>
                          </ProtectedRoute>
                        }
                      />
                        <Route exact path={"/v2/api/dashboard/newrequest/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllNewRequestAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                        <Route exact path={"/v2/api/dashboard/completed/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllCompletedList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/active/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllBacklogAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/tobeStarted/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllToBeStartedAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/inprogress/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllInProgressAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/blocked/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllBlockedAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/cancelled/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllCancelledAPIList(apiDashboardFilterQuery,range)}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/totalcustomer/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewAPIDashboardListPage dashAPIURL={(apiDashboardFilterQuery,range)=>getAllTotalCustomerAPIList(apiDashboardFilterQuery,range)} isPartnerHeader={true}/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/api/dashboard/totalenrichment/projects/show"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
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
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewProjectsListPage/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/projects/show/new"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewProjectsListPage/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/projects/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewProjectPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/projects/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ReportsProjects />
                          </ProtectedRoute>
                        }
                      />
                      {/* Partners */}
                      <Route exact path={"/v2/partners"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <Partners/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/partners/show/new"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <Partners/>
                          </ProtectedRoute>
                        }
                      />
                      <Route exact path={"/v2/b2b-onboarding"} element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <CustomerOnboarding/>
                          </ProtectedRoute>
                        }
                      />
                       <Route
                        exact
                        path={"/v2/b2b-onboarding/show/new"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <CustomerOnboarding/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewOnboardingPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/b2b-onboarding/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ReportsOnboarding />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <Enrichment/>
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/show/new"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <Enrichment />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/show/:id"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ViewEnrichmentPage ids={id} />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        exact
                        path={"/v2/enrichment/reports"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ReportsEnrichment/>
                          </ProtectedRoute>
                        }
                      />
                      {/* projects gantt chart */}
                      <Route
                        exact
                        path={"/v2/projects/gantt"}
                        element={
                          <ProtectedRoute requiredRoles={[roles.SUPER_USER]} perms={permissions}>
                            <ProjectGanttChart/>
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
