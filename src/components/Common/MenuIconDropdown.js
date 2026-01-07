import React, { useState } from 'react';
import styled from 'styled-components';
const MenuIconDropdown = ({svgFunction, pngFunction, csvFunction}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleDownloadSVG = ()=>{

  }
  const handleDownloadPNG= ()=>{

  }
  const handleDownloadCSV = ()=>{

  }

  return (
    <DropdownMenu>

    <div className="menu-container">
      <button className="menu-icon" onClick={toggleDropdown}>
        &#9776; {/* This represents the hamburger menu icon */}
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          <ul>
            {/* <li>Download SVG</li> */}
            {/* <li>Download PNG</li> */}
            <li onClick={csvFunction}>Download CSV</li>
          </ul>
        </div>
      )}
    </div>
      </DropdownMenu>
  );
};

const DropdownMenu = styled.div`
  .menu-container {
  position: relative;
  display: inline-block;
}

.menu-icon {
  font-size: 20px;
  cursor: pointer;
  border: none;
  background: none;
}

.dropdown-menu {
  display: block;
  position: absolute;
  top: 100%;
  left: 0;
  background-color: white;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  z-index: 1;
  width: 109px; /* Adjust the width as needed */
}

.dropdown-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.dropdown-menu li {
  padding: 8px 16px;
}

.dropdown-menu li a {
  text-decoration: none;
  color: black;
  display: block;
}

.dropdown-menu li:hover {
  background-color: #f1f1f1;
}

`;

export default MenuIconDropdown;
