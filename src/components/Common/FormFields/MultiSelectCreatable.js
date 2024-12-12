import { IconCircleDashedCheck, IconCircleDashedX } from '@tabler/icons-react';
import React, { useEffect, useState } from 'react';
import Select from 'react-select/creatable';
import {components} from "react-select"
import styled from 'styled-components';

const MultiSelectCreatable = ({name,defaultValue,validated,readOnly=false,handleChange}) => {
  const [selectedOptions, setSelectedOptions] = useState(defaultValue);
  
    // const [selectedOptions, setSelectedOptions] = useState(defaultValue);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation regex

  // Handle user input with CSV
  const handleCSVInput = (inputValue) => {
    const sanitizedOptions = inputValue
    .split(",") // Split by comma
    .map((email) => email.trim()) // Trim whitespace
    .filter((email) => emailRegex.test(email)) // Filter invalid emails
    .map((email) => ({ label: email, value: email })); // Convert to option format
    
    // Merge sanitized options with existing selected options
    setSelectedOptions((prevSelectedOptions) => [
      ...(prevSelectedOptions || []),
      ...sanitizedOptions,
    ]);
    console.log(inputValue,"inputValue","sanitized input",sanitizedOptions,"select options",selectedOptions)

    // Notify parent component of changes
    handleChange(sanitizedOptions, { action: "select-option", name });
  };
  // Predefined options
  const options = [
    { label: 'mdr.drb@cma-cgm.com', value: 'option1' },
    { label: 'mdr.rb@cma-cgm.com', value: 'option2' },
    { label: 'mdr.rb@cma-cgm.com', value: 'option3' },
  ];

  // Handle selection change
  const handleChanges = (value,action) => {
    setSelectedOptions(value);
  };

  // Handle creation of new options
  const handleCreateOption = (inputValue) => {
    // const newOption = { label: inputValue, value: inputValue.toLowerCase().replace(/\s+/g, ''), name:name };
    const newOption = { label: inputValue, value: inputValue};
    setSelectedOptions(prevSelectedOptions => [
    ...(prevSelectedOptions || []), // Use empty array if selectedOptions is null
    newOption
  ]);
    handleChange(newOption,{action:"select-option",name:name})
  };

  const handleStyles = {
     control: (base, state) => ({
      ...base,
      border: 'none', // Remove the default border
      borderBottom: '1px solid black', // Add only bottom border
      borderRadius: '0px',
      boxShadow: 'none', // Remove the box-shadow for focus state
      '&:hover': {
        borderBottom: '1px solid black', // Keep the bottom border on hover
      },
      '&:focus': {
        borderBottom: '1px solid black', // Keep the bottom border when focused
        outline: 'none', // Remove the default outline
      },
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: '#e0e0e0', // Optional: customize background color of selected items
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: '#333', // Customize label color
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: '#ff0000', // Customize remove button color
      '&:hover': {
        backgroundColor: '#ff0000', // Remove button hover effect
        color: '#fff',
      },
    }),
  }

  const CustomNoOptionsMessage = (props) => {
  return (
    <components.NoOptionsMessage {...props}>
      <span>Already exists</span>
    </components.NoOptionsMessage>
  );
};
useEffect(()=>{
  setSelectedOptions(defaultValue)
},[defaultValue])
  return (
    <>
    <Wrapper>
    <div>
      <Select
        isMulti
        value={selectedOptions}
        defaultValue={defaultValue}
        name={name}
        onChange={(value,action)=>handleChange(value,{...action,name: name})}
        // onCreateOption={handleCreateOption} // Function to handle new option creation
        onCreateOption={handleCSVInput} // Function to handle new option creation
        // defaultValue={[{value:"id",label:"id"}]}
        placeholder=""
        styles={handleStyles}
        components={{ DropdownIndicator: ()=> null, IndicatorSeparator: null,
          Menu: (props)=>{return props.selectProps.inputValue ? <components.Menu {...props} />: null}, NoOptionsMessage:CustomNoOptionsMessage}}
        isDisabled={readOnly}
        options={[]}
      />
    </div>
    <div className='icons'>
      <i>
        {validated && 
          <IconCircleDashedCheck size={20} stroke={2} color="green"/>
        }
      </i>
      <i>
        {validated !== null && !validated  &&
        <IconCircleDashedX size={20} stroke={2} color='red'/> 
        }
      </i> 
    </div>
    </Wrapper>
    </>
  );
};

const Wrapper = styled.div`

.icons {
  position: absolute;
  right: 13%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  width: 20px;
  height: 20px;
  margin-top: -30px;
  transition: all .25s ease;
}
`;

export default MultiSelectCreatable;
