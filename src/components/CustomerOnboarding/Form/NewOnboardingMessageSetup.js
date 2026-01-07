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
      <Form.Control.Feedback
        type="invalid"
        className={`d-block ${isReactSelect ? "pt-2" : ""}`}
      >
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

const NewOnboardingMessageSetup = ({
  show,
  handleClose,
  onSubmit,
  productData = {},
  metaData = {},
  isEditForm = false,
  title = "New Message Setup",
}) => {
      const defaultColumnOption = [
    { value: "Y", label: "Yes" },
    { value: "N", label: "No" },
  ];
  const {
    PACKAGEOption,
    LEADOption,
    REFERENTIALOption,
    createOnboardingProductsSetupAndMessageSetupRequest,
    isNewOnboardingRequestLoading,
    isUpdateOnboardingRequestLoading,
    PRODUCTIDFORMOption,
    PRODUCTFORMOption,

    updateOnboardingProductsSetupAndMessageSetupRequest,

    CHANNELTYPEOption,
    PRODUCTOption,
    APPLICATIONOption,
    MESSAGEOption,
    GROUPCODEOption,
    INVSENDINGMODEOption,
  } = useBoardingContext();
      const [formData, setFormData] = useState({
    channelType: isEditForm ? productData?.channelType : "API",
    product: isEditForm ? 
    productData?.productName
    : null,
    application: isEditForm ? productData?.application : null,
    message: isEditForm ? productData?.message : null,
    groupCode: isEditForm ? productData?.groupCode : null,
    groupDescription: isEditForm ? productData?.groupDescription : null,
    direction: isEditForm ? productData?.direction : null,
    carriers: isEditForm ? productData?.shipcompCode : null,
    invSendingMode: isEditForm ? productData?.invSendingMode || null : null,
    userId: getUserId(),
  });

  const [errors, setErrors] = useState({});
  const [isChanged, setIsChanged] = useState(false);

  const getChannelTypeDropDownOptions = [{value:"API",label:"API"}]
  const getDirectionDropDownOptions = [{value:"O",label:"Outbound"},{value:"I",label:"Inbound"}];
  const getCarrierDropdownOptions = [{value:"0001",label:"CMA CGM"},{value:"0002",label:"ANL"},{value:"0011",label:"CHENG LE"},{value:"0015",label:"APL"}]
  const validateStep = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.channelType) {
      newErrors.channelType = "Channel Type is required";
      isValid = false;
    }

    if (!formData.product) {
      newErrors.product = "Product Name is required";
      isValid = false;
    }

    if (!formData.application) {
      newErrors.application = "Applicaton is required";
      isValid = false;
    }

    if (!formData.message) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    if (!formData.groupCode ) {
      newErrors.groupCode = "Group Code is required";
      isValid = false;
    }

    if (!formData.groupDescription) {
      newErrors.groupDescription = "Group Description is required";
      isValid = false;
    }

    if (!formData.direction) {
      newErrors.direction = "Direction is required";
      isValid = false;
    }

    if (!formData.carriers) {
      newErrors.carriers = "Carrier is required";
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
    if (!validateStep()) {
      return;
    } else {
      if (isEditForm) {
        if(!parseInt(formData?.product)){
        updateOnboardingProductsSetupAndMessageSetupRequest(productData?.id, {...formData,product:getSingleSelectValue(
                PRODUCTOption,
                formData?.product,
                false
              )?.value}, handleClose,onboardingLaraMessageSetupAPI?.updateOnboardingLaraMessageSetupAPI,metaData);
        }else{
             updateOnboardingProductsSetupAndMessageSetupRequest(productData?.id, formData, handleClose,onboardingLaraMessageSetupAPI?.updateOnboardingLaraMessageSetupAPI,metaData);
        }
      } else {
        createOnboardingProductsSetupAndMessageSetupRequest(formData, handleClose,onboardingLaraMessageSetupAPI.createOnboardingLaraMessageSetupsAPI);
      }
    }
  };
  // useEffect(() => {
  //   if (isEditForm) {
  //     //   setFormData(()=>({

  //     //     apiId: isEditForm ? productData?.apiId :"",
  //     //     name: isEditForm ? productData?.name :"",
  //     //   productId: isEditForm ? productData?.productId :"",
  //     // setupRequired: isEditForm ? productData?.setupRequired :null,
  //     // scopeRequired: isEditForm ? productData?.scopeRequired : null,
  //     // projectRequired: isEditForm ? productData?.projectRequired : null,
  //     // uatRequired: isEditForm ? productData?.uatRequired : null,
  //     // lead: isEditForm ? productData?.projectLead :"",
  //     // version: isEditForm ? productData?.version :"",
  //     // package: isEditForm ? productData?.package :"",
  //     // referentialApiDetails:"",
  //     // userId: getUserId(),
  //     //   }))
  //      const handleSubmitDisabled = !isEqual(formData,{
  //   channelType: productData?.channelType,
  //   product: productData?.productName,
  //   application: productData?.application,
  //   message:  productData?.message,
  //   groupCode: productData?.groupCode,
  //   groupDescription: productData?.groupDescription,
  //   direction: productData?.direction,
  //   carriers: productData?.shipcompCode,
  //   invSendingMode: productData?.invSendingMode,
  //   userId: getUserId(),
  // })
  //     console.log("editForm:",handleSubmitDisabled,formData);
  //     // console.log("options:",PRODUCTIDFORMOption, LEADOption, PACKAGEOption, REFERENTIALOption);
   
  //     const getLeadOption = getSingleSelectValue(LEADOption, productData?.lead);
  //     console.log(
  //       "getProductIdOption:",
  //       getSelectedOptionsByValue(LEADOption, productData?.projectLead),
  //       getSingleSelectValue(
  //               PRODUCTOption,
  //               formData?.product,
  //               true
  //             )
  //     );
  //   }
  // }, [productData,formData]);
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
              label="Channel Type"

              options={getChannelTypeDropDownOptions}
              value={getOptionFromValue(
                getChannelTypeDropDownOptions,
                formData?.channelType
              )}
              onChange={handleInputChange}
              error={errors.channelType}
              required
              name="channelType"
              // searchInput={true}
              isReactSelect={true}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Product"
              options={PRODUCTOption}
              value={getSingleSelectValue(
                PRODUCTOption,
                formData?.product,
                false
              )}
              // value={{value: '10', label: 'Tracking Events (Transport + Equipment)'}}
              isMulti={false}
              onChange={handleInputChange}
              error={errors.product}
              required
              name="product"
              // searchInput={true}
              isReactSelect={true}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Application"
              value={formData.application}
              onChange={handleInputChange}
              error={errors.application}
              required
              name="application"
              type={"text"}
            />
            {/* )} */}
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="Message"
              value={formData.message}
              onChange={handleInputChange}
              error={errors.message}
              required
              name="message"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Group Code"
              value={formData.groupCode}
              onChange={handleInputChange}
              error={errors.groupCode}
              required
              name="groupCode"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Group Description"
              value={formData.groupDescription}
              onChange={handleInputChange}
              error={errors.groupDescription}
              required
              name="groupDescription"
              type={"text"}
            />
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="Direction"
              options={getDirectionDropDownOptions}
              value={getOptionFromValue(
                getDirectionDropDownOptions,
                formData?.direction
              )}
              onChange={handleInputChange}
              error={errors.direction}
              name="direction"
              isReactSelect={true}
              required
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Carriers"
              options={getCarrierDropdownOptions}
              value={getOptionFromValue(
                getCarrierDropdownOptions,
                formData?.carriers
              )}
              onChange={handleInputChange}
              error={errors.carriers}
              name="carriers"
              isReactSelect={true}
              required
              isMulti={true}
              isMenuPlacement="top"
            />
          </Col>
          <Col md={4}>
            <FormField
              label="eInv Sending Mode"
              isReactSelect
              options={INVSENDINGMODEOption}
              value={getOptionFromValue(INVSENDINGMODEOption, formData?.invSendingMode)}
              // value={getOptionFromValue(partnerListOption, formData?.partnerId)}
              onChange={handleInputChange}
              // onInputChange={handleSearchInputChange}
              error={errors.package}
              isMenuPlacement="top"
              name="invSendingMode"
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
          {(isNewOnboardingRequestLoading ||
            isUpdateOnboardingRequestLoading) && (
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

export default NewOnboardingMessageSetup