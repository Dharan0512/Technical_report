import { IconCircleDashedCheck, IconCircleDashedX } from '@tabler/icons-react';
import React, { useEffect, useState } from 'react'
import { Form } from 'react-bootstrap';
import styled from 'styled-components';
const CustomTextArea = ({name,handleChange,readOnly,data,defaultValue,actAs,validated}) => {
  //  const [inputValue, setInputValue] = useState('');
  // const [values, setValues] = useState([]);

  // // Handle when user presses Enter or comma
  // const handleKeyPress = (e) => {
  //   if (e.key === 'Enter' || e.key === ',') {
  //     e.preventDefault();
  //     if (inputValue.trim() !== '') {
  //       setValues([...values, inputValue.trim()]);
  //       setInputValue('');
  //     }
  //   }
  // };

  // // Handle removing a value (chip)
  // const handleRemove = (index) => {
  //   const newValues = values.filter((_, i) => i !== index);
  //   setValues(newValues);
  // };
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
          {/* <div className="input-container mb-2">
        <ul className="value-list">
          {values.map((val, index) => (
            <li key={index} className="value-item">
              <span>{val}</span>
              <button
                type="button"
                className="remove-btn"
                onClick={() => handleRemove(index)}
              >
                ×
              </button>
            </li>
          ))}
          <li className="input-item">
            <Form.Control
              as={actAs} // Can be "textarea" or "input"
              className="form-inputbox"
              name={name}
              value={data}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              defaultValue={defaultValue}
              readOnly={readOnly}
              placeholder="Enter multiple values"
            />
          </li>
        </ul>

        <div className="icons">
          {validated && <IconCircleDashedCheck size={20} stroke={2} color="green" />}
          {validated !== null && !validated && values.length > 0 && (
            <IconCircleDashedX size={20} stroke={2} color="red" />
          )}
        </div>
      </div> */}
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
// .input-container {
//     position: relative;
//     display: flex;
//     align-items: center;
//     flex-wrap: wrap;
//   }

//   .value-list {
//     list-style: none;
//     padding: 0;
//     margin: 0;
//     display: flex;
//     align-items: center;
//     flex-wrap: wrap;
//   }

//   .value-item {
//     display: flex;
//     align-items: center;
//     padding: 5px;
//     margin: 3px;
//     background-color: #e4e4e4;
//     border: 1px solid #aaaaaa;
//     border-radius: 3px;
//   }

//   .remove-btn {
//     background: none;
//     border: none;
//     color: #333;
//     margin-left: 5px;
//     cursor: pointer;
//   }

//   .input-item {
//     display: inline-block;
//     min-width: 150px;
//   }

//   .form-inputbox {
//     width: 100%;
//     border: none;
//     border-bottom: 1px solid grey;
//     border-radius: 0;
//     padding-right: 30px; /* Space for the icons */
//     transition: border-color 0.25s ease;
//   }

//   .form-inputbox:focus {
//     outline: none;
//     box-shadow: none;
//     border-bottom: 1px solid #007bff;
//   }

//   .icons {
//     position: absolute;
//     right: 10px;
//     top: 50%;
//     transform: translateY(-50%);
//     display: flex;
//     align-items: center;
//     justify-content: center;
//   }
   
`

export default CustomTextArea