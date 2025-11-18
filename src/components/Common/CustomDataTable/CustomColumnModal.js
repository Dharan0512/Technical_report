import React, { useEffect, useState } from "react";
import { Modal, Row, Col, Button, Spinner } from "react-bootstrap";
import DandD from "./DragAndDrop";
import CustomModal from "../Modal/CustomModal";
import CustomModalTitle from "../Modal/CustomModalTitle";
import CustomModalBody from "../Modal/CustomModalBody";
import SkeletonLoading from "../SkeletonLoading";
import { CustomColumnSelectButton } from "./CustomColumnSelectButton";
import { toast } from "react-toastify";
import styled from "styled-components";
import { errorNotify } from "../../../helpers/notifyMessage";

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};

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
    if (Array.from(selectedColumns).length > 15) {
      notifyError("A maximum of fifteen columns can be viewed at a time.");
      return;
    }else if(Array.from(selectedColumns).length < 6){
      notifyError("A minimum of six columns can be viewed at a time.");
      return;
    } else {
      updateCustomColumnAPI(Array.from(selectedColumns));
    }
    // onClose();
  };

  useEffect(() => {
    customColumnAPI();
  }, []);

  useEffect(() => {
    const initialSelected = new Set();
    customColumnData.forEach((item) => {
      if (item.active === "Y" || item.required === "Y") {
        initialSelected.add(item.id);
      }
    });
    setSelectedColumns(initialSelected);
  }, [customColumnData]);

  const handleProductsChangeOld = (item, isSelected) => {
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
  const handleProductsChange = (item, isSelected) => {
  if (item.required === "Y") return;

  setSelectedColumns((prev) => {
    const updated = new Set(prev);

    if (isSelected) {
      if (updated.size >= 15) {
        errorNotify("A maximum of 15 columns can be viewed at a time.");
        return prev; // Don't update
      }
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
          <div className="d-flex justify-content-between">
            <p className="instruction-text mb-3">
              Please choose the columns to be displayed. A maximum of fifteen
              columns can be viewed at a time.
            </p>
            <p className="instruction-text mb-3">
              {Array.from(selectedColumns).length} / 15
            </p>
          </div>
          <div
            className="d-flex gap-4"
            style={{ display: "inline-flex" }}
          >
            <DotWrapper>
              <span className="status status-green">
                <span className="status-dot status-dot-animated"></span>
                Required
              </span>
            </DotWrapper>
            <span className="status status-green">
              <span className="status-dot"></span>
              Selected
            </span>
            <span className="status status-blue">
              <span className="status-dot status-dot-animated"></span>
              Unselected
            </span>
          </div>
          <div className="mt-3">
          {isLoading ? (
            <SkeletonLoading
              count={1}
              height={335}
              style={{ marginTop: "0.6rem", marginLeft: "0px" }}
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
          </div>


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

const DotWrapper = styled.div`
  --tblr-status-color: #b0d9b1; /* soft green */
  --tblr-status-color-rgb: 176, 217, 177;
  color: #6b8e6e; /* muted green for text */
  background: rgba(
    var(--tblr-status-color-rgb),
    0.2
  ); /* subtle green background */
  pointer-events: none; /* disables interaction */
  opacity: 0.6; /* gives a disabled feel */
`;
export default CustomColumnModal;
