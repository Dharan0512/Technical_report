import "./App.css";
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  BrowserRouter,
  useParams,
  useSearchParams,
  useLocation,
  Navigate,
} from "react-router-dom";
import CustomNav from "./components/Common/VerticalNav";
import WebFont from "webfontloader";
import "bootstrap/dist/css/bootstrap.css";
import "@tabler/core/dist/css/tabler.css";
import "@tabler/core/dist/css/tabler-flags.min.css";
import "react-notifications-component/dist/theme.css";
import "react-datepicker/dist/react-datepicker.css";

import {
  Image,
  Nav,
  Navbar,
  NavDropdown,
  Card,
  Container,
} from "react-bootstrap";

// icons
import { IconArrowBadgeDownFilled, IconUser } from "@tabler/icons-react";

//styles
import "./assets/css/cma-cgm-theme-2024.css";

//pages

// logos
import dashboard from "./assets/images/icons/dashboard-icon.svg";
import roadmap from "./assets/images/icons/roadmap-icon.svg";
import projects from "./assets/images/icons/projects-icon.svg";
import partners from "./assets/images/icons/partners-icon.svg";
import onboarding from "./assets/images/icons/onboarding-icon.svg";
import enrichment from "./assets/images/icons/enrichment-icon.svg";
import support from "./assets/images/icons/support-icon.svg";
import pricing from "./assets/images/icons/pricing-icon.svg";
import invoice from "./assets/images/icons/invoice-icon.svg";
import reports from "./assets/images/icons/reports-icon.svg";
import user from "./assets/images/icons/user-icon.svg";
import Sidebar from "./Sidebar";

function Apps() {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isHovered, setIsHovered] = useState("");
    const [isMenuVisible, setIsMenuVisible] = useState(true);
  const handleMenuItemClick = (item) => {
    setCurrentMenuItem(item.toLowerCase());
  };
  // Function to handle mouse enter event
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Function to handle mouse leave event
  const handleMouseLeave = () => {
    setIsHovered(false);
  };


   useEffect(() => {
    const path = window.location.pathname;
        if (path === "/") {
            setIsMenuVisible(false);
        } else {
            setIsMenuVisible(true);
    }
  }, [isMenuVisible]);

  useEffect(() => {
    const path = window.location.pathname;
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

  return (
    <BrowserRouter>
      <div className="page" id="page">
        {/* header */}
        <header
          className="navbar navbar-expand-md navbar-light d-print-none"
          id="nav-top"
        >
          <div className="nav">
            <span className="niya-logo">
              <span className="navbar-brand-image">Niya</span>
            </span>
          {/* <div className="nav nav-end">
            <span className="niya-user">
              <IconUser/>
              <span className="navbar-user-image">User</span>
            </span>
          </div> */}
          </div>
          
          
        </header>
        {/* nav bar */}
        <div className="page-wrapper">
          {/* <div
            className="navbar-ver-menu"
            style={{ width: isHovered === true ? 200 : 70}}
            onMouseEnter={() => handleMouseEnter()}
            onMouseLeave={() => handleMouseLeave()}
          >
            <ul className="navbar__list">
              <li
                className={`navbar__li-box ${isHovered ? 'active': ''}`}
                onClick={() => {
                  handleMenuItemClick("roadmaps");
                }}
              >
                <Image src={dashboard} alt="dashboard"  className="navbar__li-icon"/>
                <span
                  className="navbar__li"
                  style={{
                    display: isHovered === true ? "inline-block" : "inline-block",
                    fontFamily: "antonio",
                  }}
                >
                  Dashboard
                </span>
              </li>
              <li className="navbar__li-box">
                <div className="navbar__li-header">
                  <Image src={roadmap} alt="roadmap" />
                  <span
                    className="navbar__li"
                    style={{
                        display: isHovered ? "inline-block" : "none",
                        fontFamily: "antonio",
                    }}
                    >
                    Roadmaps
                  </span>
                  <span  id="dashboard-icon">
                    <IconArrowBadgeDownFilled  color="#ffff"/>
                  </span>
                </div>
                <ul className="navbar__dropdown">
                  <li>
                    <Link
                      to="/projects/roadmaps"
                      onClick={() => handleMenuItemClick("manage-roadmaps")}
                    >
                      Manage Roadmaps
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/roadmaps/create"
                      onClick={() => handleMenuItemClick("new-roadmaps")}
                    >
                      New Roadmaps
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/roadmapsreports"
                      onClick={() => handleMenuItemClick("roadmap-reports")}
                    >
                      Reports
                    </Link>
                  </li>
                </ul>
              </li>
              <div className="navbar__li-box">
                <Image src={projects} alt="roadmap" />
                <li
                  className="navbar__li"
                  style={{
                    display: isHovered === true ? "inline-block" : "none",
                    color: "#ffff",
                    fontFamily: "antonio",
                  }}
                >
                  Projects
                </li>
              </div>

            </ul>
          </div> */}
              <Sidebar/>
        </div>
        {/* footer */}
        {/* <footer className="footer d-print-none" style={{ "flex-shrink": 2 }}>
          <div className="container">
            <div className="row text-left align-items-center flex-row-reverse">
              <div className="col-12">&copy; eCommerce Department</div>
            </div>
          </div>
        </footer> */}
      </div>
    </BrowserRouter>
  );
}

export default Apps;
