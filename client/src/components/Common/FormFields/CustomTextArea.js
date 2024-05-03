import React from 'react'
import { Form } from 'react-bootstrap';
const CustomTextArea = ({name,handleChange}) => {
  return (
    <>
    <div className='mb-2'>
     <Form.Control
      as="input"
      className="form-inputbox"
      name={name}
      // value={formData[field.name]}
      value={name}
      onChange={(e) => handleChange(e)}
      required
    />
    </div>
    </>
  );  
}

export default CustomTextArea