import React,{useState} from 'react'
import Select from "react-select"
import {Card, Row,Col, Form } from 'react-bootstrap'
import styled from 'styled-components';
const PartnerInputFilter = ({
    placeholder,
    handleFilterChange,
    selectedOption,
    name,
    minLength=10,
    isDisabled = false
}) => {

    const [isValid, setIsValid] = useState(true);

  return (
    <Card className="mt-2" style={{ zIndex: 1 }}>
      <Row>
        <Col>
          <InputWrapper>
          <Form.Control
            as="input"
            className="form-inputbox"
            placeholder={placeholder}
            name={name}
            minLength={minLength}
            style={{minHeight:"45px"}}
            isInvalid={!isValid}
            defaultValue={selectedOption ? selectedOption : ""}
            disabled={isDisabled}
            onChange={(e) => handleFilterChange(e.target.value,{name:name})}
            />
          </InputWrapper>
             <Form.Control.Feedback type="invalid">
                Please enter at least {minLength} characters.
              </Form.Control.Feedback>
        </Col>
      </Row>
    </Card>
  )
}

const InputWrapper = styled.div`
  .form-inputbox::placeholder {
    font-weight: 400;
    font-size: "15px";
    color: rgb(128, 128, 128);

}
  .form-inputbox:disabled {
    background-color: #f2f2f2;
    color: #a0a0a0;
  }
`

export default PartnerInputFilter