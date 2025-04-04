import React, { useEffect, useState } from "react";
import { Modal, Row, Col, Button, Spinner } from "react-bootstrap";
import DandD from "./DragAndDrop";
import CustomModal from "../Modal/CustomModal";
import CustomModalTitle from "../Modal/CustomModalTitle";
import CustomModalBody from "../Modal/CustomModalBody";
import SkeletonLoading from "../SkeletonLoading";
import { CustomColumnSelectButton } from "./CustomColumnSelectButton";

const CustomColumnModal = ({
  onClose,
  isLoading,
  customColumnData,
  defaultCustomColumnData,
  customColumnAPI,
  isUpdateConfirmLoading,
  updateCustomColumnAPI,
}) => {
  const [selectedColumns, setSelectedColumns] = useState(new Set());
  const viewEnrichmentColumn = [
    "id",
    "projectLeads",
    "customerName",
    "platformName",
    "loaScope",
    "status",
    "loaCreationDate",
    "updatedAt",
  ];
  // drag
  let dupEnrichmentColumn = viewEnrichmentColumn || [];
  //   const filteredViewColumn = Object.keys(DragDropEnrichmentColumn).filter(key => DragDropEnrichmentColumn[key]);

  const keysToViewColumn = (keysArray) => {
    const viewEnrichmentColumn = {};
    keysArray.forEach((key) => {
      viewEnrichmentColumn[key] = true;
    });
    return viewEnrichmentColumn;
  };

  const groupFieldsDynamically = (fieldList, fieldsPerRow = 4) => {
    const groupedFields = [];
    let group = [];
    fieldList.forEach((field, index) => {
      group.push(field);
      if (group.length === fieldsPerRow || index === fieldList.length - 1) {
        groupedFields.push(group);
        group = [];
      }
    });
    return groupedFields;
  };

  const groupedFields = groupFieldsDynamically(customColumnData, 4);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.checked;
    dupEnrichmentColumn[name] = value;
  };

  const handleEditorSubmit = (e) => {
    e.preventDefault();
    // updateCustomColumnAPI({data:Array.from(selectedColumns)})
       updateCustomColumnAPI(Array.from(selectedColumns));
    // onClose();
  };

  useEffect(() => {
    customColumnAPI();
 
  }, []);

  useEffect(() => {
    const initialSelected = new Set();
    customColumnData.forEach((item) => {
      if (item.active === "Y") {
        initialSelected.add(item.id);
      }
    });
    setSelectedColumns(initialSelected);
  }, [customColumnData]);

 
  const handleProductsChange = (item, isSelected) => {
  if (item.required === "Y") return;
    setSelectedColumns((prev) => {
      const updated = new Set(prev);
      if (isSelected) {
        updated.add(item.id);
      } else {
        updated.delete(item.id);
      }
      return updated;
    });
  };

  return (
    <>
      <CustomModal
        show
        onHide={onClose}
        // style={{ marginTop: "120px",height: "589px",width: "847" }}
        style={{ margin: "auto 0" }}
        centered
        className="modal-lg"
      >
        <CustomModalTitle title={"CUSTOM VIEW"} redirectFun={onClose} />
        <CustomModalBody>
          <p className="instruction-text mb-3">
            Please choose the columns to be displayed. A maximum of eight
            columns can be viewed at a time.
          </p>

          {isLoading ? (
            <SkeletonLoading
              count={1}
              height={273}
              style={{ marginTop: "0.6rem", marginLeft: "14px" }}
              baseColor={"#f0f0f0"}
              highlightColor={"#e0e0e0"}
            />
          ) : (
            groupedFields.map((group, groupIndex) => (
              <Row key={groupIndex} className="mb-3">
                {group.map((field) => {
                  const isSelected = selectedColumns.has(field.uiNames);
                  const isRequired = field.required === "Y";
                  return (
                    <Col key={field.id} md={3} sm={6} xs={12}>
                      <CustomColumnSelectButton
                        item={{
                          ...field,
                          name: field.uiNames, // for display
                        }}
                        isRequired={field.required === "Y"}
                        isSelected={selectedColumns.has(field.id)}
                        handleChange={handleProductsChange}
                        name="Products"
                      />
                    </Col>
                  );
                })}
              </Row>
            ))
          )}
          {/* ---- */}

          {/* <Row>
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
          <DandD /> */}
        </CustomModalBody>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleEditorSubmit}>
            Customize 
            {isUpdateConfirmLoading && (
            <div className="px-2">
              <Spinner animation="border" size="sm" />
            </div>
            )}
          </Button>
        </Modal.Footer>
      </CustomModal>
    </>
  );
};

export default CustomColumnModal;
