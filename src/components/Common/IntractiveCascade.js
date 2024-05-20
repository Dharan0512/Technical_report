import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Col,Row } from "react-bootstrap";
import Select from "react-select";


const IntractiveCascade = ({ options, defaultValue, visiblity }) => {
  const [parentValue, setParentValue] = useState(null);
  const [childValue, setChildValue] = useState(null);
  const [childOptions, setChildOptions] = useState([]);

  useEffect(() => {
    if (parentValue) {
      const parentOption = options.find(
        (option) => option.value === parentValue.value
      );
      setChildOptions(parentOption.children);
      setChildValue(null);
    }
  }, [parentValue]);

  return (
    <>
    <Row>
      <Col>
      {
        visiblity && (
          <Select
          options={options}
          value={parentValue}
          onChange={setParentValue}
          className="cascade-margin"
          />
          )
      }
      </Col>
      <Col>
      {parentValue && (
        <Select
        options={childOptions}
        value={childValue}
        onChange={setChildValue}
        />
        )}
        </Col>
        </Row>
    </>
  );
};

export default IntractiveCascade;
