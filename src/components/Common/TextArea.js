import React, {useState, useRef, useEffect} from "react";
import { Button, Form } from "react-bootstrap";
import {  IconAlertOctagonFilled } from '@tabler/icons-react';
const TextArea = ({ label, placeholder, disabled = null, desc = null, limit = 255, active = null,reason="",btnCmd=null,handleSubmit=null}) => {
    const [formData, setFormData] = useState({  textarea: '' });
    const [limitReached, setLimitReached] = useState(false);
    const [charCount, setCharCount] = useState(0);
    const [activeState, setActiveState] = useState(active)
    const textareaRef = useRef(activeState);
    
    const handleInputChange = (e) => { 
     const inputText = e.target.value;
     const charCount = inputText.length;
     if (inputText.length <= Number(limit)) {
         console.log(e.target.value)
      setFormData({ ...formData, [e.target.name]: e.target.value });
       setCharCount(charCount);
       setLimitReached(false)
    } else {
        console.log("limit is reached")
        setLimitReached(true)
    }
};

// can't able insert handleSubmit from  functional expression
const handleSubmits = (e) => {
    e.preventDefault();
    console.log("test handleSubmits",handleSubmit())
    handleSubmit("hi")
    // console.log(formData);
};

const isMaxLengthReached = charCount >= limit;

useEffect(() => {
   setActiveState(active);
   if(activeState){
    textareaRef.current.focus()
   }
}, [active]);
return (
    <>
      <Form>
        <div style={{ display: "flex", alignItems: "start", justifyContent: "space-between"}}>
        <Form.Label><h2>{label}</h2></Form.Label>
        <Form.Label>{`${charCount}/${limit}`}</Form.Label>
        </div>
        <Form.Group className="mb-3">
          <Form.Control
            as="textarea"
            placeholder={placeholder}
            className={!isMaxLengthReached ? "default" : "default is-invalid"}
            name="textarea"
            value={formData.description} onChange={handleInputChange}
            defaultValue={desc?desc:null}
            maxLength={isMaxLengthReached}
            ref={textareaRef}
            disabled={disabled}
            style={{height:"200px",width:"100%"}}
          />
          {!limitReached && (
            <div className="mt-1">
              <i>{reason}</i>
            </div>
          )}
          {limitReached && (
            <div>
                <p style={{ color: 'red'}} className="mt-1"><IconAlertOctagonFilled size={22}/>&nbsp;Character limit of {limit} reached</p>
            </div>
          )}
        </Form.Group>
        <div className="d-flex justify-content-end">
         <Button variant='danger' onClick={handleSubmits}>{btnCmd}</Button>
        </div>
      </Form>
    </>
  );
};

export default TextArea