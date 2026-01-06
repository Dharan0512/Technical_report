import { useState, useEffect} from "react";
import { Button, Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import { useNavigate} from "react-router-dom";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomAsyncFormInputSelect from "../../Common/FormFields/CustomAsyncFormInputSelect";
import { getCurrentDate } from "../../../utils/formatedDates";
import {
  getOptionFromLabel,
  getOptionFromValue,
  getSelectedOptionsByLabels,
  getSelectedOptionsByValue,
} from "../../../helpers/selectHelpers/formSelectHelpers";
import { getUserId, getLeadName } from "../../Common/utils/localStorage";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import useProjectFilter from "../../../CustomHooks/FilterHooks/useProjectFilter";
import { toast } from "react-toastify";
import { projectSetupAPI } from "../../../api/project/projects";
import { isEqual } from "lodash";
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
          {required && <span className="text-danger ms-1">*</span>}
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

  return (
    <Form.Group className="">
      <Form.Label>
        {label}
        {required && <span className="text-danger ms-1">*</span>}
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
// const getOptionFromValue = (options = [], selectedValue) => {
//   if (!selectedValue) return [];

//   // If it's a string of comma-separated values
//   if (typeof selectedValue === "string" && selectedValue.includes(",")) {
//     const valuesArray = selectedValue.split(",").map((v) => v.trim());
//     return valuesArray
//       .map((val) => options.find((option) => option.value === val))
//       .filter(Boolean); // Remove nulls if any value doesn't match
//   }

//   // If it's a single value string
//   const singleMatch = options.find((option) => option.value === selectedValue);
//   return singleMatch ? [singleMatch] : [];
// };

const StepOne = ({ formData, handleInputChange,handleSearchInputChange, errors }) => {
  const {
    projectTypeFilterOption,
   projectProductsFilterList
  } = useProjectFilter();
  const {projectListSearchFilterOption} = useProjectContext()

  const YesNoOptions = [{value: "Y",label:"Yes"},{label:"No",value:"N"}];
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
    projectListSearchFilterOption({inputValue:"",filterKey:"lead"})
  },[])


  return (
    <div>
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Product ID"
            type={"textarea"}
            // options={projectChannelFilterOption}
            // value={{label:formData?.channelId,value:formData?.channelId}}
            value={formData?.productId}
            onChange={handleInputChange}
            error={errors.productId}
            required
            name="productId"
            // disabled={formData?.productId}
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Parent ID"
            type={"textarea"}
            // options={projectChannelFilterOption}
            // value={{label:formData?.channelId,value:formData?.channelId}}
            value={formData?.parentId}
            onChange={handleInputChange}
            error={errors.parentId}
            name="parentId"
            // disabled={formData?.parentId}
          />
        </Col>
        <Col md={4}>
            <FormField
              label="Product Name"
              type={"textarea"}
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              required={true}
              name="name"
            />
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={4}>
           <FormField
              label="HO Product Name"
              type={"textarea"}
              value={formData.hoProductName}
              onChange={handleInputChange}
              error={errors.hoProductName}
              name="hoProductName"
            />
        </Col>
        <Col md={4}>
          <FormField
            type={"textarea"}
            label="Short Name"
            placeholder={"Enter Short Name Name"}
            onChange={handleInputChange}
            error={errors.shortName}
            value={formData?.shortName}
            name="shortName"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="Order"
            type="number"
            placeholder={"Enter Order"}
            onChange={handleInputChange}
            error={errors.order}
            value={formData?.order}
            name="order"
            // isReactSelect={true}
            required
          />
        </Col>
        
      </Row>

      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="Color Code"
            type="textarea"
            placeholder={"Enter Color Code"}
            onChange={handleInputChange}
            error={errors.colorCode}
            value={formData?.colorCode}
            name="colorCode"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="is EDI ?"
            isReactSelect={true}
            isMulti={false}
            options={YesNoOptions}
            // value={formData.integrationTypeId}
            value={getOptionFromValue(
              YesNoOptions,
              formData?.isEdi
            )}
            onChange={handleInputChange}
            error={errors.isEdi}
            name="isEdi"
            required
            isMenuPlacement="top"
          />
        </Col>
        <Col md={4}>
           <FormField
            label="is API ?"
            isReactSelect={true}
            isMulti={false}
            options={YesNoOptions}
            // value={formData.integrationTypeId}
            value={getOptionFromValue(
              YesNoOptions,
              formData?.isApi
            )}
            onChange={handleInputChange}
            error={errors.isApi}
            name="isApi"
            required
            isMenuPlacement="top"
          />
        </Col>
      </Row>
        {formData?.isEdi === "Y" && (
      <Row className="mt-2">
         <Col>
        <FormField
            label="EDI Team ID"
            type={"textarea"}
            value={formData.ediProjectTeam}
            onChange={handleInputChange}
            error={errors.ediProjectTeam}
            name="ediProjectTeam"
          />
        </Col>
        <Col md={4}>
        <FormField
            label="EDI Duration (No of days)"
            type={"textarea"}
            value={formData.ediProjectDuration}
            onChange={handleInputChange}
            error={errors.ediProjectDuration}
            name="ediProjectDuration"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="EDI Start Delay (No of days)"
            type={"textarea"}
            value={formData.ediProjectStartDelay}
            onChange={handleInputChange}
            error={errors.ediProjectStartDelay}
            name="ediProjectStartDelay"
          />
        </Col>
        {/* <Col md={4}>
          <FormField
            label="EDI Roadmap Status Id"
            type={"textarea"}
            value={formData.ediStartDeplay}
            onChange={handleInputChange}
            error={errors.ediStartDeplay}
            name="ediStartDeplay"
          />
        </Col> */}
       
      </Row>
      )}
      {/* <Row className="mt-2">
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
          <FormField
            label="Project Lead"
            isReactSelect={true}
            options={leadFilterOptions}
            value={getOptionFromValue(leadFilterOptions, String(formData?.projectLead))}
            onChange={handleInputChange}
            error={errors.projectLead}
            required={true}
            name="projectLead"
            isMenuPlacement="top"
          />
        </Col>
      </Row> */}
      {/* TODO: add a WorkLoad, Lead, Priority in first page  */}
      {/* TODO: add a EDITrack ID in second page  */}
    </div>
  );
};

const StepTwo = ({ formData, handleInputChange, errors
  ,handleChange
 }) => {

  const {leadListOption,leadLoading} = useProjectContext();
  const YesNoOptions = [{value: "Y",label:"Yes"},{label:"No",value:"N"}];
  return (
    <div>
      <Row className="mt-2">
        <Col md={4}>
          <FormField
            label="API Message"
            type={"textarea"}
            // options={projectChannelFilterOption}
            // value={{label:formData?.channelId,value:formData?.channelId}}
            value={formData?.apiMessage}
            onChange={handleInputChange}
            error={errors.apiMessage}
            name="apiMessage"
          />
        </Col>
        <Col md={4}>
          <FormField
            label="API Project Lead Id"
            error={errors.apiProjectLead}
            name="apiProjectLead"
            isReactSelect={true}
            isMulti={false}
            options={leadListOption}
            // value={formData.priorityId}
            // value={getSelectedOptionsByLabels(
            //   leadListOption,
            //   formData?.apiProjectLead,true
            // )}
            onChange={handleChange}
            required
          />
        </Col>
        <Col md={4}>
          <FormField
            label="API Project Duration (No of days)"
            type={"textarea"}
            value={formData?.apiProjectDuration}
            onChange={handleInputChange}
            error={errors.apiProjectDuration}
            name="apiProjectDuration"
          />
        </Col>
      </Row>

      <Row className="mt-2">
        <Col md={6}>
          <FormField
            label="API Start Delay (No of days)"
            type={"textarea"}
            value={formData?.apiProjectStartDelay}
            onChange={handleInputChange}
            error={errors.apiProjectStartDelay}
            required
            name="apiProjectStartDelay"
          />
        </Col>
        <Col md={6}>
          <FormField
            label="API Workload Id"
            placeholder="Enter API Workload ID"
            type={"textarea"}
            // value={formData.priorityId}
            value={formData?.apiWorkLoadId}
            onChange={handleInputChange}
            error={errors.apiWorkLoadId}
            required={false}
            name="apiWorkLoadId"
          />
        </Col>
      </Row>

      <Row className="mt-2">
          <Col md={6}>
          <FormField
            label="API Milestone Id"
            placeholder="Enter API Milestone ID"
            type={"textarea"}
            // value={formData.priorityId}
            value={formData?.apiMileStoneId}
            onChange={handleInputChange}
            error={errors.apiMileStoneId}
            required={false}
            name="apiMileStoneId"
          />
        </Col>
        <Col md={6}>
           <FormField
            label="API Allow Direct Signoff?"
            isReactSelect={true}
            isMulti={false}
            options={YesNoOptions}
            // value={formData.integrationTypeId}
            value={getOptionFromValue(
              YesNoOptions,
              formData?.apiAllowDirectSignoff
            )}
            onChange={handleInputChange}
            error={errors.apiAllowDirectSignoff}
            name="apiAllowDirectSignoff"
            isMenuPlacement="top"
          />
        </Col>
      </Row>

      {/* TODO: Need to add tags, EDI/TRACK ID
       * length to the description field & contact field
       */}
    </div>
  );
};

const ProjectModal = ({ show, handleClose, onSubmit,loader,title,metaData, isEditForm }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const {handlers} = useProjectFilter();
  const [submitting, setSubmitting] = useState(false);
  const {createProjectSetupsRequest,updateProjectsSetupRequest,isProjectsSetupsEditLoading,isProjectsSetupsCreateLoading,projectSetupsByIdData,isProjectsSetupsByIdLoading} = useProjectContext();
  const productData = projectSetupsByIdData;
  const [formData, setFormData] = useState({
  // Product Details
  productId: isEditForm ? productData?.id : "",                 // required | string
  parentId: isEditForm ? productData?.parentId :null,                // string | null
  name: isEditForm ? productData?.name : "",                      // required | string
  hoProductName: isEditForm ? productData?.hoName :null,           // string | null
  shortName: isEditForm ? productData?.shortName : null,               // string | null
  order: isEditForm ? productData?.order : null,                   // required | number
  colorCode: isEditForm ? productData?.colorName : null,               // string | null

  // EDI Configuration
  isEdi: isEditForm ? productData?.edi : "",                     // required | "Y" / "N"
  ediProjectTeam: isEditForm ? productData?.ediTeam : null,          // number | null
  ediProjectDuration: isEditForm ? productData?.ediDuration : null,      // number | null
  ediProjectStartDelay: isEditForm ? productData?.ediStartDelay : null,    // number | null
  // ediProjectRoadmapStatusId: null, // number | null

  // API Configuration
  isApi: isEditForm ? productData?.api : "",                     // required | "Y" / "N"
  apiMessage: isEditForm ? productData?.apiMessage : null,              // string | null
  apiProjectLead: isEditForm ? productData?.apiProjectLead : null,          // number | null
  apiProjectDuration: isEditForm ? productData?.apiProjectDuration : null,      // number | null
  apiProjectStartDelay: isEditForm ? productData?.apiStartDelay : null,    // number | null
  apiWorkLoadId: isEditForm ? productData?.apiWorkloadId : null,           // number | null
  apiMileStoneId: isEditForm ? productData?.apiMilestoneId : null,          // number | null
  apiAllowDirectSignoff: isEditForm ? productData?.apiAllowDirectSignoff : null,   // string | null ("Y"/"N")

  // Meta
  userId: getUserId()         // required | number
  });
  

  const PRODUCT_FORM_SCHEMA = {
  // Product Details
  productId: "id",
  parentId: "parentId",
  name: "name",
  hoProductName: "hoName",
  shortName: "shortName",
  order: "order",
  colorCode: "colorName",

  // EDI Configuration
  isEdi: "edi",
  ediProjectTeam: "ediTeam",
  ediProjectDuration: "ediDuration",
  ediProjectStartDelay: "ediStartDelay",

  // API Configuration
  isApi: "api",
  apiMessage: "apiMessage",
  apiProjectLead: "apiProjectLead",
  apiProjectDuration: "apiProjectDuration",
  apiProjectStartDelay: "apiStartDelay",
  apiWorkLoadId: "apiWorkloadId",
  apiMileStoneId: "apiMilestoneId",
  apiAllowDirectSignoff: "apiAllowDirectSignoff",
};








  const normalizePayload = (data) => {
  if (data.isApi !== "Y") {
    return {
      ...data,
      apiMessage: null,
      apiProjectLead: null,
      apiProjectDuration: null,
      apiProjectStartDelay: null,
      apiWorkLoadId: null,
      apiMileStoneId: null,
      apiAllowDirectSignoff: null,
    };
  }
  return data;
};

  const [errors, setErrors] = useState({});

  // Reset form when modal is closed or opened
  // useEffect(() => {
  //   if (!show) {
  //     setTimeout(() => {
  //       setCurrentStep(1);
  //       setFormData({
  //         channelId: "",
  //         projectTypeId: "",
  //         title: null,
  //         channelTypeId: "",
  //         partnerId: null,
  //         platformId: null,
  //         product: "",
  //         messageTypeId: "",
  //         integrationTypeId: "",
  //         shipcompCode: "",
  //         region: "",
  //         sourceId: null,
  //         workloadId: "",
  //         priorityId: "",
  //         projectLead: "",
  //         // Step Two
  //         requestedDate: "",
  //         validatedDate: "",
  //         estimatedStartDate: "",
  //         estimatedEndDate: "",
  //         customerContact: "",
  //         description: "",
  //         itRequestReference: "",
  //       });
  //       setErrors({});
  //     }, 300);
  //   }
  // }, [show]);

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
    // if (errors[field]) {
    //   setErrors((prev) => ({ ...prev, [field]: "" }));
    // }
  };

  const handleChange = (field,value)=>{
   
        let formattedValue;
 console.log("field",field,value,formData[field]);
    if (Array.isArray(value)) {
      // Convert array of {label, value} objects to comma-separated string
      formattedValue = value.map((item) => item.value).join(",");
    } else {
      formattedValue = value?.value || value;
    }

    setFormData((prev) => ({ ...prev, [field]: formattedValue }));
  }

  const handleSearchInputChange = (field, value) => {
    handlers.debouceProjectListSearchFilterOption(value,field)
  }

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    if (step === 1) {
      // Required fields for step 1
      if (!formData.productId?.trim()) {
        newErrors.productId = "Product ID is required";
        isValid = false;
      }

      if (!formData.name?.trim()) {
        newErrors.name = "Product Name is required";
        isValid = false;
      }

      if (!formData.order) {
        newErrors.order = "Order is required";
        isValid = false;
      }

      if (!formData.isEdi) {
        newErrors.isEdi = "EDI is required";
        isValid = false;
      }

      if (!formData.isApi) {
        newErrors.isApi = "API is required";
        isValid = false;
      }

    }

    // if (step === 2) {

    // }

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
      const payload = normalizePayload(formData);
      const formattedData = {
        ...payload,
      };
      // Call API function if provided, or use fake delay
      if (typeof onSubmit === "function") {
        await onSubmit(formattedData);
        if(isEditForm){
          updateProjectsSetupRequest("products",formData?.productId, formData, "isProjectsSetupsEditLoading",handleClose,projectSetupAPI?.projectProductListById,metaData);
        }else{
         createProjectSetupsRequest("products",{...formData},"isProjectsSetupsCreateLoading", handleClose,projectSetupAPI?.projectProductList,metaData);
        }
      } else {
        console.log("submit not running");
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

  const normalizeValue = (val) => {
  if (val === null || val === undefined) return "";
  if (Array.isArray(val)) return val.map(String).join(","); // join multi-select values
  if (typeof val === "object" && val?.value !== undefined) return String(val.value); // react-select single
  if (typeof val === "boolean") return val ? "true" : "false";
  return String(val);
};



const buildNormalizedObject = (source, schema) => {
  return Object.keys(schema).reduce((acc, formKey) => {
    const sourceKey = schema[formKey];
    acc[formKey] = normalizeValue(source?.[sourceKey]);
    return acc;
  }, {});
};

const normalizedForm = buildNormalizedObject(
  formData,
  Object.fromEntries(
    Object.keys(PRODUCT_FORM_SCHEMA).map((key) => [key, key])
  )
);

const normalizedInitial = {
  ...buildNormalizedObject(productData, PRODUCT_FORM_SCHEMA),
  userId: normalizeValue(getUserId()),
};

// build normalized form (current user edits)
// const normalizedForm = {
//   name: normalizeValue(formData.name),
//   active: normalizeValue(formData.active),
//   userId: normalizeValue(formData.userId),
// };

// build normalized initial (original data)
// const normalizedInitial = {
//   name: normalizeValue(productData?.name),
//   active: normalizeValue(productData?.status),
//   userId: normalizeValue(getUserId()),
// };
normalizedForm.userId = normalizeValue(formData?.userId);

useEffect(()=>{
  console.log("projectSetupsByIdData",projectSetupsByIdData);
  setFormData({
  // Product Details
  productId: isEditForm ? productData?.id : "",                 // required | string
  parentId: isEditForm ? productData?.parentId :null,                // string | null
  name: isEditForm ? productData?.name : "",                      // required | string
  hoProductName: isEditForm ? productData?.hoName :null,           // string | null
  shortName: isEditForm ? productData?.shortName : null,               // string | null
  order: isEditForm ? productData?.order : null,                   // required | number
  colorCode: isEditForm ? productData?.colorName : null,               // string | null

  // EDI Configuration
  isEdi: isEditForm ? productData?.edi : "",                     // required | "Y" / "N"
  ediProjectTeam: isEditForm ? productData?.ediTeam : null,          // number | null
  ediProjectDuration: isEditForm ? productData?.ediDuration : null,      // number | null
  ediProjectStartDelay: isEditForm ? productData?.ediStartDelay : null,    // number | null
  // ediProjectRoadmapStatusId: null, // number | null

  // API Configuration
  isApi: isEditForm ? productData?.api : "",                     // required | "Y" / "N"
  apiMessage: isEditForm ? productData?.apiMessage : null,              // string | null
  apiProjectLead: isEditForm ? productData?.apiProjectLead : null,          // number | null
  apiProjectDuration: isEditForm ? productData?.apiProjectDuration : null,      // number | null
  apiProjectStartDelay: isEditForm ? productData?.apiStartDelay : null,    // number | null
  apiWorkLoadId: isEditForm ? productData?.apiWorkloadId : null,           // number | null
  apiMileStoneId: isEditForm ? productData?.apiMilestoneId : null,          // number | null
  apiAllowDirectSignoff: isEditForm ? productData?.apiAllowDirectSignoff : null,   // string | null ("Y"/"N")

  // Meta
  userId: getUserId()         // required | number
  })
},[projectSetupsByIdData])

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
      <CustomModalTitle title={title} redirectFun={handleClose} />

      <CustomModalBody>
         { formData?.isApi === "Y"  && (

        <Row className="mb-5">
          <div className="steps steps-counter steps-lime steps-animated">
            <span
              href="#"
              className={`step-item ${currentStep === 1 ? "active" : ""}`}
            >
              <label className="new-form">Setup Details 1</label>
            </span>
            <span
              href="#"
              className={`step-item ${currentStep === 2 ? "active" : ""}`}
            >
              <label className="new-form">Setup Details 2</label>
            </span>
          </div>
        </Row>
        )}
        {/* Form global error */}
        {errors._form && (
          <div className="alert alert-danger" role="alert">
            {errors._form}
          </div>
        )}

        <Form noValidate onSubmit={handleSubmit}>
          {isProjectsSetupsByIdLoading && isEditForm ? (
              <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
    <Spinner
      animation="border"
      size="xl"
      role="status"
      aria-hidden="true"
    />
  </div>
          ):(
          currentStep === 1 && (
            <StepOne
              formData={formData}
              handleInputChange={handleInputChange}
              handleSearchInputChange={handleSearchInputChange}
              errors={errors}
            />
          )
          )}

          {(currentStep === 2 && formData?.isApi === "Y") && (
            <StepTwo
              formData={formData}
              handleInputChange={handleInputChange}
              errors={errors}
              handleChange={handleChange}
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

        {currentStep < 2 && formData?.isApi === "Y" ? (
          <Button variant="danger" onClick={nextStep}>
            Next
          </Button>
        ) : (
          <Button variant="danger" onClick={handleSubmit}
          disabled={isEditForm && isEqual(normalizedForm,normalizedInitial)}>
            {
             isProjectsSetupsCreateLoading 
             || (isEditForm && isProjectsSetupsEditLoading)
            ? (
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

const NewProjectProductFormSetup = ({ showModal, handleClose, productData = {}, metaData = {}, isEditForm = false, title,onSubmit }) => {
  // Example Usage Component
  const navigate = useNavigate();
  const { createNewOnboardingRequest,setColor,isNewProjectsRequestLoading,newProjectRequestId,projectSetupsByIdData } = useProjectContext();
  //   const [showModal, setShowModal] = useState(false);
  const handleSubmit = async (data) => {
    // Example API call
    // await api.projects.create(data);
    console.log("form data",data);
    // createNewOnboardingRequest(data);

  };

  const handleCloses = () => {
    // setShowModal(false);
    navigate("/v2/projects");
  };

  useEffect(()=>{
    if(setColor === "green"){
      // handleClose();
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
        title={title}
        isEditForm={isEditForm}
        productData={productData}
      />
    </div>
  );
};
export default NewProjectProductFormSetup