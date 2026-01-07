import React,{useEffect, useRef, useState} from 'react'
import { Dropdown,DropdownButton,ButtonGroup} from 'react-bootstrap';
import styled from 'styled-components';
const CustomDropdown = ({ variant="primary", defaultValue, data, dropDownOptions, isDisabled,handleValueChange,id }) => {
  const [selectedValue,setSelectedValue] = useState(data);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const handleSelect = (item)=>{
    setSelectedValue(item.label)
    setShowDropdown(false)
    if (typeof handleValueChange === 'function') {
      handleValueChange({id,label: item.label}); // Pass the selected value to the callback
    } else {
      console.warn("handleValueChange is not a function or not provided",typeof handleValueChange);
    }
  }

  const toggleDropdown = (e)=>{
    // setShowDropdown((prev)=>!prev)
  }

  const handleBlur = (e)=>{
    // if(!dropdownRef.current.contains(e.relatedTarget)){
    //   setShowDropdown(false)
    // }
  }
  const handleVarient = (str)=>{
    switch (str) {
      case "Active":
        return "success"
      case "Deactivated":
        return "danger"
      case "b2b":
        return "danger"
      default:
        return "warning"
    }
  }

  return (
      <Wrapper>
    <div ref={dropdownRef} onBlur={handleBlur}>
    <DropdownButton
      as={ButtonGroup} 
      size="sm"
      key={variant}
      id={`custom-onboarding-dropdown`}
      variant={handleVarient(selectedValue)}
      disabled={isDisabled}
      // onSelect={()=>handleValueChange(selectedValue)}
      title={
        <div className="dropdown-title">
            <span className="mx-1">{selectedValue}</span>
            <span className="dropdown-icon">▼</span> {/* Add the icon here */}
        </div>
      }
      >
      {
        dropDownOptions?.map((item,index)=>{
          return(
            <Dropdown.Item key={index} onClick={()=>handleSelect(item)}>{item.label}</Dropdown.Item>
          )
        })
      }
    </DropdownButton>
    </div>
      </Wrapper>
  );
};

const Wrapper = styled.div`
#custom-onboarding-dropdown .dropdown-menu {
  width: auto; 
  min-width: 100px; 
}

#custom-onboarding-dropdown .dropdown-item {
  width: 50px; 
  text-align: center;
  padding: 5px 10px; 
  white-space: nowrap;
}
#custom-onboarding-dropdown .dropdown-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`;



export default CustomDropdown
