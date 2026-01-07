import React from 'react'
import { Form } from 'react-bootstrap'
const NewFormInput = ({name,value}) => {
  return (
    <>
    <Form.Control
    as="input"
    className="form-inputbox"
    placeholder="Enter your name"
    name={name}
    value={value}
    />
    </>
  )
}

export default NewFormInput