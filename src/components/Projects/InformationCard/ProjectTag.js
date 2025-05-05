import React, { useEffect,useState } from "react";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import SkeletonLoading from "../../Common/SkeletonLoading";
import Select from "react-select"
import CustomAsyncFormInputSelect from "../../Common/FormFields/CustomAsyncFormInputSelect";
import { getSelectCustomStyles } from "../../../helpers/validators/FormValidators";
import { Button, Spinner } from "react-bootstrap";

const EditProjectTag = ({show,handleClose,loader=false,options=[],handleSelectChange,value,onSubmit,onSubmitLoader}) => {

  const renderContent = () => {
    return(
    <>
      <div className='mt-3'>
            <label>Select Tags:</label>
            <span style={{ color: "red" }} className="mt-1">&nbsp;*</span>
            <Select
              options={options}
              onChange={handleSelectChange}
              name={"tags"}
              styles={getSelectCustomStyles("")}
              value={value}
              required
              isSearchable
              isClearable
              id='reasonParty'
              isLoading={loader}
              isMulti={true}
            />
          </div>
    </>
    )
  };


  return (
    <>
    <CustomModal
      show={show}
      onHide={handleClose}
      className="modal-small"
      centered
      backdrop="static"
    >
      <CustomModalTitle title={"UPDATE PROJECT TAGS"} redirectFun={handleClose}/>
        <CustomModalBody>
          {renderContent()} 
        <div className="mt-6 d-flex justify-content-center">
  {onSubmitLoader ? (
    <>
      <Button variant="primary" onClick={onSubmit}>
        <span className="px-2">
          Update
        </span>
        <Spinner animation="border" size="sm" />
      </Button>
    </>
  ) : (
    <Button variant="primary" onClick={onSubmit}>
      Update
    </Button>
  )}
</div>

      </CustomModalBody>
    </CustomModal>
    </>
  );
};

export default EditProjectTag;
