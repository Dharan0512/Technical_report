import { IconCircleDashedCheck, IconCircleDashedX } from '@tabler/icons-react';
import React, { useEffect } from 'react'
import { Form } from 'react-bootstrap';
import styled from 'styled-components';
const CustomTextArea = ({name,handleChange,readOnly,data,defaultValue,actAs,validated}) => {
 
  return (
    <>
    <Wrapper>
    <div className='mb-2'>
     <Form.Control
      // as={textarea?"textarea":"input"}
      as={actAs}
      className="form-inputbox"
      name={name}
      value={data}
      onChange={(e) => handleChange(e)}
      onKeyDown={(e)=>handleChange(e)}
      defaultValue={defaultValue}
      // contentEditable={!textarea}
      readOnly={readOnly}
    />
    <div className='icons'>
    <i>
      {validated &&
      <IconCircleDashedCheck size={20} stroke={2} color='green'/>
    }
      {validated !== null && !validated && data.length > 5 &&
      <IconCircleDashedX  size={20} stroke={2} color='red'/>
      }
      </i>
      </div>
    </div>
    </Wrapper>
    </>
  );  
}

const Wrapper = styled.span` 
  .form-inputbox {
    max-height: inherit;
    border: none;
    border-bottom: 1px solid grey;
    border-radius: 0;
    overflow-wrap: break-word;
    overflow: hidden;
    resize: none;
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
  
  .icons {
        position: absolute;
        right: 15%;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        width: 20px;
        height: 20px;
        margin-top: -30px;
        transition: all .25s ease;
}
`

export default CustomTextArea