import React from 'react'
import { useState, useEffect, useMemo } from "react";
import { Button, Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomAsyncFormInputSelect from "../../Common/FormFields/CustomAsyncFormInputSelect";
import { getCurrentDate } from "../../../utils/formatedDates";
import {
  getMultiSelectValue,
  getOptionFromLabel,
  getOptionFromValue,
  getSelectedOptionsByLabels,
  getSelectedOptionsByMultiValue,
  getSelectedOptionsByValue,
  getSingleSelectValue,
} from "../../../helpers/selectHelpers/formSelectHelpers";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { getUserId } from "../../Common/utils/localStorage";
import { onboardingLaraMessageSetupAPI, onboardingProductSetupAPI } from '../../../api/onboarding/onboarding';
import { isEqual } from 'lodash';
import { useProjectContext } from '../../../context/projectContext/projectContext';
import { projectSetupAPI } from '../../../api/project/projects';

const FormField = ({
  label,
  type,
  placeholder,
  value,
  onChange,
  onInputChange,
  options,
  as,
  isReactSelect,
  error,
  required = false,
  disabled = false,
  name,
  isMulti,
  isMenuPlacement = "bottom",
  todayMaxDate = false,
  isPartnerNotExist = false,
}) => {
  const handleChange = (e) => {
    // const val = e.target?.value !== undefined ? e.target.value : e;
    // onChange(name, val);
    if (e && e.target !== undefined) {
      onChange(name, e.target.value);
    } else {
      onChange(name, e); // direct value (e.g., from react-select or manual call)
    }
  };

  const handleInputChange = (e) => {
    if (e && e.target !== undefined) {
      onInputChange(name, e.target.value);
    } else {
      onInputChange(name, e); // direct value (e.g., from react-select or manual call)
    }
  };

  const getCustomStyles = (className) => ({
    container: (provided) => ({
      ...provided,
      fontSize: "11px",
      minHeight: "32px",
      height: "32px",
      maxHeight: "32px",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "#04246a", // Match the Type field color
      fontWeight: "500",
      fontSize: "14px",
    }),
    menuList: (provided) => ({
      ...provided,
      maxHeight: "130px",
      overflowY: "auto",
    }),
    option: (provided, state) => ({
      ...provided,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      backgroundColor: state.isSelected ? "#e6f0fa" : provided.backgroundColor,
      color: state.isSelected ? "#04246a" : provided.color,
      fontWeight: state.isSelected ? "600" : "normal",
      padding: "8px 12px",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "#f0f8ff",
      },
    }),
    dropdownIndicator: () => ({
      display: "none",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    control: (provided, state) => ({
      ...provided,
      minHeight: "44px",
      height: "44px",
      maxHeight: "44px",
      borderColor: className?.includes("is-invalid")
        ? "#d63939"
        : state.isFocused
        ? "#90b5e2"
        : provided.borderColor,
      borderWeight: "1px",
      borderWidth: "1px",
      borderStyle: className?.includes("is-invalid") ? "none" : "solid",
      boxShadow: className?.includes("is-invalid")
        ? "0 0 0 1px #d63939"
        : state.isFocused
        ? "0 0 0 0.25rem rgba(32, 107, 196, 0.25)"
        : provided.boxShadow,
      display: "flex",
      alignItems: "center",
      paddingRight: "4px",
    }),
    valueContainer: (provided) => ({
      ...provided,
      minHeight: "44px", // Match control height
      maxHeight: "44px",
      padding: "0 10px",
      display: "flex",
      alignItems: "center",
    }),
    menu: (provided) => ({
      ...provided,
      marginTop: "20px",
      overflowY: "auto",
      // width: "auto",
      zIndex: 10,
      whiteSpace: "nowrap",
      textAlign: "left",
    }),
  });

  const renderError = () => {
    if (!error) return null;
    return (
      <Form.Control.Feedback type="invalid" className={`d-block ${isReactSelect ? "pt-3": ""}`}>
        {error}
      </Form.Control.Feedback>
    );
  };

  if (isReactSelect) {
    return (
      <Form.Group className="mb-3">
        <Form.Label>
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </Form.Label>
        <span className={`basic-single ${error ? "" : ""}`}>
          <CustomAsyncFormInputSelect
            filterList={options}
            handleOnChange={handleChange}
            meta={{
              key: name,
              filterKey: name,
              required: required,
              isMulti: isMulti,
              isMenuPlacement: isMenuPlacement,
              disabled: disabled,
              value: value,
            }}
            className={`basic-single ${error ? "" : ""}`}
            customStyles={getCustomStyles(`basic-single ${error ? "" : ""}`)}
            required={required}
            isPartnerNotExist={isPartnerNotExist}
          />
        </span>
        {renderError()}
      </Form.Group>
    );
  }

  if (type === "select") {
    return (
      <Form.Group className="mb-3">
        <Form.Label>
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </Form.Label>
        <Form.Select
          value={value || ""}
          onChange={handleChange}
          isInvalid={!!error}
          disabled={disabled}
          className="form-inputbox form-control"
        >
          <option value="">{`Select ${label}`}</option>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Form.Select>
        {renderError()}
      </Form.Group>
    );
  }

  if (type === "date") {
    return (
      <Form.Group className="mb-3">
        <Form.Label>
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </Form.Label>
        <Form.Control
          className="form-inputbox"
          type="date"
          as={"input"}
          name={name}
          isInvalid={!!error}
          value={value || ""}
          defaultValue={value || ""}
          onChange={handleChange}
          onClick={(e) => e.target.showPicker && e.target.showPicker()}
          disabled={disabled}
          required={required}
          max={todayMaxDate && getCurrentDate()}
          style={{ height: "49px" }}
        />
        {renderError()}
      </Form.Group>
    );
  }

  if (type === "number") {
    const handleNumberChange = (e) => {
      const inputValue = e.target.value;
      const numericValue = Number(inputValue);

      // Enforce minimum 1
      if (numericValue < 1) return;

      handleChange(e);
    };
    return (
      <Form.Group className="">
        <Form.Label>
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </Form.Label>
        <Form.Control
          className="form-inputbox no-clear"
          type={type}
          as={as}
          placeholder={null}
          value={value || ""}
          onChange={handleNumberChange}
          min={1}
          // isInvalid={!!error}
          disabled={disabled}
          // rows={as === "textarea" ? 3 : undefined}
          style={{ height: "43px" }}
        />
        {renderError()}
      </Form.Group>
    );
  }

  return (
    <Form.Group className="">
      <Form.Label>
        {label}
        {required && <span className="text-danger ms-1">*</span>}
      </Form.Label>
      <Form.Control
        className="form-inputbox no-clear"
        type={type}
        as={as}
        placeholder={null}
        value={value || ""}
        onChange={handleChange}
        // isInvalid={!!error}
        disabled={disabled}
        rows={as === "textarea" ? 3 : undefined}
        style={{ height: "43px" }}
      />
      {renderError()}
    </Form.Group>
  );
};

const NewProjectMilestoneSetupForm = ({
  show,
  handleClose,
  onSubmit,
  productData = {},
  metaData = {},
  isEditForm = false,
  title = "New Message Setup",
}) => {
     
  const {
    PRODUCTOption,

    createProjectSetupsRequest,
    updateProjectsSetupRequest,
    isProjectsSetupsCreateLoading,
    isProjectsSetupsEditLoading,
  } = useProjectContext();

  const defaultColumnOption = [
    { value: "Y", label: "Yes" },
    { value: "N", label: "No" },
  ];

    const [formData, setFormData] = useState({
    id: isEditForm ? productData?.id : "",
    projectTypeId: isEditForm ? 
    productData?.projectTypeId
    : "",
    channelId: isEditForm ? productData?.channelId: null,
    name: isEditForm ? productData?.name : null,
    shortName: isEditForm ? productData?.shortName : null,
    hoStatus: isEditForm ? productData?.hoStatus: null,
    canSkip: isEditForm ? productData?.canSkip : null,
    // carriers: isEditForm ? productData?.shipcompCode : null,
    // invSendingMode: isEditForm ? productData?.invSendingMode || null : null,
    userId: getUserId(),
  });

  const [errors, setErrors] = useState({});
  const [isChanged, setIsChanged] = useState(false);

 

  const validateStep = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.id) {
      newErrors.id = "ID is required";
      isValid = false;
    }

    if (!formData.hoStatus) {
      newErrors.hoStatus = "Ho Status is required";
      isValid = false;
    }

    if (!formData.canSkip) {
      newErrors.canSkip = "Can Skip is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };
  const handleInputChange = (field, value) => {
    // console.log("handleInputChange:", field, value);
    let formattedValue;

    if (Array.isArray(value)) {
      // Convert array of {label, value} objects to comma-separated string
      formattedValue = value.map((item) => item.value).join(",");
    } else {
      formattedValue = value?.value || value;
    }
    setFormData((prev) => ({ ...prev, [field]: formattedValue }));

    // Clear error for this field when it changes
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
    // console.log("formData", formData, field, value);
  };

  const normalizeValue = (val) => {
  // convert null, undefined to ""
  if (val === null || val === undefined) return "";
  // convert arrays to comma-separated strings (if carriers are arrays)
  if (Array.isArray(val)) return val.join(",");
  // convert numbers to strings for uniformity
  if (typeof val === "number") return String(val);
  return val;
};

const normalizedForm = Object.fromEntries(
  Object.entries(formData).map(([key, val]) => [key, normalizeValue(val)])
);

const normalizedInitial = {
  channelType: normalizeValue(productData?.channelType),
  product: normalizeValue(productData?.productName),
  application: normalizeValue(productData?.application),
  message: normalizeValue(productData?.message),
  groupCode: normalizeValue(productData?.groupCode),
  groupDescription: normalizeValue(productData?.groupDescription),
  direction: normalizeValue(productData?.direction),
  carriers: normalizeValue(productData?.shipcompCode),
  invSendingMode: normalizeValue(productData?.invSendingMode),
  userId: normalizeValue(getUserId()),
};

  const handleSubmit = () => {
      console.log("submit run begin");
    if (!validateStep()) {
      console.log("submit run fail");
      return;
    } else {
      console.log("submit run", isEditForm);
      if (isEditForm) {
             updateProjectsSetupRequest("milestones",productData?.id, formData,"isProjectsSetupsEditLoading",handleClose,projectSetupAPI?.projectMilestoneListById,metaData);
        }else{
        createProjectSetupsRequest("milestones",formData,"isProjectsSetupsCreateLoading", handleClose,projectSetupAPI.projectMilestoneList,metaData);
      }
    }
  };


  return (
    <CustomModal
      show={show}
      onHide={handleClose}
      style={{
        // height: "100%",
        width: "100dvw",
        marginLeft: "20px",
      }}
      centered
      fullscreen
      //   className="new-form"
      backdrop="static"
    >
      <CustomModalTitle title={title} redirectFun={handleClose} />
      <CustomModalBody>
        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="ID"
              value={formData.id}
              onChange={handleInputChange}
              error={errors.id}
              required
              name="id"
              type={"number"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Product Type Id"
              value={formData.projectTypeId}
              onChange={handleInputChange}
              error={errors.projectTypeId}
              name="projectTypeId"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Channel ID"
              value={formData.channelId}
              onChange={handleInputChange}
              error={errors.channelId}
              name="channelId"
              type={"text"}
            />
            {/* )} */}
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="Name"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              name="name"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Short Name"
              value={formData.shortName}
              onChange={handleInputChange}
              error={errors.shortName}
              name="shortName"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="HO Status"
              value={formData.hoStatus}
              onChange={handleInputChange}
              error={errors.hoStatus}
              required
              name="hoStatus"
              type={"text"}
            />
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="Can Skip"
              options={defaultColumnOption}
              value={getOptionFromValue(
                defaultColumnOption,
                formData?.canSkip 
              )}
              onChange={handleInputChange}
              error={errors.canSkip}
              name="canSkip"
              isReactSelect={true}
              required
              isMenuPlacement='top'
            />
          </Col>
        </Row>

      </CustomModalBody>
      <Modal.Footer>
        <Button
          variant="danger"
          size={"lg"}
          onClick={handleSubmit}
          // disabled={isNewOnboardingRequestLoading}
          disabled={isEditForm && isEqual(normalizedForm,normalizedInitial)}
        >
          {isEditForm ? "Update" : "Create"}
          {(isProjectsSetupsCreateLoading ||
            isProjectsSetupsEditLoading) && (
            <Spinner
              animation="border"
              size="sm"
              role="status"
              className="ms-2"
              as="span"
            />
          )}
        </Button>
      </Modal.Footer>
    </CustomModal>
  );
}

export default NewProjectMilestoneSetupForm;