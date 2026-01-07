import React from 'react'
import { Form } from 'react-bootstrap';

const CustomTextAreaField = ({id,name,placeholder=null,height="70px",value,defaultValue,disabled,required,handleObjChange=null}) => {
  return (
    <>
        <Form.Control
          as="textarea"
          className="form-inputbox"
          name={name}
          placeholder={placeholder}
          id={id}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          style={{ height: height }}
          required={required} 
        //   onInputCapture={(e) => handleObjChange(id,{value:e.target.value,label:id},{action:"select-option",name:id})}
          onInput={(e) => {
          e.target.style.height = "auto"; // Reset height to recalculate
          e.target.style.height = `${e.target.scrollHeight}px`; // Set height to scroll height
        handleObjChange(
          id,
          { value: e.target.value, label: id },
          { action: "select-option", name: id }
        );
  }}
        />
    </>
  )
}

export default CustomTextAreaField 