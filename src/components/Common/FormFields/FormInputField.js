import React from 'react'
import { Form } from 'react-bootstrap'

const FormInputField = ({id,name,placeholder,value,defaultValue,style=null,disabled,required,handleObjChange=null}) => {
  return (
    <>
        <Form.Control
          as="input"
          className="form-inputbox"
          name={name}
          placeholder={placeholder}
          id={id}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          required={required} 
          onInputCapture={(e) => handleObjChange(id,{value:e.target.value,label:id},{action:"select-option",name:id})}
          style={style}
        />
    </>
  )
}

export default FormInputField