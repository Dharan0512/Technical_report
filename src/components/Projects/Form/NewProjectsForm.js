import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Modal, Button, Form, Row, Col, Spinner } from "react-bootstrap";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomInputAsyncSelect from "../../Common/Filters/CustomInputAsyncSelect";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import { toast } from "react-toastify";
import _, { filter } from "lodash";
import { useNavigate } from "react-router-dom";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import useProjectFilter from "../../../CustomHooks/FilterHooks/useProjectFilter";
import CustomAsyncFormInputSelect from "../../Common/FormFields/CustomAsyncFormInputSelect";
import { getCurrentDate } from "../../../utils/formatedDates";
import { getLeadName, getUserId } from "../../Common/utils/localStorage";



// Sample data for select options
const AUTOCLOSE = 3000;
const notifySuccess = (str) => { 
 toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifyInfo = (str) => { 
 toast.info(str, { theme: "colored", autoClose: AUTOCLOSE });
};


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
  isPartnerNotExist=false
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

  const handleInputChange = (e)=>{
    if (e && e.target !== undefined) {
      onInputChange(name, e.target.value);
    } else {
      onInputChange(name, e); // direct value (e.g., from react-select or manual call)
    }
  }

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
          {required && <span className="text-danger">*</span>}
        </Form.Label>
        <span className={`basic-single ${error ? "is-invalid" : ""}`}>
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
            className={`basic-single ${error ? "is-invalid" : ""}`}
            customStyles={getCustomStyles(
              `basic-single ${error ? "is-invalid" : ""}`
            )}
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
          {required && <span className="text-danger">*</span>}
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
          {required && <span className="text-danger">*</span>}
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

  return (
    <Form.Group className="">
      <Form.Label>
        {label}
        {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Form.Control
        className="form-inputbox"
        type={type}
        as={as}
        placeholder={null}
        value={value || ""}
        onChange={handleChange}
        isInvalid={!!error}
        disabled={disabled}
        rows={as === "textarea" ? 3 : undefined}
        style={{ height: "43px" }}
      />
      {renderError()}
    </Form.Group>
  );
};

// const getOptionFromValue = (options = [], selectedValue) => {
//   return options.find((option) => option.value === selectedValue) || null;
// };
const getOptionFromValue = (options = [], selectedValue) => {
  if (!selectedValue) return [];

  // If it's a string of comma-separated values
  if (typeof selectedValue === "string" && selectedValue.includes(",")) {
    const valuesArray = selectedValue.split(",").map((v) => v.trim());
    return valuesArray
      .map((val) => options.find((option) => option.value === val))
      .filter(Boolean); // Remove nulls if any value doesn't match
  }

  // If it's a single value string
  const singleMatch = options.find((option) => option.value === selectedValue);
  return singleMatch ? [singleMatch] : [];
};

const StepOne = ({ formData, handleInputChange,handleSearchInputChange, errors }) => {
  const {
    projectChannelFilterOption,
    projectTypeFilterOption,
    channelTypeOptions,
    partnerListOption,
    platformListOption,
    projectProductsFilterList,
    partnerTypeListOption,
    integrationTypeOptions,
    projectsMessageTypeOptions,
    carrierTypeOptions,
    projectsRegionOptions,

    projectFilterPrioritesList,
    leadFilterOptions,
    workloadsListOptions,
  } = useProjectFilter();
  const [projectsProductsFilterList, setProjectsProductsFilterList] = useState(
    []
  );
  const [projectTypeFilterList, setProjectTypeFilterList] = useState([]);

  const projectProductsFilterByAPIFlag = projectProductsFilterList?.filter(
    (product) => product?.isApi === "Y"
  );

  const projectProductsFilterByEDIFlag = projectProductsFilterList?.filter(
    (product) => product?.isEdi === "Y"
  );

  useEffect(() => {
    if (formData?.channelId === "API") {
      setProjectsProductsFilterList(projectProductsFilterByAPIFlag);
    } else if (formData?.channelId === "EDI") {
      setProjectsProductsFilterList(projectProductsFilterByEDIFlag);
    } else {
      setProjectsProductsFilterList(projectProductsFilterList);
    }
    if (formData?.channelId === "API") {
      const [neglectNewDeployment, ...rest] = projectTypeFilterOption;
      setProjectTypeFilterList(rest);
      if (formData?.projectTypeId === "ND") {
        // handleInputChange("projectTypeId", rest[0]?.value);
        handleInputChange("projectTypeId", null);
        // notifyInfo("Type has been automatically selected for API Channel Enhancement.")
        // notifyInfo("‘NewDeployment’ type is not available for the API channel. ‘Enhancement’ type has been selected automatically")
      }
    } else {
      setProjectTypeFilterList(projectTypeFilterOption);
    }
  }, [formData?.channelId]);

  useEffect(()=>{
    if(formData?.projectId === null || formData?.projectId === ""){
      handleInputChange("projectLead", {
      label: getLeadName(),
      value: getUserId(),
    });
    }
  },[])


  return (
    <div>
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Channel "
            isReactSelect={true}
            options={projectChannelFilterOption}
            // value={{label:formData?.channelId,value:formData?.channelId}}
            value={getOptionFromValue(
              projectChannelFilterOption,
              formData?.channelId
            )}
            onChange={handleInputChange}
            error={errors.channelId}
            required
            name="channelId"
            disabled={formData?.product}
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Type"
            isReactSelect={true}
            options={projectTypeFilterList}
            // value={formData.projectTypeId}
            value={getOptionFromValue(
              projectTypeFilterList,
              formData?.projectTypeId
            )}
            onChange={handleInputChange}
            error={errors.projectTypeId}
            required
            name="projectTypeId"
          />
        </Col>
        <Col md={4}>
          {(formData.projectTypeId === "EN" ||
            formData.projectTypeId === "BG") && (
            <FormField
              label="Title"
              type="textarea"
              placeholder="Enter project title"
              value={formData.title}
              onChange={handleInputChange}
              error={errors.title}
              required={
                formData?.projectTypeId === "EN" ||
                formData?.projectTypeId === "BG"
              }
              name="title"
            />
          )}
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Channel Type"
            type="select"
            options={channelTypeOptions}
            value={getOptionFromValue(
              channelTypeOptions,
              formData?.channelTypeId
            )}
            onChange={handleInputChange}
            error={errors.channelTypeId}
            name="channelTypeId"
            isReactSelect={true}
            required
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Partner"
            isReactSelect
            options={partnerListOption}
            // value={formData.partnerId}
            value={getOptionFromValue(partnerListOption, formData?.partnerId)}
            onChange={handleInputChange}
            onInputChange={handleSearchInputChange}
            error={errors.partnerId}
            required
            name="partnerId"
            isMulti={false}
            isPartnerNotExist={true}
            searchInput={true}
          />
        </Col>
        <Col md={4}>
          {formData.channelTypeId && (
            <FormField
              label={
                formData.channelTypeId === "D" ? "Third Party" : "Platform"
              }
              isReactSelect
              options={platformListOption}
              // value={formData.platformId}
              value={getOptionFromValue(
                platformListOption,
                formData?.platformId
              )}
              onChange={handleInputChange}
              onInputChange={handleSearchInputChange}
              required={formData?.channelTypeId === "P"}
              error={formData?.channelTypeId === "P" && errors.platformId}
              isMulti={false}
              name="platformId"
              searchInput={true}
            />
          )}
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Product"
            isReactSelect={true}
            isMulti={false}
            options={projectsProductsFilterList || projectProductsFilterList}
            placeholder="Enter product"
            // value={formData.product}
            value={getOptionFromValue(
              projectProductsFilterList,
              formData?.product
            )}
            onChange={handleInputChange}
            error={errors.product}
            name="product"
            required
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Integration Type"
            isReactSelect={true}
            isMulti={false}
            options={integrationTypeOptions}
            // value={formData.integrationTypeId}
            value={getOptionFromValue(
              integrationTypeOptions,
              formData?.integrationTypeId
            )}
            onChange={handleInputChange}
            error={errors.integrationTypeId}
            name="integrationTypeId"
            required
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Message"
            isReactSelect={true}
            isMulti={false}
            options={projectsMessageTypeOptions}
            // value={formData.messageTypeId}
            value={getOptionFromValue(
              projectsMessageTypeOptions,
              formData?.messageTypeId
            )}
            onChange={handleInputChange}
            error={errors.messageTypeId}
            name="messageTypeId"
            required
          />
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Carrier"
            type="select"
            options={carrierTypeOptions}
            isMulti={true}
            placeholder="Enter carrier"
            // value={formData.shipcompCode}
            value={getOptionFromValue(
              carrierTypeOptions,
              formData?.shipcompCode
            )}
            onChange={handleInputChange}
            error={errors.shipcompCode}
            name="shipcompCode"
            required
            isReactSelect={true}
            isMenuPlacement="top"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Region"
            options={projectsRegionOptions}
            isMulti={true}
            placeholder=""
            // value={formData.region}
            value={getOptionFromValue(projectsRegionOptions, formData?.region)}
            onChange={handleInputChange}
            error={errors.region}
            name="region"
            required
            isReactSelect={true}
            isMenuPlacement="top"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Source ID"
            type="textarea"
            placeholder="Enter source ID"
            value={formData.sourceId}
            onChange={handleInputChange}
            error={errors.sourceId}
            required={formData?.projectTypeId === "ND"}
            name="sourceId"
          />
        </Col>
      </Row>
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Priority"
            isReactSelect={true}
            isMulti={false}
            options={projectFilterPrioritesList}
            // value={formData.priorityId}
            value={getOptionFromValue(
              projectFilterPrioritesList,
              formData?.priorityId
            )}
            onChange={handleInputChange}
            error={errors.priorityId}
            required
            name="priorityId"
            isMenuPlacement="top"
          />
        </Col>
        <Col md={4}>
          {/* Workload */}
          <FormField
            label="Workload"
            isReactSelect={true}
            options={workloadsListOptions}
            value={getOptionFromValue(
              workloadsListOptions,
              formData?.workloadId
            )}
            onChange={handleInputChange}
            error={errors.workloadId}
            required
            name="workloadId"
            isMenuPlacement="top"
          />
        </Col>
        <Col md={4}>
          {/* Lead */}
          <FormField
            label="Project Lead"
            isReactSelect={true}
            options={leadFilterOptions}
            // value={formData.projectTypeId}
            value={getOptionFromValue(leadFilterOptions, String(formData?.projectLead))}
            onChange={handleInputChange}
            error={errors.projectLead}
            required={true}
            name="projectLead"
            isMenuPlacement="top"
          />
        </Col>
      </Row>
      {/* TODO: add a WorkLoad, Lead, Priority in first page  */}
      {/* TODO: add a EDITrack ID in second page  */}
    </div>
  );
};

const StepTwo = ({ formData, handleInputChange, errors }) => {
  return (
    <div>
      <Row className="mt-2">
        <Col md={6}>
          <FormField
            label="Requested On"
            type="date"
            value={formData.requestedDate}
            onChange={handleInputChange}
            error={errors.requestedDate}
            required
            name="requestedDate"
            todayMaxDate={true}
          />
        </Col>
        <Col md={6}>
          <FormField
            label="Validated Date"
            type="date"
            value={formData.validatedDate}
            onChange={handleInputChange}
            error={errors.validatedDate}
            name="validatedDate"
            todayMaxDate={true}
            required
          />
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={6}>
          <FormField
            label="Estimate Start Date"
            type="date"
            value={formData.estimatedStartDate}
            onChange={handleInputChange}
            error={errors.estimatedStartDate}
            required
            name="estimatedStartDate"
          />
        </Col>
        <Col md={6}>
          <FormField
            label="Estimate End Date"
            type="date"
            value={formData.estimatedEndDate}
            onChange={handleInputChange}
            error={errors.estimatedEndDate}
            required
            name="estimatedEndDate"
          />
        </Col>
      </Row>

      {/* <FormField
        label="Project Lead"
        isReactSelect={true}
        options={leadFilterOptions}
        // value={formData.projectTypeId}
        value={getOptionFromValue(leadFilterOptions, formData?.projectLead)}
        onChange={handleInputChange}
        error={errors.projectLead}
        required
        name="projectLead"
      /> */}
      <Row className="mt-2">
        <Col md={6}>
          <FormField
            label="EDI/API Track ID"
            placeholder="Enter Track ID"
            type={"textarea"}
            // value={formData.priorityId}
            value={formData?.itRequestReference}
            onChange={handleInputChange}
            error={errors.itRequestReference}
            required={false}
            name="itRequestReference"
          />
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={6}>
          <FormField
            label="Description"
            as="textarea"
            placeholder="Enter project description"
            value={formData.description}
            onChange={handleInputChange}
            // error={errors.description}
            name="description"
          />
        </Col>
        <Col md={6}>
          <FormField
            label="Customer Contact"
            type="textarea"
            as={"textarea"}
            placeholder="Enter customer contact"
            value={formData.customerContact}
            onChange={handleInputChange}
            name="customerContact"
          />
        </Col>
      </Row>

      {/* TODO: Need to add tags, EDI/TRACK ID
       * length to the description field & contact field
       */}
    </div>
  );
};

const ProjectModal = ({ show, handleClose, onSubmit,loader }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const {handlers} = useProjectFilter();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step One
    channelId: null,
    projectTypeId: null,
    title: null,
    channelTypeId: null,
    partnerId: null,
    platformId: null,
    product: null,
    messageTypeId: null,
    integrationTypeId: null,
    shipcompCode: null,
    region: null,
    sourceId: "",
    workloadId: null,
    priorityId: null,
    projectLead: null,
    // Step Two
    requestedDate: null,
    validatedDate: null,
    estimatedStartDate: null,
    estimatedEndDate: null,
    customerContact: "",
    description: "",
    itRequestReference: "",
  });

  const [errors, setErrors] = useState({});

  // Reset form when modal is closed or opened
  useEffect(() => {
    if (!show) {
      setTimeout(() => {
        setCurrentStep(1);
        setFormData({
          channelId: "",
          projectTypeId: "",
          title: null,
          channelTypeId: "",
          partnerId: null,
          platformId: null,
          product: "",
          messageTypeId: "",
          integrationTypeId: "",
          shipcompCode: "",
          region: "",
          sourceId: null,
          workloadId: "",
          priorityId: "",
          projectLead: "",
          // Step Two
          requestedDate: "",
          validatedDate: "",
          estimatedStartDate: "",
          estimatedEndDate: "",
          customerContact: "",
          description: "",
          itRequestReference: "",
        });
        setErrors({});
      }, 300);
    }
  }, [show]);

  const handleInputChange = (field, value) => {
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
  };

  const handleSearchInputChange = (field, value) => {
    handlers.debouceProjectListSearchFilterOption(value,field)
  }

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    if (step === 1) {
      // Required fields for step 1
      if (!formData.channelId) {
        newErrors.channelId = "Channel is required";
        isValid = false;
      }

      if (!formData.projectTypeId) {
        newErrors.projectTypeId = "Type is required";
        isValid = false;
      }

      if (
        !formData.title?.trim() &&
        (formData.projectTypeId === "EN" || formData.projectTypeId === "BG")
      ) {
        newErrors.title = "Title is required";
        isValid = false;
      }

      if (!formData.partnerId) {
        newErrors.partnerId = "Partner is required";
        isValid = false;
      }

      if (!formData.platformId && formData.channelTypeId === "P") {
        newErrors.platformId = "Platform is required";
        isValid = false;
      }

      if (!formData.channelTypeId) {
        newErrors.channelTypeId = "channel Type is required";
        isValid = false;
      }

      if (!formData.region) {
        newErrors.region = "Region is required";
        isValid = false;
      }

      if (!formData.product) {
        newErrors.product = "Product Type is required";
        isValid = false;
      }

      if (!formData.integrationTypeId) {
        newErrors.integrationTypeId = "Integration Type is required";
        isValid = false;
      }

      if (!formData.messageTypeId) {
        newErrors.messageTypeId = "Message Type is required";
        isValid = false;
      }

      if (!formData.shipcompCode) {
        newErrors.shipcompCode = "Carrier is required";
        isValid = false;
      }

      if (!formData.sourceId?.trim() && formData?.projectTypeId === "ND") {
        newErrors.sourceId = "Source id is required";
        isValid = false;
      }

      if (!formData.priorityId) {
        newErrors.priorityId = "Priority is required";
        isValid = false;
      }
      if (!formData.projectLead) {
        newErrors.projectLead = "Project Lead is required";
        isValid = false;
      }
      if (!formData.workloadId) {
        newErrors.workloadId = "Work Load is required";
        isValid = false;
      }
    }

    if (step === 2) {
      // Required fields for step 2
      if (!formData.requestedDate) {
        newErrors.requestedDate = "Requested On date is required";
        isValid = false;
      }
      if (!formData.validatedDate) {
        newErrors.validatedDate = "Validated On date is required";
        isValid = false;
      }
      if (!formData.estimatedStartDate) {
        newErrors.estimatedStartDate = "Estimated Start date is required";
        isValid = false;
      }

      if (!formData.estimatedEndDate) {
        newErrors.estimatedEndDate = "Estimated End date is required";
        isValid = false;
      }

      // Compare start and end dates
      if (
        formData.requestedDate &&
        formData.validatedDate &&
        new Date(formData.requestedDate) > new Date(formData.validatedDate)
      ) {
        newErrors.validatedDate = "Validated Date must be after Requested Date";
        isValid = false;
      }

      if (
        formData.estimatedStartDate &&
        formData.estimatedEndDate &&
        new Date(formData.estimatedStartDate) >
          new Date(formData.estimatedEndDate) && new Date(formData.requestedDate) > new Date(formData.estimatedEndDate)  
          && new Date(formData.validatedDate) > new Date(formData.estimatedEndDate)
      ) {
        isValid = false;
        newErrors.estimatedEndDate =
          "Estimated End Date must be after Estimated Start Date, Requested Start Date and Validated Date";
      }


      // if (!formData.customerContact?.trim()) {
      //   newErrors.customerContact = "Customer Contact is required";
      //   isValid = false;
      // }

      // if (!formData.description?.trim()) {
      //   newErrors.description = "Description is required";
      //   isValid = false;
      // }
    }

    setErrors(newErrors);
    return isValid;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(currentStep)) {
      return;
    }

    setSubmitting(true);

    try {
      // Prepare data for submission
      const formattedData = {
        ...formData,
      };
      // Call API function if provided, or use fake delay
      if (typeof onSubmit === "function") {
        await onSubmit(formattedData);
      } else {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      // Close modal after successful submission
      // handleClose();
    } catch (error) {
      console.error("Error submitting form:", error);
      // Show generic error or handle specific API errors
      setErrors((prev) => ({
        ...prev,
        _form: "Failed to create project. Please try again.",
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CustomModal
      show={show}
      onHide={handleClose}
      style={{
        height: "100%",
        width: "94vw",
        marginTop: "2% auto",
      }}
      centered
      fullscreen
      className="modal-fullscreen new-form"
      backdrop="static"
    >
      <CustomModalTitle title={"New Project"} redirectFun={handleClose} />

      <CustomModalBody>
        <Row className="mb-5">
          <div className="steps steps-counter steps-lime steps-animated">
            <span
              href="#"
              className={`step-item ${currentStep === 1 ? "active" : ""}`}
            >
              <label className="new-form">Project Details</label>
            </span>
            <span
              href="#"
              className={`step-item ${currentStep === 2 ? "active" : ""}`}
            >
              <label className="new-form">Dates & Description</label>
            </span>
          </div>
        </Row>

        {/* Form global error */}
        {errors._form && (
          <div className="alert alert-danger" role="alert">
            {errors._form}
          </div>
        )}

        <Form noValidate onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <StepOne
              formData={formData}
              handleInputChange={handleInputChange}
              handleSearchInputChange={handleSearchInputChange}
              errors={errors}
            />
          )}

          {currentStep === 2 && (
            <StepTwo
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
            />
          )}
        </Form>
      </CustomModalBody>

      <Modal.Footer>
        {currentStep > 1 && (
          <Button
            variant="outline-secondary"
            onClick={prevStep}
            disabled={loader}
          >
            Back
          </Button>
        )}

        {currentStep < 2 ? (
          <Button variant="danger" onClick={nextStep}>
            Next
          </Button>
        ) : (
          <Button variant="danger" onClick={handleSubmit} disabled={loader}>
            {loader ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
                <span className="ms-2">Submitting...</span>
              </>
            ) : (
              "Submit"
            )}
          </Button>
        )}
      </Modal.Footer>
    </CustomModal>
  );
};

const NewProjectsForm = ({ showModal, setShowModal, onSubmit }) => {
  // Example Usage Component
  const navigate = useNavigate();
  const { createNewOnboardingRequest,setColor,isNewProjectsRequestLoading,newProjectRequestId } = useProjectContext();
  //   const [showModal, setShowModal] = useState(false);
  const handleSubmit = async (data) => {
    // Example API call
    // await api.projects.create(data);
    createNewOnboardingRequest(data);

  };

  const handleClose = () => {
    setShowModal(false);
    navigate("/v2/projects");
  };

  useEffect(()=>{
    if(setColor === "green"){
      handleClose();
      navigate(`/v2/projects/show/${newProjectRequestId}`);
      notifySuccess("Project created successfully!");

    }else if(setColor === "red"){
      notifyError("Project creation failed!");
    }
  },[setColor,newProjectRequestId])
  return (
    <div className="container mt-5">
      <ProjectModal
        show={showModal}
        handleClose={handleClose}
        onSubmit={handleSubmit}
        loader={isNewProjectsRequestLoading}
      />
    </div>
  );
};

export default NewProjectsForm;
