
import React, { useState,useEffect } from 'react';
import { BrowserRouter, Link } from 'react-router-dom';
import { Navbar, Nav, NavDropdown } from 'react-bootstrap';

import './sidebar.css'; // Import your custom CSS file

import "bootstrap/dist/css/bootstrap.css";
import { IconArrowBadgeDownFilled,IconBrandNetflix,IconRoad,IconServer2,IconUsersGroup,IconCloudComputing } from "@tabler/icons-react";

import WebFont from "webfontloader";




const Sidebar = () => {
  const [isClosed, setIsClosed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  // const location = useLocation();
  // const [useSearchParams, setSearchParams] = useSearchParams();

  const handleMenuItemClick = (item) => {
    setCurrentMenuItem(item.toLowerCase());
  };

  // Function to handle mouse enter event
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleToggle = () => {
    setIsClosed(!isClosed);
  };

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
    <div id="wrapper" className={'toggled'}>
      <div className="overlay"></div>
      {/* Sidebar */}
      <Navbar className="navbar navbar-inverse fixed-top" id="sidebar-wrapper" role="navigation">
        <Nav className="nav sidebar-nav flex-column dropdown-title">
          <Nav.Link as={Link} to="#home"><IconBrandNetflix/><span>Dashboard</span></Nav.Link>
          {/* Roadmap modules */}
          <NavDropdown title={<span><IconRoad/> <span>Roadmap</span><IconArrowBadgeDownFilled style={{color: "#04246A"}}/></span>} id="basic-nav-dropdown" className='dropdown dropdown-navbar animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage Roadmaps</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="#awards">New Roadmaps</NavDropdown.Item>
            <NavDropdown.Divider/>
            <NavDropdown.Item as={Link} to="#awards">Reports</NavDropdown.Item>
          </NavDropdown>
          {/* project modules */}
          <NavDropdown title={<span><IconServer2/> <span>Projects</span><IconArrowBadgeDownFilled style={{color: "#04246A"}}/></span>} id="basic-nav-dropdown" className='dropdown dropdown-navbar animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage Projects</NavDropdown.Item>
            <NavDropdown.Divider/>
            <NavDropdown.Item as={Link} to="#books">Reports</NavDropdown.Item>
          </NavDropdown>
          {/* Partners modules */}
          <NavDropdown title={<span><IconUsersGroup/> <span>Partners</span><IconArrowBadgeDownFilled style={{color: "#04246A"}}/></span>} id="basic-nav-dropdown" className='dropdown dropdown-navbar animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage partners</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="#videos">New partners</NavDropdown.Item>
          </NavDropdown>
          {/* Customer Onboarding modules */}
          <NavDropdown title={<span><IconCloudComputing/> <span>Customer Onboarding</span><IconArrowBadgeDownFilled style={{color: "#04246A"}}/></span>} id="basic-nav-dropdown" className='dropdown animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage Onboarding Requests</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="#videos">New Onboarding Request</NavDropdown.Item>
            <NavDropdown.Divider/>
            <NavDropdown.Item as={Link} to="#books">Reports</NavDropdown.Item>
          </NavDropdown>
          {/*Enrichment modules */}
          <NavDropdown title={<span><IconRoad/> <span>Enrichment Onboarding</span><IconArrowBadgeDownFilled/></span>} id="basic-nav-dropdown" className='dropdown animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage Enrichment</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="#videos">New Enrichment Request</NavDropdown.Item>
            <NavDropdown.Divider/>
            <NavDropdown.Item as={Link} to="#books">Reports</NavDropdown.Item>
          </NavDropdown>
          {/* L3 modules */}
          <NavDropdown title={<span><IconRoad/> <span>Projects</span><IconArrowBadgeDownFilled/></span>} id="basic-nav-dropdown" className='dropdown animated'>
            <NavDropdown.Item as={Link} to="#pictures" >Manage Roadmaps</NavDropdown.Item>
            <NavDropdown.Item as={Link} to="#videos">New Roadmaps</NavDropdown.Item>
            <NavDropdown.Divider/>
            <NavDropdown.Item as={Link} to="#books">Reports</NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar>

      {/* Page Content */}
      <div id="page-content-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-lg-offset-2">
              <h1>Page component</h1>
              {/* Your page content goes here */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;