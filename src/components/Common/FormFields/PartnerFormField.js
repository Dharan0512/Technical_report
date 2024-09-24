import React from 'react'
import Select from 'react-select'
import { DropdownIndicatorCustoms } from '../../../utils/reactSelectCustoms'
import { Button } from 'react-bootstrap'
const PartnerFormField = ({handleObjChange,handleApiType,suggestions,value,
    placeholder,name,isSearchable,isClearable,required=false,customStyles,redirectUrl}) => {
  return (
    <>
        <Select
            onChange={(newValue,type)=>handleObjChange("name",newValue,type)} 
            onInputChange={(newValue,meta)=>handleApiType(newValue,meta,"Partner")}
            options={suggestions}
            value={value}
            placeholder={placeholder}
            name={name}
            isSearchable={isSearchable}
            isClearable={isClearable}
            required={required}
            styles={customStyles}
            components={{DropdownIndicator: DropdownIndicatorCustoms}}
            noOptionsMessage={(props) => {
                const noOptions = suggestions.length === 0;
                return (
                    noOptions && (
                        <span className="d-flex justify-content-between">
                            <i>No options found</i>{" "}
                            <Button variant="primary" size="sm"
                            href={redirectUrl} target='_blank' 
                            >
                                Create Partner 
                            </Button>
                        </span>
                    )
                );
            }}
        />
    </>
  )
}

export default PartnerFormField