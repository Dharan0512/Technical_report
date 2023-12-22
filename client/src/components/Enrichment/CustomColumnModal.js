import React, { useContext, useEffect, useRef, useState } from "react";
import { Modal, Row, Col, Button, Container } from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import DandD from "./DandD";

const CustomColumnModal = ({ onClose }) => {
  const { handleColumnChange, viewEnrichmentColumn,handleColumnDragChange,DragDropEnrichmentColumn} = useEnrichmentContext();
  // drag
  let dupEnrichmentColumn = viewEnrichmentColumn;
  let DandDColumn = DragDropEnrichmentColumn;
//   const filteredViewColumn = Object.keys(DragDropEnrichmentColumn).filter(key => DragDropEnrichmentColumn[key]);
  const [widgets, setWidgets] = useState(DragDropEnrichmentColumn);

//   arr 2 obj
  const keysToViewEnrichmentColumn = (keysArray) => {
    const viewEnrichmentColumn = {};
    keysArray.forEach((key) => {
        viewEnrichmentColumn[key] = true;
    });
    return viewEnrichmentColumn;
};


const handleChange = (e) => {
    const name = e.target.name;
    const id = e.target.id
    const value = e.target.checked;
    console.log("handle change", e.target.name, e.target.checked);
    dupEnrichmentColumn[name] = value;

    // DandDColumn[name] = value
    // handleColumnDragChange({name: DandDColumn})
};

const handleEditorSubmit = (e) => {
    e.preventDefault();
    console.log("dupEnrichmentColumn", dupEnrichmentColumn,widgets);
    
    // const EnrichmentColumnCustomized = keysToViewEnrichmentColumn(widgets);
    // handleColumnChange({ name: EnrichmentColumnCustomized});
    handleColumnChange({ name: dupEnrichmentColumn});
    onClose();
  };

  // drag
  const handleSort = (draggedIndex, newIndex) => {
    const newOrder = [...widgets];
    newOrder.splice(newIndex, 0, newOrder.splice(draggedIndex, 1)[0]);
    setWidgets(newOrder);
  };

  return (
    <>
      <Modal show onHide={onClose} style={{ marginTop: "120px",height: "589px",width: "847" }}>
        <Modal.Header
          style={{ background: "#04246A", borderRadius: "0px", color: "white" }}
        >
          Custom View
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="enrichment"
                  id="id"
                  name="id"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.id}
                />
                &nbsp;
                <label htmlFor="id">Enrichment ID</label>
              </div>
            </Col>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="enrichment"
                  id="projectLeads"
                  name="projectLeads"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.projectLeads}
                />
                &nbsp;
                <label htmlFor="projectLeads">Lead</label>
              </div>
            </Col>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="partnerName"
                  id="customerName"
                  name="customerName"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.customerName}
                />
                &nbsp;
                <label htmlFor="customerName" className={"custom-view"}>
                  Partner Name
                </label>
              </div>
            </Col>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="platformName"
                  id="platformName"
                  name="platformName"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.platformName}
                />
                &nbsp;
                <label htmlFor="platformName">Platform Name</label>
              </div>
            </Col>
          </Row>
          <Row className="mt-5">
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="Loa-scope"
                  id="loaScope"
                  name="loaScope"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.loaScope}
                />
                &nbsp;
                <label htmlFor="loaScope">LOA Scope</label>
              </div>
            </Col>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="Loa-scope"
                  id="status"
                  name="status"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.status}
                />
                &nbsp;
                <label htmlFor="status">Status</label>
              </div>
            </Col>
            <Col>
              <div className="d-flex">
                <input
                  type="checkbox"
                  // aria-label="reqDate"
                  id="loaCreationDate"
                  name="loaCreationDate"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.loaCreationDate}
                />
                &nbsp;
                <label htmlFor="loaCreationDate">Requested Date</label>
              </div>
            </Col>
            <Col>
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  aria-label="updatedAt"
                  id="updatedAt"
                  name="updatedAt"
                  className="form-check-input"
                  onChange={(e) => handleChange(e)}
                  defaultChecked={viewEnrichmentColumn.updatedAt}
                />
                &nbsp;
                <label htmlFor="updatedAt">Updated At</label>
              </div>
            </Col>
          </Row>
          {/* <Row className="d-flex algin-item-center"> */}
            {/* <div className='page' onDrop={handleOnDrop} onDropOver={handleDropOver}> */}
            {/* <div className='widgets'> */}
{/* 
            {widgets.map((key, index) => {
              const widget = key;
              console.log("widget", widget);
              return (
                <div
                  className="dropped-widget justify-content-center"
                  key={index}
                  draggable
                  // onDragStart={()=>{widgetObj.current = index}}
                  // onDragEnter={()=>{draggedOverObj.current = index}}
                  // onDragEnd={handleSort1}
                  // onDragHover={(e)=>e.preventDefault()}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", index.toString());
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    const draggedIndex = parseInt(
                      e.dataTransfer.getData("text/plain"),
                      10
                    );
                    handleSort(draggedIndex, index);
                  }}
                >
                  <span>{widget.toLocaleUpperCase()}</span>
                </div>
              );
            })}
          </Row> */}
          <DandD/>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditorSubmit}>
            Modify
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CustomColumnModal;
