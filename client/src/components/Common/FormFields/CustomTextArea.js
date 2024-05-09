import React from 'react'
import { Form } from 'react-bootstrap';
import styled from 'styled-components';
const CustomTextArea = ({name,handleChange,textarea}) => {
  return (
    <>
    <Wrapper>
    <div className='mb-2'>
     <Form.Control
      as={textarea?"textarea":"input"}
      className="form-inputbox"
      name={name}
      // value={formData[field.name]}
      // value={name}
      onChange={(e) => handleChange(e)}
      required
    />
    </div>
    </Wrapper>
    </>
  );  
}

const Wrapper = styled.span` 
  .form-inputbox {
    height: 40px;
    border: none;
    border-bottom: 1px solid grey;
    border-radius: 0;
  }
  .form-inputbox:focus {
    outline: none;
    box-shadow:none;
  }
`

export default CustomTextArea