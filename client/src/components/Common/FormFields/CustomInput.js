import React from 'react';
import { Form } from 'react-bootstrap';

const CustomInput = ({ field, formData, handleObjChange }) => {
     console.log("handleObjChange input",field,formData)
  return (
    <Form.Control
      as="input"
      className="form-inputbox"
      id={field.id}
      name={field.name}
    //   value={formData[field.name]}
      value={formData[field.name]}
      defaultValue={formData[field.name] ? formData[field.name] : field.defaultValue}
      onChange={(e) => handleObjChange(field.name, e.target.value)}
      disabled={!field.editable}
      required
    />
  );
}

export default CustomInput;
