import { IconCircleDashedCheck, IconCircleDashedX } from "@tabler/icons-react";
import React, { useEffect, useRef, useState } from "react";
import { Form } from "react-bootstrap";
import styled from "styled-components";
const CustomTextArea = ({
  name,
  handleChange,
  readOnly,
  data,
  defaultValue,
  actAs,
  validated,
}) => {
  const [actAsForm, setActAs] = useState(actAs);
  const inputRef = useRef(null);

  useEffect(() => {
    if (data?.length < 65) {
      setActAs("input");
    } else {
      setActAs("textarea");
    }
    if (actAsForm === "textarea" && inputRef.current) {
      inputRef.current.focus();
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    }
    if (actAsForm === "input" && inputRef.current) {
      inputRef.current.focus();
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    }
  }, [actAs, actAsForm,data]);
  useEffect(() => {}, [validated]);
  return (
    <>
      <Wrapper>
        <div className={`mb-2 ${actAsForm === "input" ? "mt-4" : ""}`}>
          <Form.Control
            // as={textarea?"textarea":"input"}
            as={actAsForm}
            ref={inputRef}
            className="form-inputbox"
            //  className={`form-inputbox ${actAs === "textarea" && data.length < 50 ? 'align-bottom' : ''}`}
            name={name}
            value={data}
            onChange={(e) => handleChange(e)}
            onKeyDown={(e) => handleChange(e)}
            defaultValue={defaultValue}
            // contentEditable={!textarea}
            readOnly={readOnly}
            style={{
              resize: "none", // disable manual resizing
              height: "auto", // fixed height (adjust as needed)
              maxWidth: "auto", // ensures text wraps
              whiteSpace: "pre-wrap", // wrap text properly
            }}
          />
          <div className="icons">
            <i>
              {validated && (
                <IconCircleDashedCheck size={20} stroke={2} color="green" />
              )}
              {validated !== null && !validated && data.length > 5 && (
                <IconCircleDashedX size={20} stroke={2} color="red" />
              )}
            </i>
          </div>
        </div>
      </Wrapper>
    </>
  );
};

const WrapperOld = styled.div`
  /* .form-inputbox {
    max-height: inherit;
    border: none;
    border-bottom: 1px solid grey;
    border-radius: 0;
    overflow-wrap: break-word;
    overflow: hidden;
    resize: none;
  } */
  .form-inputbox {
    border: none;
    border-radius: 0;
    border-bottom: 1px solid grey; /* your custom bottom border */
    padding-top: 12px; /* pushes text down */
    resize: vertical; /* optional: control resizing */
    outline: none; /* remove default outline on focus */
  }
  .form-inputbox:focus {
    outline: none;
    box-shadow: none;
  }
  input[value] {
    font-size: 30px;
  }

  .icons {
    /* position: absolute; */
    /* right: 15%; */
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    width: 20px;
    height: 20px;
    margin-top: -30px;
    transition: all 0.25s ease;
    margin-left: 20px;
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
`;
const WrapperOld2 = styled.div`
  .form-inputbox {
    border: none;
    border-radius: 0;
    border-bottom: 1px solid grey;
    padding-top: 12px; /* Push text down */
    padding-left: 4px; /* Optional horizontal spacing */
    resize: vertical;
    outline: none;
    line-height: 1.5; /* Optional: improve readability */
    overflow-y: auto; /* Prevent overflow clipping */
  }

  .form-inputbox:focus {
    outline: none;
    box-shadow: none;
  }

  /* Optional: Input-specific style (e.g., when not a textarea) */
  input.form-inputbox {
    /* font-size: 30px; */
    padding-top: 0; /* don't push input text down */
  }

  .icons {
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    width: 20px;
    height: 20px;
    margin-top: -30px;
    margin-left: 20px;
    transition: all 0.25s ease;
  }
`;

const Wrapper = styled.div`
  .form-inputbox {
    border: none;
    border-radius: 0;
    border-bottom: 1px solid black;
    padding-top: 12px;
    padding-left: 4px;
    line-height: 1.5;
    overflow-y: auto;
    resize: vertical;
    outline: none;
    width: 100%;
    max-height: 200px;
    white-space: normal; // allows wrapping
    word-wrap: break-word; // breaks long words
    overflow-wrap: break-word; // breaks long words
  }

  .form-inputbox:focus {
    outline: none;
    box-shadow: none;
  }

  textarea.form-inputbox.align-bottom {
    display: flex;
    align-items: flex-end; /* pushes content to bottom */
    height: auto; /* or whatever you use */
    padding-bottom: 8px; /* space between text and border */
    padding-top: 0;
  }

  input.form-inputbox {
    /* font-size: 30px; */
    padding-top: 0; /* don't push input text down */
  }
`;

export default CustomTextArea;
