
// const EditProjectForm = ({onClose}) => {
//   return (
//     <div onClick={onClose}>EditProjectForm</div>
//   )
// }

// export default EditProjectForm
import React, { useState, useEffect, useMemo } from 'react';
import { Button, Col, Form, Modal, Row, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
import CustomAsyncFormInputSelect from '../../Common/FormFields/CustomAsyncFormInputSelect';
import useProjectFilter from '../../../CustomHooks/FilterHooks/useProjectFilter';
import { formatDate, getCurrentDate} from '../../../utils/formatedDates';
import { getUserId,getLeadName } from '../../Common/utils/localStorage';
import { useProjectContext } from '../../../context/projectContext/projectContext';
import { getOptionFromValue } from '../../../helpers/selectHelpers/formSelectHelpers';

const EditProjectForm = ({ show, handleClose, onSubmit, projectData = {},isDuplicateProjectForm=false }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { handlers } = useProjectFilter();
  const navigate = useNavigate();
  const {id} = useParams()
  const [submitting, setSubmitting] = useState(false);
  const [formModified, setFormModified] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [projectDatas,setProjectData] = useState(projectData || []);
  const {viewProjectsDetails,updateNewProjectRequest,isUpdateProjectRequestLoading,duplicateNewProjectRequest,setColor,newProjectRequestId,alertMsg}=useProjectContext();
  const {title,requestInformation,partnerInformation,dates,weather,highlights,attentionPoints} = viewProjectsDetails || {};

  
  const [formData, setFormData] = useState({
    // Step One
    channelId: "",
    projectTypeId: "",
    title: "",
    channelTypeId: "",
    partnerId: "",
    platformId: "",
    product: "",
    messageTypeId: "",
    integrationTypeId: "",
    shipcompCode: "",
    region: "",
    sourceId: "",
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
    // ediTrackId: "",
    // Additional fields needed for update
    projectId: "",
    status: "",
    createdAt: "",
    updatedAt: "",
  });

  const [originalData, setOriginalData] = useState({});
  const [errors, setErrors] = useState({});

  // Initialize form with project data when modal opens
  useEffect(() => {
    if (show && projectData && Object.keys(projectDatas).length > 0) {
      const formattedData = {
        ...formData,
        channelId: projectDatas.channel?.id,
        projectTypeId: projectDatas.projectType?.id,
        title: projectDatas.title,
        channelTypeId: projectDatas.channelType?.id,
        // partnerId: {value: projectDatas?.partnerId,label:projectDatas?.partnerId},
        partnerId: projectDatas.partnerId,
        platformId: projectDatas.platform?.id,
        product: projectDatas.product?.id,

        integrationTypeId: projectDatas.integrationType?.id,
        messageTypeId: projectDatas.messageType?.id,
        shipcompCode: projectDatas.carrier,
        region: projectDatas.region,
        sourceId: projectDatas.sourceId,
        priorityId: projectDatas.priority?.id,
        workloadId: projectDatas.workloadId?.id,

        itRequestReference: projectDatas.itRequestReference,
        // Ensure all dates are in YYYY-MM-DD format
        requestedDate: formatDateString(projectDatas.requestedDate),
        validatedDate: formatDateString(projectDatas.validatedDate),
        estimatedStartDate: formatDateString(projectDatas.estimatedStartDate),
        estimatedEndDate: formatDateString(projectDatas.estimatedEndDate),
      };
      setFormData(formattedData);
      setOriginalData(formattedData);
      setInitialLoad(true);
      setTimeout(() => setInitialLoad(false), 500); // Wait for form to populate
    }
  }, [show, projectDatas]);

  // Reset form state when modal is closed
  useEffect(() => {
    if (!show) {
      setTimeout(() => {
        setCurrentStep(1);
        setFormModified(false);
        setErrors({});
      }, 300);
    }
  }, [show]);

  // Track if form has been modified
  useEffect(() => {
    if (!initialLoad) {
      const hasChanged = checkForChanges();
      setFormModified(hasChanged);
    }
  }, [formData, initialLoad]);

const formatDateString = (dateString) => {
  if (!dateString) return "";
  try {
    const [day, monthStr, year] = dateString.split("-");
    const monthMap = {
      Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
      Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
    };
    const month = monthMap[monthStr];
    if (month === undefined || isNaN(Number(day)) || isNaN(Number(year))) {
      throw new Error("Invalid date parts");
    }

    const date = new Date(Number(year), month, Number(day));
    const yyyy = date.getFullYear();
    const mm = (date.getMonth() + 1).toString().padStart(2, "0");
    const dd = date.getDate().toString().padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;
  } catch (error) {
    console.error("Invalid date format:", dateString);
    return "";
  }
};

  // Check if any changes have been made to the form
  const checkForChanges = () => {
    if (Object.keys(originalData).length === 0) return false;
    
    // Check each field for changes
    for (const key of Object.keys(formData)) {
      // Skip fields that should not be compared
      if (['createdAt', 'updatedAt'].includes(key)) continue;
      
      // Special handling for arrays converted to comma-separated strings
      if (Array.isArray(originalData[key]) && typeof formData[key] === 'string') {
        const originalArray = originalData[key].map(item => item.value || item).join(',');
        if (originalArray !== formData[key]) return true;
        continue;
      }
      
      // Normal comparison
      if (formData[key] !== originalData[key]) {
        return true;
      }
    }
    return false;
  };

  const handleInputChange = (field, value) => {
    let formattedValue;

    if (Array.isArray(value)) {
      // Convert array of {label, value} objects to comma-separated string
      formattedValue = value.map((item) => item.value).join(",");
    } else if (value?.value !== undefined) {
      formattedValue = value.value;
    } else {
      // formattedValue = value?.trim != null ? value.trim() : value;
      formattedValue = value;
    }

    setFormData((prev) => ({ ...prev, [field]: formattedValue }));

    // Clear error for this field when it changes
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSearchInputChange = (field, value) => {
    handlers.projectListSearchFilterOption(value, field);
  };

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

      // if (
      //   !formData.title?.trim() &&
      //   (formData.projectTypeId === "EN" || formData.projectTypeId === "BG")
      // ) {
      //   newErrors.title = "Title is required";
      //   isValid = false;
      // }

      if (!formData.partnerId) {
        newErrors.partnerId = "Partner is required";
        isValid = false;
      }

      if (!formData.platformId && formData.channelTypeId === "P") {
        newErrors.platformId = "Platform is required";
        isValid = false;
      }

      if (!formData.channelTypeId) {
        newErrors.channelTypeId = "Channel Type is required";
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
      
      // if (!formData.workloadId) {
      //   newErrors.workloadId = "Work Load is required";
      //   isValid = false;
      // }
    }

    if (step === 2) {
      // Required fields for step 2
      // if (!formData.requestedDate) {
      //   newErrors.requestedDate = "Requested On date is required";
      //   isValid = false;
      // }
      
      // if (!formData.validatedDate) {
      //   newErrors.validatedDate = "Validated On date is required";
      //   isValid = false;
      // }
      
      if (!formData.estimatedStartDate && requestInformation?.status?.id === "20") {
        newErrors.estimatedStartDate = "Estimated Start date is required";
        isValid = false;
      }

      if (!formData.estimatedEndDate && requestInformation?.status?.id === "20") {
        newErrors.estimatedEndDate = "Estimated End date is required";
        isValid = false;
      }

      // // Date validation
      // if (
      //   formData?.requestedDate &&
      //   formData?.validatedDate &&
      //   new Date(formData?.requestedDate) > new Date(formData?.validatedDate)
      // ) {
      //   newErrors.validatedDate = "Validated Date must be after Requested Date";
      //   isValid = false;
      // }

      if (
        formData?.estimatedStartDate &&
        formData?.estimatedEndDate &&
        new Date(formData?.estimatedStartDate) > new Date(formData?.estimatedEndDate)
      ) {
        newErrors.estimatedEndDate = "Estimated End Date must be after Estimated Start Date";
        isValid = false;
      }
      
      // Validate EDI Track ID format if provided
      if (formData.ediTrackId && !/^EDI-\d{6}$/.test(formData.ediTrackId)) {
        newErrors.ediTrackId = "EDI Track ID must be in format 'EDI-123456'";
        isValid = false;
      }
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

    // If no changes were made, just close the modal
    if (!formModified) {
      handleClose();
      return;
    }

    setSubmitting(true);

    try {
      // Prepare data for submission
      const submissionData = {
        ...formData,
        projectId: projectData?.projectId || null, // Ensure project ID is included
        updatedAt: new Date().toISOString(), // Update the timestamp
      };

      const cleanObject = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== "")
  );
};

      // Call API function
      // if(requestInformation?.status?.value === "To be Started"){
        // const {validatedDate,requestedDate,...rest} = submissionData; 
        // await updateNewProjectRequest(id,rest);
      // }else{
      if(isDuplicateProjectForm){
      if(requestInformation?.projectType?.id === "ND" ){
        const {title,...rest} = submissionData; 
        await duplicateNewProjectRequest(rest)
      }else{
        await duplicateNewProjectRequest(cleanObject(submissionData))
      }
      }else{
        await updateNewProjectRequest(id,cleanObject(submissionData));
      }
      // }

      // Close modal on success
      // handleClose();
    } catch (error) {
      console.error("Error updating project:", error);
      // Show error message
      setErrors((prev) => ({
        ...prev,
        _form: "Failed to update project. Please try again. " + (error.message || ""),
      }));
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(()=>{
    setProjectData({...requestInformation,...partnerInformation,...dates})
  },[viewProjectsDetails])
    useEffect(()=>{
    if(setColor === "green"){
      // helps to reload the page after edit.
      if(isDuplicateProjectForm){
        navigate(`/v2/projects/show/${newProjectRequestId || id}`)
      }
      handleClose()
    } 
   },[setColor,newProjectRequestId])

   useEffect(()=>{
      handlers.projectListSearchFilterOption({inputValue:"",filterKey:"partnerId"})
      handlers.projectListSearchFilterOption({inputValue:"",filterKey:"platformId"})
   },[])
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
      {/* <CustomModalTitle title={`Edit Project: ${projectData.title || projectData.projectId || ''}`} redirectFun={handleClose} /> */}
      <CustomModalTitle title={isDuplicateProjectForm ? "Duplicate Project" : `Edit Project`} redirectFun={handleClose} />

      <CustomModalBody>
        {/* Status indicator */}
        {projectData.status && (
          <div className="mb-3">
            <span className={`badge bg-${getStatusColor(projectData.status)}`}>
              Status: {projectData.status}
            </span>
            {projectData.updatedAt && (
              <small className="text-muted ms-2">
                Last updated: {new Date(projectData.updatedAt).toLocaleString()}
              </small>
            )}
          </div>
        )}

        <Row className="mb-5">
          <div className="steps steps-counter steps-lime steps-animated">
            <span
              href="#"
              className={`step-item ${currentStep === 1 ? "active" : ""}`}
            >
              <label className="edit-form">Project Details</label>
            </span>
            <span
              href="#"
              className={`step-item ${currentStep === 2 ? "active" : ""}`}
            >
              <label className="edit-form">Dates & Description</label>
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
              isDuplicateProjectForm={isDuplicateProjectForm}
            />
          )}

          {currentStep === 2 && (
            <StepTwo
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
              isDuplicateProjectForm={isDuplicateProjectForm}
            />
          )}
        </Form>
      </CustomModalBody>

      <Modal.Footer>
        {/* <Button
          variant="outline-secondary"
          onClick={handleClose}
          disabled={submitting}
        >
          Cancel
        </Button> */}
        
        {currentStep > 1 && (
          <Button
            variant="outline-primary"
            onClick={prevStep}
            disabled={submitting}
          >
            Back
          </Button>
        )}

        {currentStep < 2 ? (
          <Button variant="danger" onClick={nextStep}>
            Next
          </Button>
        ) : (
          <Button 
            variant="danger"
            onClick={handleSubmit} 
            disabled={submitting || !formModified}
          >
            {submitting || isUpdateProjectRequestLoading ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
                <span className="ms-2">{isDuplicateProjectForm ? "Duplicate" : "Update"}</span>
              </>
            ) : (
                <span className="ms-2">{isDuplicateProjectForm ? "Duplicate" : "Update"}</span>
            )}
          </Button>
        )}
      </Modal.Footer>
    </CustomModal>
  );
};

// Helper function to determine badge color based on status
const getStatusColor = (status) => {
  const statusMap = {
    "ACTIVE": "success",
    "PENDING": "warning",
    "COMPLETED": "info",
    "ON HOLD": "secondary",
    "CANCELLED": "danger",
  };
  return statusMap[status] || "primary";
};

// Form field component with validation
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
    if (e && e.target !== undefined) {
      onChange(name, e.target.value);
    } else {
      onChange(name, e); // direct value (e.g., from react-select or manual call)
    }
  };
   const handleDateChange = (e) => {
    if (e && e.target !== undefined) {
      // const date = e.target.value || formatDate(e.target.value)
      const date = e.target.value;
      onChange(name, date);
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
      <Form.Control.Feedback type="invalid" className="d-block pt-2">
        {error}
      </Form.Control.Feedback>
    );
  };

  if (isReactSelect) {
    return (
      <Form.Group className="mb-3">
        <Form.Label>
          {label}
          {required && <span className="text-danger">&nbsp;*</span>}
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
          {required && <span className="text-danger">&nbsp;*</span>}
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
          {required && <span className="text-danger">&nbsp;*</span>}
        </Form.Label>
        <Form.Control
          className="form-inputbox"
          type="date"
          as={"input"}
          name={name}
          isInvalid={!!error}
          // value={convertMMDDYYYYtoYYYYMMDD(value)||""}
          value={value || ""}
          defaultValue={value||""}
          onChange={handleDateChange}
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
    <Form.Group className="mb-3">
      <Form.Label>
        {label}
        {required && <span className="text-danger">&nbsp;*</span>}
      </Form.Label>
      <Form.Control
        className="form-inputbox"
        type={type}
        as={as}
        placeholder={placeholder || null}
        value={value || ""}
        onChange={handleChange}
        isInvalid={!!error}
        disabled={disabled}
        rows={as === "textarea" ? 3 : undefined}
        style={{ height: as === "textarea" ? "auto" : "43px" }}
      />
      {renderError()}
    </Form.Group>
  );
};

// Helper function to convert values to options for react-select
// const getOptionFromValue = (options = [], selectedValue) => {
//   console.log("options",options,selectedValue);
//   if (!selectedValue) return [];

//   // If it's a string of comma-separated values
//   if (typeof selectedValue === "string" && selectedValue.includes(",")) {
//     const valuesArray = selectedValue.split(",")?.map((v) => v?.trim());
//     return valuesArray
//       .map((val) => options.find((option) => option.value === val))
//       .filter(Boolean); // Remove nulls if any value doesn't match
//   }

//   // If it's a single value string
//   const singleMatch = options.find((option) => option.value === selectedValue);
//   return singleMatch ? [singleMatch] : [];
// };

// Step One Component
const StepOneOld = ({ formData, handleInputChange, handleSearchInputChange, errors, isDuplicateProjectForm }) => {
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
  
  const [projectsProductsFilterList, setProjectsProductsFilterList] = useState(projectProductsFilterList);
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
    } else if(formData?.product){
      // setProjectsProductsFilterList(projectProductsFilterList);
    }
    
    if (formData?.channelId === "API") {
      const [neglectNewDeployment, ...rest] = projectTypeFilterOption;
      setProjectTypeFilterList(rest);
      if (formData?.projectTypeId === "ND") {
        handleInputChange("projectTypeId", rest[0]?.value);
      }
    } else {
      setProjectTypeFilterList(projectTypeFilterOption);
    }
  }, [formData?.channelId, projectProductsFilterList, projectTypeFilterOption]);

  useEffect(() => {
    if (!formData?.projectLead) {
      handleInputChange("projectLead", getUserId());
    }

  }, []);

  return (
    <div>
      <Row>
        <Col md={4}>
          <FormField
            label="Channel"
            isReactSelect={true}
            options={projectChannelFilterOption}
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
            value={getOptionFromValue(
              projectTypeFilterList,
              formData?.projectTypeId
            )}
            onChange={handleInputChange}
            error={errors.projectTypeId}
            required
            name="projectTypeId"
            disabled={!isDuplicateProjectForm}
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
                formData?.channelId === "EDI" &&
                formData?.projectTypeId === "EN" ||
                formData?.projectTypeId === "BG"
              }
              name="title"
            />
          )}
        </Col>
      </Row>

      <Row className='mt-2'>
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
            value={getOptionFromValue(partnerListOption, formData?.partnerId)}
            onChange={handleInputChange}
            onInputChange={handleSearchInputChange}
            error={errors.partnerId}
            required
            name="partnerId"
            isMulti={false}
            searchInput={true}
            isPartnerNotExist={true}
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
              value={getOptionFromValue(
                platformListOption,
                formData?.platformId,
                "true"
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

      <Row className='mt-2'>
        <Col md={4}>
          <FormField
            label="Product"
            isReactSelect={true}
            isMulti={false}
            options={projectsProductsFilterList}
            placeholder="Enter product"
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

      <Row className='mt-2'>
        <Col md={4}>
          <FormField
            label="Carrier"
            type="select"
            options={carrierTypeOptions}
            isMulti={true}
            placeholder="Enter carrier"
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
            // disabled={}
            name="sourceId"
          />
        </Col>
      </Row>
      <Row className='mt-2'>
        <Col md={4}>
          <FormField
            label="Priority"
            isReactSelect={true}
            isMulti={false}
            options={projectFilterPrioritesList}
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
          <FormField
            label="Workload"
            isReactSelect={true}
            options={workloadsListOptions}
            value={getOptionFromValue(
              workloadsListOptions,
              Number(formData?.workloadId))
            }
            onChange={handleInputChange}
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
            // value={getOptionFromValue(leadFilterOptions, String(formData?.projectLead))||{value:getUserId(),label:getLeadName()}}
            value={{value:getUserId(),label:getLeadName()}}
            onChange={handleInputChange}
            error={errors.projectLead}
            required={true}
            name="projectLead"
            isMenuPlacement="top"
            disabled={formData?.projectLead}
          />
        </Col>
      </Row>
</div>
  )}
  const StepOne = ({
  formData,
  handleInputChange,
  handleSearchInputChange,
  errors,
  isDuplicateProjectForm,
}) => {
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

  const [projectsProductsFilterList, setProjectsProductsFilterList] = useState(projectProductsFilterList);
  const [projectTypeFilterList, setProjectTypeFilterList] = useState([]);

  const apiFilteredProducts = projectProductsFilterList?.filter(p => p?.isApi === "Y");
  const ediFilteredProducts = projectProductsFilterList?.filter(p => p?.isEdi === "Y");

  const selectedChannelId = useMemo(
  () => getOptionFromValue(projectChannelFilterOption, formData?.channelId),
  [formData?.channelId, projectChannelFilterOption]
);

const selectedProjectTypeId = useMemo(
  () => getOptionFromValue(projectTypeFilterList, formData?.projectTypeId),
  [formData?.projectTypeId, projectTypeFilterList]
);

const selectedChannelTypeId = useMemo(
  () => getOptionFromValue(channelTypeOptions, formData?.channelTypeId),
  [formData?.channelTypeId, channelTypeOptions]
);

const selectedPartnerId = useMemo(
  () => getOptionFromValue(partnerListOption, formData?.partnerId),
  [formData?.partnerId, partnerListOption]
);

const selectedPlatformId = useMemo(
  () => getOptionFromValue(platformListOption, formData?.platformId, "true"),
  [formData?.platformId, platformListOption]
);

const selectedProduct = useMemo(
  () => getOptionFromValue(projectProductsFilterList, formData?.product),
  [formData?.product, projectProductsFilterList]
);

const selectedIntegrationType = useMemo(
  () => getOptionFromValue(integrationTypeOptions, formData?.integrationTypeId),
  [formData?.integrationTypeId, integrationTypeOptions]
);

const selectedMessageType = useMemo(
  () => getOptionFromValue(projectsMessageTypeOptions, formData?.messageTypeId),
  [formData?.messageTypeId, projectsMessageTypeOptions]
);

const selectedCarrier = useMemo(
  () => getOptionFromValue(carrierTypeOptions, formData?.shipcompCode),
  [formData?.shipcompCode, carrierTypeOptions]
);

const selectedRegion = useMemo(
  () => getOptionFromValue(projectsRegionOptions, formData?.region),
  [formData?.region, projectsRegionOptions]
);

const selectedPriority = useMemo(
  () => getOptionFromValue(projectFilterPrioritesList, formData?.priorityId),
  [formData?.priorityId, projectFilterPrioritesList]
);

const selectedWorkload = useMemo(
  () =>
    getOptionFromValue(
      workloadsListOptions,
      Number(formData?.workloadId)
    ),
  [formData?.workloadId, workloadsListOptions]
);

const selectedProjectLead = useMemo(
  () =>
    getOptionFromValue(
      leadFilterOptions,
      String(formData?.projectLead)
    ) || { value: getUserId(), label: getLeadName() },
  [formData?.projectLead, leadFilterOptions]
);

  useEffect(() => {
    if (formData?.channelId === "API") {
      setProjectsProductsFilterList(apiFilteredProducts);
    } else if (formData?.channelId === "EDI") {
      setProjectsProductsFilterList(ediFilteredProducts);
    }

    if (formData?.channelId === "API") {
      const [, ...nonNDTypes] = projectTypeFilterOption;
      setProjectTypeFilterList(nonNDTypes);
      if (formData?.projectTypeId === "ND") {
        handleInputChange("projectTypeId", nonNDTypes[0]?.value);
      }
    } else {
      setProjectTypeFilterList(projectTypeFilterOption);
    }
  }, [formData?.channelId, projectProductsFilterList, projectTypeFilterOption]);

  useEffect(() => {
    if (!formData?.projectLead) {
      handleInputChange("projectLead", getUserId());
    }
  }, []);

  return (
    <div>
      {/* Row 1 */}
      <Row>
        <Col md={4}>
          <FormField
            label="Channel"
            isReactSelect
            options={projectChannelFilterOption}
            // value={getOptionFromValue(projectChannelFilterOption, formData?.channelId)}
            value={selectedChannelId}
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
            isReactSelect
            options={projectTypeFilterList}
            value={selectedProjectTypeId}
            onChange={handleInputChange}
            error={errors.projectTypeId}
            required
            name="projectTypeId"
            disabled={!isDuplicateProjectForm}
          />
        </Col>

        <Col md={4}>
          {(formData.projectTypeId === "EN" || formData.projectTypeId === "BG") && (
            <FormField
              label="Title"
              type="textarea"
              placeholder="Enter project title"
              value={formData.title}
              onChange={handleInputChange}
              error={errors.title}
              required={
                (formData?.channelId === "EDI" && formData?.projectTypeId === "EN") ||
                formData?.projectTypeId === "BG"
              }
              name="title"
            />
          )}
        </Col>
      </Row>

      {/* Row 2 */}
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Channel Type"
            isReactSelect
            options={channelTypeOptions}
            value={selectedChannelTypeId}
            onChange={handleInputChange}
            error={errors.channelTypeId}
            name="channelTypeId"
            required
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Partner"
            isReactSelect
            options={partnerListOption}
            value={selectedPartnerId}
            onChange={handleInputChange}
            onInputChange={handleSearchInputChange}
            error={errors.partnerId}
            required
            name="partnerId"
            isMulti={false}
            searchInput
            isPartnerNotExist
          />
        </Col>

        <Col md={4}>
          {formData.channelTypeId && (
            <FormField
              label={formData.channelTypeId === "D" ? "Third Party" : "Platform"}
              isReactSelect
              options={platformListOption}
              value={selectedPlatformId}
              onChange={handleInputChange}
              onInputChange={handleSearchInputChange}
              required={formData?.channelTypeId === "P"}
              error={formData?.channelTypeId === "P" && errors.platformId}
              isMulti={false}
              name="platformId"
              searchInput
            />
          )}
        </Col>
      </Row>

      {/* Row 3 */}
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Product"
            isReactSelect
            isMulti={false}
            options={projectsProductsFilterList}
            placeholder="Enter product"
            value={selectedProduct}
            onChange={handleInputChange}
            error={errors.product}
            name="product"
            required
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Integration Type"
            isReactSelect
            isMulti={false}
            options={integrationTypeOptions}
            value={selectedIntegrationType}
            onChange={handleInputChange}
            error={errors.integrationTypeId}
            name="integrationTypeId"
            required
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Message"
            isReactSelect
            isMulti={false}
            options={projectsMessageTypeOptions}
            value={selectedMessageType}
            onChange={handleInputChange}
            error={errors.messageTypeId}
            name="messageTypeId"
            required
          />
        </Col>
      </Row>

      {/* Row 4 */}
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Carrier"
            type="select"
            options={carrierTypeOptions}
            isReactSelect
            isMulti
            placeholder="Enter carrier"
            value={selectedCarrier}
            onChange={handleInputChange}
            error={errors.shipcompCode}
            name="shipcompCode"
            required
            isMenuPlacement="top"
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Region"
            options={projectsRegionOptions}
            isReactSelect
            isMulti
            value={selectedRegion}
            onChange={handleInputChange}
            error={errors.region}
            name="region"
            required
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

      {/* Row 5 */}
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Priority"
            isReactSelect
            isMulti={false}
            options={projectFilterPrioritesList}
            value={selectedPriority}
            onChange={handleInputChange}
            error={errors.priorityId}
            required
            name="priorityId"
            isMenuPlacement="top"
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Workload"
            isReactSelect
            options={workloadsListOptions}
            value={selectedWorkload}
            onChange={handleInputChange}
            name="workloadId"
            isMenuPlacement="top"
          />
        </Col>

        <Col md={4}>
          <FormField
            label="Project Lead"
            isReactSelect
            options={leadFilterOptions}
            value={{ value: getUserId(), label: getLeadName() }}
            onChange={handleInputChange}
            error={errors.projectLead}
            required
            name="projectLead"
            isMenuPlacement="top"
            disabled={formData?.projectLead}
          />
        </Col>
      </Row>
    </div>
  );
};


  const StepTwo = ({ formData, handleInputChange, errors,isDuplicateProjectForm }) => {
    const {viewProjectsDetails} = useProjectContext();
    const {requestInformation} = viewProjectsDetails;
    return(
      <>
        <Row className='mt-2'>
          <Col md={6}>
            <FormField
              label="Requested On"
              type="date"
              value={formData.requestedDate}
              onChange={handleInputChange}
              error={errors.requestedDate}
              name="requestedDate"
              disabled={!isDuplicateProjectForm && requestInformation?.status?.value !== "To be Started"}
            />
          </Col>
          <Col md={6}>
            <FormField
              label="Validated On"
              type="date"
              value={formData.validatedDate}
              onChange={handleInputChange}
              error={errors.validatedDate}
              name="validatedDate"
              disabled={!isDuplicateProjectForm && requestInformation?.status?.value !== "To be Started"}
            />
          </Col>
        </Row>
           <Row>
        <Col md={6}>
          <FormField
            label="Estimate Start Date"
            type="date"
            value={formData.estimatedStartDate}
            onChange={handleInputChange}
            error={errors.estimatedStartDate}
            name="estimatedStartDate"
            // only edi channel enable to edit
            disabled={!isDuplicateProjectForm && formData?.channelId === "EDI" && requestInformation?.status?.id !== "20"}
          />
        </Col>
        <Col md={6}>
          <FormField
            label="Estimate End Date"
            type="date"
            value={formData.estimatedEndDate}
            onChange={handleInputChange}
            error={errors.estimatedEndDate}
            name="estimatedEndDate"
            disabled={!isDuplicateProjectForm && formData?.channelId === "EDI"  && requestInformation?.status?.id !== "20"}
          />
        </Col>
      </Row>

            <Row>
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

      <Row>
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
      </>
    )
  }

export default EditProjectForm;