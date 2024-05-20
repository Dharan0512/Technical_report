import React from "react";
import { Card, Form, Row, Col } from "react-bootstrap";
import IntractiveCascade from "./IntractiveCascade";

const options = [
  { value: 'fruits', label: 'Fruits', children: [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'orange', label: 'Orange' },
  ]},
  { value: 'vegetables', label: 'Vegetables', children: [
    { value: 'carrot', label: 'Carrot' },
    { value: 'celery', label: 'Celery' },
    { value: 'spinach', label: 'Spinach' },
  ]}
];


const cascadeSelect = () => {
  return (
    <>
      <div className="page-body">
        <div className="container">
          <Card>
            <Card.Title>
              Cascade Select Dropdown
            </Card.Title>
            <Card.Body>
              <Row>
                <Col>
                <Form.Label>
                  Default Cascade dropdown
                </Form.Label>
                  <CascadeSelect options={options}/>
                </Col>
                <Col>
                <Form.Label>
                 Intractive Cascade dropdown
                </Form.Label>
                  <IntractiveCascade options={options}/>
                </Col>
              </Row>
            </Card.Body>
          </Card>
      <hr class="border border-grey border-2 opacity-50" />

        </div>
      </div>
    </>
  );
};

export default cascadeSelect;
