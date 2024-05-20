import React, { useState } from "react";
import "../../assets/css/Home/CustomNav.css";
import { Image, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";

// icons
import dashboard from "../../assets/images/icons/dashboard-icon.svg";
import roadmap from "../../assets/images/icons/roadmap-icon.svg";
import projects from "../../assets/images/icons/projects-icon.svg";
import partners from "../../assets/images/icons/partners-icon.svg";
import onboarding from "../../assets/images/icons/onboarding-icon.svg";
import enrichment from "../../assets/images/icons/enrichment-icon.svg";
import support from "../../assets/images/icons/support-icon.svg";
import pricing from "../../assets/images/icons/pricing-icon.svg";
import invoice from "../../assets/images/icons/invoice-icon.svg";
import reports from "../../assets/images/icons/reports-icon.svg";
import user from "../../assets/images/icons/user-icon.svg";

const listLogos = [
  { name: "Dashboard", link: dashboard },
  { name: "Roadmaps", link: roadmap },
  { name: "Projects", link: projects },
  { name: "Partners", link: partners },
  { name: "Onboarding", link: onboarding },
  { name: "Enrichment", link: enrichment },
  { name: "Support", link: support },
  { name: "Pricing", link: pricing },
  { name: "Invoice", link: invoice },
  { name: "Reports", link: reports },
  { name: "Adminstration", link: user },
];
const CustomNav = () => {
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

  // Function to handle mouse leave event
  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <Nav
      className="navbar-menu"
      style={{ width: isHovered === true ? 200 : 70 }}
      onMouseEnter={() => handleMouseEnter()}
      onMouseLeave={() => handleMouseLeave()}
    >
      {/* <div className="burger" onClick={() => openClose()}>
        <Image src={dashboard} alt="Niya" />
      </div> */}
      {/* <ul className="navbar__list">
          {listLogos.map((index, i)=>{
             return (
         <div className="navbar__li-box" key={`icon${i}`} > 
            <Image src={index.link}
                alt={index.link} 
                // style={{paddingLeft: isHovered === false ? 27: 17}}
            />
            <li
              className="navbar__li"
              style={{ display: isHovered === true ? "inline-block" : "none", color: "#ffff",fontFamily: "antonio" }}
            >
                {index.name}
            </li>
          </div>
             )
          })}
      </ul> */}
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="flex-column ">
          <Nav.Link
            as={Link}
            className="niya-logo"
            to={"/roadmaps"}
            onClick={() => handleMenuItemClick("roadmaps")}
            active
          >
            <span className="mt-1">GANTT CHART</span>
          </Nav.Link>
          <NavDropdown
            title="Roadmaps"
            id="basic-nav-dropdown"
            className={currentMenuItem === "roadmaps" ? "active" : ""}
          >
            <NavDropdown.Item
              as={Link}
              to={"/projects/roadmaps"}
              onClick={() => handleMenuItemClick("roadmaps")}
            >
              Manage Roadmaps
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to={"/projects/roadmaps/create"}
              onClick={() => handleMenuItemClick("roadmaps")}
            >
              New Roadmaps
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item
              as={Link}
              to={"/projects/roadmapsreports"}
              onClick={() => handleMenuItemClick("roadmaps")}
            >
              Reports
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to={{ pathname: "/projects/roadmaps/show/:id" }}
              onClick={() => handleMenuItemClick("roadmaps")}
            >
              View Roadmaps
            </NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar.Collapse>
    </Nav>
  );
};

export default CustomNav;
