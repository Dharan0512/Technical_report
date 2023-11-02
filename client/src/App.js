import "./App.css";
// root packages
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  BrowserRouter,
  useParams,
  useSearchParams,
  useLocation,
  Navigate
} from "react-router-dom";
// import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import WebFont from "webfontloader";
import { ReactNotifications } from "react-notifications-component";
import "bootstrap/dist/css/bootstrap.css";
import "@tabler/core/dist/css/tabler.css";
import "@tabler/core/dist/css/tabler-flags.min.css";
import "react-notifications-component/dist/theme.css";
import "react-datepicker/dist/react-datepicker.css";

import logo from "./assets/images/cmacgm-bluelogo.png";
import niyaLogo from "./assets/images/logo-niya.png";

// HTML Components
import { Image, Nav, Navbar, NavDropdown, Card } from "react-bootstrap";

// Styles
import "./assets/css/cma-cgm-theme-2023.css";

// Pages
import ViewRoadmap from "./pages/roadmap/ViewRoadmap";
import CreateRoadmapForm from "./pages/roadmap/CreateRoadmapForm";
import RoadmapGanttChart from "./pages/roadmap/RoadmapGanttChart";

function App() {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  // const location = useLocation();
  // const [useSearchParams, setSearchParams] = useSearchParams();

  const handleMenuItemClick = (item) => {
    setCurrentMenuItem(item.toLowerCase());
  };

  useEffect(() => {
    const path = window.location.pathname;
    if (path === "/projects/roadmaps/") {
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
        <header
          className="navbar navbar-expand-md navbar-light d-print-none"
          id="nav-top"
        >
          <div className="container-xl">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbar-menu"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <h1 className="navbar-brand navbar-brand-autodark d-none-navbar-horizontal pe-0 pe-md-3">
              <a href=".">
                <Image
                  src={niyaLogo}
                  className="navbar-brand-image"
                  alt="CMA CGM Logo"
                />
              </a>
            </h1>

            {isMenuVisible && (
              <Navbar.Collapse id="basic-navbar-nav ">
                <Nav className="me-auto ">
                  {/* <Nav.Link as={Link} className="niya-logo"  to={"/react"} 
                    onClick={() => handleMenuItemClick("roadmaps")}
                    active
                >
                <span className="mt-1 ">
                 GANTT CHART
                </span>
                </Nav.Link> */}
                  {/* <NavDropdown
                  title="Roadmaps"
                  id="basic-nav-dropdown"
                  className={currentMenuItem === "roadmaps" ? "active" : ""}
                  > */}
                  {/* <NavDropdown.Item
                    as={Link}
                    to={"/projects/roadmaps"}
                    onClick={() => handleMenuItemClick("roadmaps")}
                    >
                    Manage Roadmaps
                  </NavDropdown.Item> */}
                  {/* <NavDropdown.Item
                    as={Link}
                    to={"/projects/roadmaps/create"}
                    onClick={() => handleMenuItemClick("roadmaps")}
                    >
                    New Roadmaps
                  </NavDropdown.Item> */}
                  {/* <NavDropdown.Divider /> */}
                  {/* <NavDropdown.Item as={Link} to={"/projects/roadmapsreports"}  onClick={() => handleMenuItemClick("roadmaps")}>Reports</NavDropdown.Item> */}
                  {/* <NavDropdown.Item
                    as={Link}
                    to={{pathname:"/projects/roadmaps/show/:id "}}
                    onClick={() => handleMenuItemClick("roadmaps")}
                    >
                    View Roadmaps
                  </NavDropdown.Item> */}
                  {/* </NavDropdown> */}
                </Nav>
              </Navbar.Collapse>
            )}
          </div>
        </header>
        <div className="page-wrapper vh-100">
          <ReactNotifications />
          <Routes>
            <Route
              exact
              path="/projects/roadmaps/show/:id"
              element={<ViewRoadmap />}
            />
            <Route
              exact
              path="/projects/roadmaps/create"
              element={<CreateRoadmapForm />}
            />
            {/* for now this is priority */}
            {/* <Route path="/" element={<Navigate to="/react" />}/> */}
            <Route exact path="/roadmaps" element={<RoadmapGanttChart />} />
            <Route path="*" element={<Navigate to="/roadmaps" />} />
            {/* </Route> */}
            </Routes>
          {/* footer */}
          <footer className="footer d-print-none" style={{ "flex-shrink": 0 }}>
            <div className="container-xl">
              <div className="row text-left align-items-center flex-row-reverse">
                <div className="col-12">&copy; eCommerce Department</div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
