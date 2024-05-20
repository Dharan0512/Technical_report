import React, { useEffect } from 'react'
import { Form } from 'react-bootstrap';
import styled from 'styled-components';
const CustomTextArea = ({name,handleChange,textarea,data,defaultValue}) => {
 
  return (
    <>
    <Wrapper>
    <div className='mb-2'>
     <Form.Control
      // as={textarea?"textarea":"input"}
      as={"input"}
      className="form-inputbox"
      name={name}
      value={data}
      onChange={(e) => handleChange(e)}
      onKeyDown={(e)=>handleChange(e)}
      defaultValue={defaultValue}
      // contentEditable={!textarea}
      readOnly={textarea}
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
  .form-inputbox:value{
    fontSize: 30px;
    color: red;
  }
  input[value]{
    fontSize: 30px;
  }
`

export default CustomTextArea