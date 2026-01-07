import React from "react";
import { Row, Col, Button } from "react-bootstrap";

const CustomTabs = ({ tab1, tab2, activeTab, handleTabSelect, isDisabled }) => {
  return (
    <div className="tab-container ml-2 mr-2">
      <Row className="d-flex tabs-header justify-content-center">
        <Col
          className="tab-item1 pr-0"
          id="1"
          name="1"
          onClick={handleTabSelect}
          style={{ paddingRight: "0px" }}
        >
          <Button
            variant={activeTab === "1" ? "" : "outline"}
            id="1"
            size="lg"
            className={`${
              activeTab === "1" ? "tabs-header" : "btn-block btn-lg"
            } rounded-start`}
            style={{
              marginLeft: "0",
              backgroundColor: activeTab === "1" ? "#fff" : "#ACB6CE", // Assuming white for outline
              borderColor: activeTab === "1" ? "#fff" : "#ACB6CE", // Assuming gray for outline
              color: activeTab === "1" ? "#000" : "#fff", // Text color
            }}
            disabled={isDisabled}
          >
            {activeTab === "1" ? (
              <span className="d-flex align-items-center gap-1">
                <span className="status-dot status-green status-dot-animated"></span>
                {tab1}
              </span>
            ) : (
              tab1
            )}
          </Button>
        </Col>

        <Col
          className="tab-item2"
          id="2"
          name="2"
          onClick={handleTabSelect}
          style={{ paddingLeft: "0px" }}
        >
          <Button
            variant={activeTab === "2" ? "" : "outline"}
            id="2"
            size="lg"
            className={`${
              activeTab === "2" ? "tabs-header" : "btn-block"
            } rounded-end`}
            disabled={isDisabled}
            style={{
              marginLeft: "0",
              // backgroundColor: activeTab === "2" ? '#04246A' : '#fff', // Assuming white for outline
              backgroundColor: activeTab === "2" ? "#fff" : "#ACB6CE", // Assuming white for outline
              borderColor: activeTab === "2" ? "#04246A" : "#ccc", // Assuming gray for outline
              // color: activeTab === "2" ? '#fff' : '#000', // Text color
              color: activeTab === "2" ? "#000" : "#fff", // Text color
            }}
          >
            {activeTab === "2" ? (
              <span className="d-flex align-items-center gap-1">
                <span className="status-dot status-green status-dot-animated"></span>
                {tab2}
              </span>
            ) : (
              tab2
            )}
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default CustomTabs;
