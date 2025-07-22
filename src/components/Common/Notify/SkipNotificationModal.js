import React from "react";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import CustomModal from "../Modal/CustomModal";
import CustomModalBody from "../Modal/CustomModalBody";
import CustomModalTitle from "../Modal/CustomModalTitle";

const SkipNotificationModal = ({
  show,
  onHide,
  productName,
  onConfirm,
  isLoading,
  title = "Confirm Notification Skip",
  confirmButtonText = "Confirm",
  confirmButtonVariant = "danger",
}) => {
  return (
    <CustomModal
      show={show}
      onHide={onHide}
      aria-labelledby="contained-modal-title-vcenter"
      size="sm"
      centered
      backdrop="static"
    >
      <CustomModalTitle title={title} redirectFun={onHide} />
      <CustomModalBody>
        <div className="d-flex justify-content-center align-items-center mt-2">
          <span>
            {`Do you confirm to skip notification for the`}
            <br />
            <span
              style={{
                display: "block",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              {`${productName} product?`}
            </span>
          </span>
        </div>
        <div
          className="d-flex justify-content-center mt-5"
          style={{ width: "100%" }}
        >
          <Button
            variant={confirmButtonVariant}
            onClick={onConfirm}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            disabled={isLoading}
          >
            {confirmButtonText}
            {isLoading && <Spinner size="sm" animation="border" />}
          </Button>
        </div>
      </CustomModalBody>
    </CustomModal>
  );
};

export default SkipNotificationModal;
