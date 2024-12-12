import React from 'react'
import { Form } from 'react-bootstrap';
import { getCurrentDate } from '../../../utils/formatedDates';

const CustomDateInputCustOnboard = ({id,name,value,defaultValue,handleObjChange,isDisable}) => {
  return (
    <Form.Control
      as="input"
      className="form-inputbox"
      id={id}
      type="date"
      name={name}
      value={value}
      defaultValue={defaultValue}
      // onChange={(e) => handleObjChange(name, e.target.value)}
      onChange={(e)=>handleObjChange(id,{value:e.target.value,label:id},{action:e.target.value !== "" ?"select-option" : "clear",name:name})}
      // onFocus={(e)=>e.target.showPicker && e.target.showPicker()}
      onClick={(e)=>e.target.showPicker && e.target.showPicker()}
      disabled={isDisable}
      required
      max={getCurrentDate()}
    />
  )
}

export default CustomDateInputCustOnboard