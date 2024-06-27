import React, { useState, useEffect } from "react";
import { BrowserRouter, Link, useLocation,Routes,Route } from "react-router-dom";
import { Navbar, Nav, NavDropdown } from "react-bootstrap";

import "./sidebar.css"; // Import your custom CSS file

import "bootstrap/dist/css/bootstrap.css";
import {
  IconArrowBadgeDownFilled,
  IconArrowBadgeUpFilled,
  IconBrandNetflix,
  IconRoad,
  IconServer2,
  IconUsersGroup,
  IconCloudComputing,
  IconWebhook,
  Icon24Hours,
} from "@tabler/icons-react";

import WebFont from "webfontloader";
import Enrichment from "./pages/enrichment/Enrichment";

const Sidebar = () => {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  // test
  const [showBelowNavbar, setShowBelowNavbar] = useState(false);
  const [showSubDropdown, setShowSubDropdown] = useState(false); // New state for sub-dropdown
  const [isDropdownOpen, setDropdownOpen] = useState(false); // dropdown arrow
  const [isRoadmapDropdownOpen, setRoadmapDropdownOpen] = useState(false);
  const [isProjectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [isPartnersDropdownOpen, setPartnersDropdownOpen] = useState(false);
  const [isCustomerDropdownOpen, setCustomerDropdownOpen] = useState(false);
  const [isEnrichmentDropdownOpen, setEnrichmentDropdownOpen] = useState(false);
  const [isL3DropdownOpen, setL3DropdownOpen] = useState(false);

  const handleRoadmapDropdownToggle = () => {
    setRoadmapDropdownOpen(!isRoadmapDropdownOpen);
  };

  const handleProjectsDropdownToggle = () => {
    setProjectsDropdownOpen(!isProjectsDropdownOpen);
  };

  const handlePartnersDropdownToggle = () => {
    setPartnersDropdownOpen(!isPartnersDropdownOpen);
  };

  const handleCustomerDropdownToggle = () => {
    setCustomerDropdownOpen(!isCustomerDropdownOpen);
  };

  const handleEnrichmentDropdownToggle = () => {
    setEnrichmentDropdownOpen(!isEnrichmentDropdownOpen);
  };

  const handleL3DropdownToggle = () => {
    setL3DropdownOpen(!isL3DropdownOpen);
  };

  const handleDropdownToggle = (e) => {
    console.log("item", e);
    setDropdownOpen(!isDropdownOpen);
  };
  // const location = useLocation();
  // const [useSearchParams, setSearchParams] = useSearchParams();

  const handleMenuItemClick = (item) => {
    setCurrentMenuItem(item.toLowerCase());
  };

  // Function to handle mouse enter event
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

 

  useEffect(() => {
    const path = window.location.pathname;
    const pathSplit = path.split("/");
    const currentMenuItem = pathSplit[1] || "home";
    setCurrentMenuItem(currentMenuItem.toLowerCase());
    WebFont.load({
      custom: {
        families: ["Antonio-Bold"],
      },
    });
    console.log("pathname", location.pathname, location.pathname === "/home");
  }, []);

  return (
    <div id="wrapper" className={`toggled`}>
      <div className="overlay"></div>
      {/* Sidebar */}
      <Navbar
        defaultChecked={"/home"}
        className="navbar navbar-inverse fixed-top"
        id="sidebar-wrapper"
        role="navigation"
        style={{ width: isHovered === true ? 220 : 63 }}
        onMouseEnter={() => handleMouseEnter()}
        onMouseLeave={() => handleMouseLeave()}
      >
        <Nav className="nav sidebar-nav flex-column dropdown-title">
          <Nav.Link as={Link} active={location.pathname === "/home"} to="/home">
            <IconBrandNetflix />
            <span>Dashboard</span>
          </Nav.Link>

          {/* Roadmap modules */}
          <NavDropdown
            active={true}
            title={
              <span className={`dropdown-arrow d-flex align-items-start`}>
                <span>
                  <IconRoad />
                </span>
                <span>Roadmap</span>{" "}
                <span className={`dropdown-arrow justify-content-end`}>
                  {isRoadmapDropdownOpen ? (
                    <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                  ) : (
                    <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                  )}
                </span>
              </span>
            }
            show={isRoadmapDropdownOpen}
            onToggle={handleRoadmapDropdownToggle}
            id="basic-nav-dropdown"
            className={`dropdown dropdown-navbar animated `}
          >
            <NavDropdown.Item
              as={Link}
              to="/roadmaps"
              className={location.pathname === "/pictures" ? "active" : ""}
            >
              Manage Roadmaps
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newroadmaps"
              className={location.pathname === "/roadmaps" ? "active" : ""}
            >
              New Roadmaps
            </NavDropdown.Item>
          </NavDropdown>
          {/* project modules */}
          <NavDropdown
            active={true}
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
              to="/projects"
              className={location.pathname === "/projects" ? "active" : ""}
            >
              Manage Projects
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newprojects"
              className={location.pathname === "/newprojects" ? "active" : ""}
            >
              New Projects
            </NavDropdown.Item>
          </NavDropdown>
          {/* project modules end */}

          {/* Partners modules */}
          <NavDropdown
            title={
              <span
                className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
              >
                <span>
                <IconUsersGroup /> 
                </span>
                
                <span>Partners</span>
                <span className={`dropdown-arrow justify-content-end`}>

                {isPartnersDropdownOpen ? (
                  <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                  ) : (
                    <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                    )}
                </span>
              </span>
            }
            show={isPartnersDropdownOpen}
            onToggle={handlePartnersDropdownToggle}
            id="basic-nav-dropdown"
            className={`dropdown dropdown-navbar animated `}
          >
            <NavDropdown.Item
              as={Link}
              to="/projects"
              className={location.pathname === "/projects" ? "active" : ""}
            >
              Manage Partners
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newprojects"
              className={location.pathname === "/newprojects" ? "active" : ""}
            >
              New Partners
            </NavDropdown.Item>
          </NavDropdown>
          {/* Partners modules end*/}

          {/* Customer onboarding modules */}
          <NavDropdown
            title={
              <span
                className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
              >
                <span>

                <IconCloudComputing />
                </span>
                 <span>Cust. Onboarding</span>{" "}
                 <span className={`dropdown-arrow justify-content-end`}>

                {isCustomerDropdownOpen ? (
                  <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                  ) : (
                    <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                    )}
                    </span>
              </span>
            }
            show={isCustomerDropdownOpen}
            onToggle={handleCustomerDropdownToggle}
            id="basic-nav-dropdown"
            className={`dropdown dropdown-navbar animated `}
          >
            <NavDropdown.Item
              as={Link}
              to="/projects"
              className={location.pathname === "/projects" ? "active" : ""}
            >
              Manage Onboarding
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newprojects"
              className={location.pathname === "/newprojects" ? "active" : ""}
            >
              New Onboarding
            </NavDropdown.Item>
          </NavDropdown>
          {/* Customer onboarding modules end */}

          {/* Enrichment onboarding modules */}
          <NavDropdown
            title={
              <span
                className={`dropdown-arrow  d-flex justify-content-between align-items-center`}
              >
                <span>
                <IconWebhook />
                </span>
                 <span>API Enrichment</span>
                 <span className={`dropdown-arrow justify-content-end`}>

                {isEnrichmentDropdownOpen ? (
                  <IconArrowBadgeUpFilled className="icon-arrow-Badge" />
                  ) : (
                    <IconArrowBadgeDownFilled className="icon-arrow-Badge" />
                    )}
                    </span>
              </span>
            }
            show={isEnrichmentDropdownOpen}
            onToggle={handleEnrichmentDropdownToggle}
            id="basic-nav-dropdown"
            className={`dropdown dropdown-navbar animated `}
          >
            <NavDropdown.Item
              as={Link}
              to="/v2/enrichment"
              className={location.pathname === "/projects" ? "active" : ""}
            >
              Manage Onboarding
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newprojects"
              className={location.pathname === "/newprojects" ? "active" : ""}
            >
              New Onboarding
            </NavDropdown.Item>
          </NavDropdown>
          {/* enrichement onboarding modules end */}

          {/* L3 support modules */}
          <NavDropdown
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
            show={isL3DropdownOpen}
            onToggle={handleL3DropdownToggle}
            id="basic-nav-dropdown"
            className={`dropdown dropdown-navbar animated `}
          >
            <NavDropdown.Item
              as={Link}
              to="/projects"
              className={location.pathname === "/projects" ? "active" : ""}
            >
              Manage Onboarding
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/newprojects"
              className={location.pathname === "/newprojects" ? "active" : ""}
            >
              New Onboarding
            </NavDropdown.Item>
          </NavDropdown>
          {/* l3 support modules end */}
        </Nav>
      </Navbar>

      {/* Page Content */}
      <div id="page-content-wrapper">
        <div className="page-begin">
          <div className="row">
            <div className="col-lg-8 col-lg-offset-2">
        <Routes>
          {/* enrichment route */}
          <Route exact path={"/v2/enrichment"}
          element={<Enrichment/>}
          />
        </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
