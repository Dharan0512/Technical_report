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
  getOptionFromValue,
  getSelectedOptionsByMultiValue,
  getSelectedOptionsByValue,
  getSingleSelectValue,
} from "../../../helpers/selectHelpers/formSelectHelpers";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { getUserId } from "../../Common/utils/localStorage";
import { onboardingProductSetupAPI } from "../../../api/onboarding/onboarding";
import { isEqual } from "lodash";

// Custom form field component with validation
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

const NewOnboardingProductSetup = ({
  show,
  handleClose,
  onSubmit,
  productData = {},
  metaData = {},
  isEditForm = false,
  title = "New Product Setup",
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
    updateOnboardingProductsSetupAndMessageSetupRequest,
  } = useBoardingContext();
  const [formData, setFormData] = useState({
    apiId: isEditForm ? productData?.apiId : null,
    name: isEditForm ? productData?.name : null,
    productId: isEditForm ? productData?.productId : null,
    setupRequired: isEditForm ? productData?.setupRequired : null,
    scopeRequired: isEditForm ? productData?.scopeRequired : null,
    projectRequired: isEditForm ? productData?.projectRequired : null,
    uatRequired: isEditForm ? productData?.uatRequired : null,
    lead: isEditForm
      ? getSelectedOptionsByValue(LEADOption, productData?.projectLead)
      : null,
    version: isEditForm ? productData?.version : null,
    package: isEditForm
      ? getSelectedOptionsByValue(PACKAGEOption, productData?.package)
      : null,
    referentials: isEditForm
      ? getSelectedOptionsByMultiValue(
          REFERENTIALOption,
          productData?.referentials
        )
      : null,
    userId: getUserId(),
  });

  const [errors, setErrors] = useState({});

  const validateStep = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.apiId?.trim()) {
      newErrors.apiId = "API Id is required";
      isValid = false;
    }

    if (!formData.name) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.productId) {
      newErrors.productId = "Product Id is required";
      isValid = false;
    }

    if (!formData.setupRequired) {
      newErrors.setupRequired = "Setup is required";
      isValid = false;
    }

    if (!formData.scopeRequired) {
      newErrors.scopeRequired = "Scope is required";
      isValid = false;
    }

    if (!formData.projectRequired) {
      newErrors.projectRequired = "Project is required";
      isValid = false;
    }

    if (!formData.uatRequired) {
      newErrors.uatRequired = "Uat is required";
      isValid = false;
    }

    if (!formData.version?.trim()) {
      newErrors.version = "Version is required";
      isValid = false;
    }

    if (!formData.package) {
      newErrors.package = "Package Type is required";
      isValid = false;
    }

    if (!formData.lead) {
      newErrors.lead = "Lead is required";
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

  const handleSubmit = () => {
    // console.log("Submitting formData:", formData, validateStep());
    if (!validateStep()) {
      return;
    } else {
      if (isEditForm) {
        updateOnboardingProductsSetupAndMessageSetupRequest(productData?.id, formData, handleClose,onboardingProductSetupAPI?.updateOnboardingProductSetupAPI,metaData);
      } else {
        createOnboardingProductsSetupAndMessageSetupRequest(formData, handleClose,onboardingProductSetupAPI?.createOnboardingProductAPI,metaData);
      }
    }
  };
  // helper to normalize values
const normalizeValue = (val) => {
  if (val === null || val === undefined) return "";
  if (Array.isArray(val)) return val.map(String).join(","); // join multi-select values
  if (typeof val === "object" && val?.value !== undefined) return String(val.value); // react-select single
  if (typeof val === "boolean") return val ? "true" : "false";
  return String(val);
};

// build normalized form (current user edits)
const normalizedForm = {
  apiId: normalizeValue(formData.apiId),
  name: normalizeValue(formData.name),
  productId: normalizeValue(formData.productId),
  setupRequired: normalizeValue(formData.setupRequired),
  scopeRequired: normalizeValue(formData.scopeRequired),
  projectRequired: normalizeValue(formData.projectRequired),
  uatRequired: normalizeValue(formData.uatRequired),
  lead: normalizeValue(formData.lead),
  version: normalizeValue(formData.version),
  package: normalizeValue(formData.package),
  referentials: normalizeValue(formData.referentials),
  userId: normalizeValue(formData.userId),
};

// build normalized initial (original data)
const normalizedInitial = {
  apiId: normalizeValue(productData?.apiId),
  name: normalizeValue(productData?.name),
  productId: normalizeValue(productData?.productId),
  setupRequired: normalizeValue(productData?.setupRequired),
  scopeRequired: normalizeValue(productData?.scopeRequired),
  projectRequired: normalizeValue(productData?.projectRequired),
  uatRequired: normalizeValue(productData?.uatRequired),
  lead: normalizeValue(getSelectedOptionsByValue(LEADOption, productData?.projectLead)),
  version: normalizeValue(productData?.version),
  package: normalizeValue(getSelectedOptionsByValue(PACKAGEOption, productData?.package)),
  referentials: normalizeValue(
    getSelectedOptionsByMultiValue(REFERENTIALOption, productData?.referentials)
  ),
  userId: normalizeValue(getUserId()),
};

  useEffect(() => {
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
  //     console.log("Set form data in edit form:", productData);
  //     // console.log("options:",PRODUCTIDFORMOption, LEADOption, PACKAGEOption, REFERENTIALOption);
  //     const getOption = getSingleSelectValue(
  //       PRODUCTIDFORMOption,
  //       productData?.productId
  //     );
  //     const getLeadOption = getSingleSelectValue(LEADOption, productData?.lead);
  //     console.log(
  //       "getProductIdOption:",
  //       getSelectedOptionsByValue(LEADOption, productData?.projectLead)
  //     );
  //   }
  }, [productData])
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
              label="Product API ID"
              value={formData.apiId}
              onChange={handleInputChange}
              error={errors.apiId}
              required
              name="apiId"
              type={"text"}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Product Name"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              required
              name="name"
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Product ID"
              isReactSelect
              options={PRODUCTIDFORMOption}
              value={getOptionFromValue(
                PRODUCTIDFORMOption,
                formData?.productId
              )}
              onChange={handleInputChange}
              error={errors.productId}
              required
              name="productId"
              searchInput={true}
            />
            {/* )} */}
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="Setup Required"
              type="select"
              options={defaultColumnOption}
              value={getOptionFromValue(
                defaultColumnOption,
                formData?.setupRequired
              )}
              onChange={handleInputChange}
              error={errors.setupRequired}
              name="setupRequired"
              isReactSelect={true}
              required
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Scope Required"
              type="select"
              options={defaultColumnOption}
              value={getOptionFromValue(
                defaultColumnOption,
                formData?.scopeRequired
              )}
              onChange={handleInputChange}
              error={errors.scopeRequired}
              name="scopeRequired"
              isReactSelect={true}
              required
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Project Required"
              type="select"
              options={defaultColumnOption}
              value={getOptionFromValue(
                defaultColumnOption,
                formData?.projectRequired
              )}
              onChange={handleInputChange}
              error={errors.projectRequired}
              name="projectRequired"
              isReactSelect={true}
              required
            />
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={4}>
            <FormField
              label="UAT Required"
              options={defaultColumnOption}
              value={getOptionFromValue(
                defaultColumnOption,
                formData?.uatRequired
              )}
              onChange={handleInputChange}
              error={errors.uatRequired}
              name="uatRequired"
              isReactSelect={true}
              required
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Version"
              value={formData.version}
              onChange={handleInputChange}
              error={errors.version}
              required
              name="version"
              type={"number"}
              min={1}
            />
          </Col>
          <Col md={4}>
            <FormField
              label="Package"
              isReactSelect
              options={PACKAGEOption}
              value={getSingleSelectValue(PACKAGEOption, formData?.package)}
              // value={getOptionFromValue(partnerListOption, formData?.partnerId)}
              onChange={handleInputChange}
              // onInputChange={handleSearchInputChange}
              error={errors.package}
              required
              isMenuPlacement="top"
              name="package"
              // isMulti={false}
              // isPartnerNotExist={true}
              // searchInput={true}
            />
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={6}>
            <FormField
              label="Referential API"
              isReactSelect
              options={REFERENTIALOption}
              value={getMultiSelectValue(
                REFERENTIALOption,
                formData?.referentials,
                true
              )}
              onChange={handleInputChange}
              error={errors.referentials}
              isMenuPlacement="top"
              name="referentials"
              isMulti={true}
              // isPartnerNotExist={true}
              // searchInput={true}
            />
          </Col>
          <Col md={6}>
            <FormField
              label="Lead"
              isReactSelect
              options={LEADOption}
              value={getSingleSelectValue(LEADOption, formData?.lead)}
              onChange={handleInputChange}
              // onInputChange={handleSearchInputChange}
              error={errors.lead}
              required
              name="lead"
              isMulti={false}
              // isPartnerNotExist={true}
              searchInput={true}
              isMenuPlacement="top"
            />
          </Col>
        </Row>
      </CustomModalBody>
      <Modal.Footer>
        <Button
          variant="danger"
          size={"lg"}
          onClick={handleSubmit}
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
};

export default NewOnboardingProductSetup;
