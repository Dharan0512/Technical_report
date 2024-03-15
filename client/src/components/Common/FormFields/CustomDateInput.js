import React from 'react';
import { Form } from 'react-bootstrap';
import { getCurrentDate } from '../../../utils/formatedDates';


export const CustomDateInput = ({ field, formData, handleObjChange }) => {
console.log(" handleObjChange date",field,formData)
  return (
    <Form.Control
      as="input"
      className="form-inputbox"
      // id={field.id}
      type="date"
      name={field.name}
      value={formData[field.name]}
      defaultValue={formData[field.name] ? formData[field.name] : field.defaultValue}
      onChange={(e) => handleObjChange(field.name, e.target.value)}
      disabled={!field.editable}
      required
      max={getCurrentDate()}
    />
  );
}

