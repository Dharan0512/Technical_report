import React from 'react'
import Select from "react-select"

const CustomCountrySelect = ({id,name,handleObjChange,suggestions,value,placeholder,
  isSearchable,isClearable,required=false,customStyles,redirectUrl
}) => {
  return (
    <>
      <Select
        onChange={(newValue,type)=>handleObjChange(id,newValue,type)} 
        options={suggestions}
        value={value}
        placeholder={placeholder}
        name={name}
        id={name}
        isSearchable={isSearchable}
        isClearable={isClearable}
        required={required}
        styles={customStyles}
      />
    </>
  )
}

export default CustomCountrySelect