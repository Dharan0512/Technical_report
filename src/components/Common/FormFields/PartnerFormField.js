import React, {useState} from 'react'
import Select from 'react-select'
import { DropdownIndicatorCustoms } from '../../../utils/reactSelectCustoms'
import { Button } from 'react-bootstrap'
const PartnerFormField = ({handleObjChange,handleApiType=null,suggestions,value,defaultValue=null,
    placeholder,name,id,isSearchable,isClearable,required=false,customStyles,redirectUrl,isDisabled=false,isLoading=false}) => {
  return (
    <>
        <Select
            onChange={(newValue,type)=>handleObjChange(id,newValue,type)} 
            onInputChange={(newValue,meta)=>{
                if(handleApiType){
                    handleApiType(newValue,meta,"Partner")
                }
            }
            }
            options={suggestions}
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            name={name}
            id={id}
            isSearchable={isSearchable}
            isClearable={isClearable}
            required={required}
            styles={customStyles}
            isDisabled={isDisabled}
            components={{DropdownIndicator: DropdownIndicatorCustoms}}
            isLoading={isLoading}
            // noOptionsMessage={(props) => {
            //     const noOptions = suggestions.length === 0;
            //     return (
            //         noOptions && (
            //             <span className="d-flex justify-content-between">
            //                 <i>No options found</i>{" "}
            //                 <Button variant="primary" size="sm"
            //                 href={redirectUrl} target='_blank' 
            //                 >
            //                     Create Partner 
            //                 </Button>
            //             </span>
            //         )
            //     );
            // }}
              noOptionsMessage={() => {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 10px",
        }}
      >
        <span>No options found</span>
        {redirectUrl && (
          <Button variant="primary" size="sm" href={redirectUrl} target="_blank">
            Create Partner
          </Button>
        )}
      </div>
    );
//   }
//   return "No options";
      }}
        />
    </>
  )
}

export default PartnerFormField