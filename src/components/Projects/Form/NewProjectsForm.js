import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { Modal, Button, Form, Row, Col, Spinner } from 'react-bootstrap';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
import CustomInputAsyncSelect from '../../Common/Filters/CustomInputAsyncSelect';
import CustomAsyncSelect from '../../Common/Filters/CustomAsyncSelect';
import { REDIRECTDOMAIN } from '../../../context/globalContext/redirectContext';
import FormInputField from '../../Common/FormFields/FormInputField';
import {usePartnerContext} from '../../../context/partnerContext/partnerContext';
import { PartnerFormField } from '../../Common/FormFields';
import CustomDropdown from '../../Common/Dropdown/CustomDropdown';
import CustomDateInputCustOnboard from '../../Common/FormFields/CustomDateInputCustOnboard';
import CustomCountrySelect from '../../Common/FormFields/CustomCountrySelect';
import { toast } from 'react-toastify';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';


const currentDomain = REDIRECTDOMAIN;
// Sample data for select options
const partnerOptions = [
  { value: 'partner1', label: 'Partner 1' },
  { value: 'partner2', label: 'Partner 2' },
  { value: 'partner3', label: 'Partner 3' },
];

const platformOptions = [
  { value: 'platform1', label: 'Platform 1' },
  { value: 'platform2', label: 'Platform 2' },
  { value: 'platform3', label: 'Platform 3' },
];

const channelOptions = [
  { value: 'platform', label: 'PLATFORM' },
  { value: 'direct', label: 'DIRECT' },
  { value: 'edi', label: 'EDI' },
];

const typeOptions = [
  { value: 'new_deployment', label: 'NEW DEPLOYMENT' },
  { value: 'upgrade', label: 'UPGRADE' },
  { value: 'migration', label: 'MIGRATION' },
];

const channelTypeOptions = [
  { value: 'type1', label: 'Type 1' },
  { value: 'type2', label: 'Type 2' },
  { value: 'type3', label: 'Type 3' },
];

const integrationTypeOptions = [
  { value: 'api', label: 'API' },
  { value: 'file', label: 'File' },
  { value: 'direct', label: 'Direct' },
];

const regionOptions = [
  { value: 'na', label: 'North America' },
  { value: 'emea', label: 'EMEA' },
  { value: 'apac', label: 'APAC' },
];

const priorityOptions = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

// Custom form field component with validation
const FormField = ({ 
  label, 
  type, 
  placeholder, 
  value, 
  onChange, 
  options, 
  as, 
  isReactSelect, 
  error,
  required = false,
  disabled = false,
  name
}) => {
  const handleChange = (e) => {
    const val = e.target?.value !== undefined ? e.target.value : e;
    onChange(name, val);
  };

  const renderError = () => {
    if (!error) return null;
    return <Form.Control.Feedback type="invalid" className="d-block">{error}</Form.Control.Feedback>;
  };

  if (isReactSelect) {
    return (
      <Form.Group className="mb-3">
        <Form.Label>{label}{required && <span className="text-danger">*</span>}</Form.Label>
        <Select
          options={options}
          value={value}
          onChange={(option) => onChange(name, option)}
          className={`basic-single ${error ? 'is-invalid' : ''}`}
          classNamePrefix="select"
          placeholder={`Select ${label}`}
          isDisabled={disabled}
          isClearable
        />
        {renderError()}
      </Form.Group>
    );
  }

  if (type === 'select') {
    return (
      <Form.Group className="mb-3">
        <Form.Label>{label}{required && <span className="text-danger">*</span>}</Form.Label>
        <Form.Select 
          value={value || ''}
          onChange={handleChange}
          isInvalid={!!error}
          disabled={disabled}
          className='form-inputbox'
        >
          <option value="">{`Select ${label}`}</option>
          {options?.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </Form.Select>
        {renderError()}
      </Form.Group>
    );
  }

  return (
    <Form.Group className="mb-3">
      <Form.Label>{label}{required && <span className="text-danger">*</span>}</Form.Label>
      <Form.Control
        className='form-inputbox'
        type={type}
        as={as}
        placeholder={placeholder}
        value={value || ''}
        onChange={handleChange}
        isInvalid={!!error}
        disabled={disabled}
        rows={as === 'textarea' ? 3 : undefined}
      />
      {renderError()}
    </Form.Group>
  );
};

const StepOne = ({ formData, handleInputChange, errors }) => {
  return (
    <div>
      <Row>
        <Col md={4}>
          <FormField 
            label="Channel" 
            type="select" 
            options={channelOptions}
            value={formData.channel}
            onChange={handleInputChange}
            error={errors.channel}
            required
            name="channel"
          />
        </Col>
        <Col md={4}>
          <FormField 
            label="Type" 
            type="select" 
            options={typeOptions}
            value={formData.type}
            onChange={handleInputChange}
            error={errors.type}
            required
            name="type"
          />
        </Col>
      <Col md={4}>
       <FormField 
        label="Title" 
        type="text" 
        placeholder="Enter project title"
        value={formData.title}
        onChange={handleInputChange}
        error={errors.title}
        required
        name="title"
      /> 
        </Col>
      </Row>
      
      
      
      <Row>
        <Col md={4}>
          <FormField 
            label="Channel Type" 
            type="select" 
            options={channelTypeOptions}
            value={formData.channelType}
            onChange={handleInputChange}
            error={errors.channelType}
            name="channelType"
          />
        </Col>
        <Col md={4}>
          <FormField 
            label="Partner" 
            isReactSelect
            options={partnerOptions}
            value={formData.partner}
            onChange={handleInputChange}
            error={errors.partner}
            required
            name="partner"
          />
        </Col>
    <Col md={4}>
    <FormField 
        label="Platform" 
        isReactSelect
        options={platformOptions}
        value={formData.platform}
        onChange={handleInputChange}
        error={errors.platform}
        required
        name="platform"
      />
        </Col>
      </Row>
      
  
      
      <Row>
        <Col md={4}>
          <FormField 
            label="Product" 
            type="text" 
            placeholder="Enter product"
            value={formData.product}
            onChange={handleInputChange}
            error={errors.product}
            name="product"
          />
        </Col>
        <Col md={4}>
          <FormField 
            label="Integration Type" 
            type="select" 
            options={integrationTypeOptions}
            value={formData.integrationType}
            onChange={handleInputChange}
            error={errors.integrationType}
            name="integrationType"
          />
        </Col>
        <Col md={4}>
     <FormField 
        label="Message" 
        type="text" 
        placeholder="Enter message"
        value={formData.message}
        onChange={handleInputChange}
        error={errors.message}
        name="message"
      />
        </Col>
      </Row>
      
 
      
      <Row>
        <Col md={4}>
          <FormField 
            label="Carrier" 
            type="text" 
            placeholder="Enter carrier"
            value={formData.carrier}
            onChange={handleInputChange}
            error={errors.carrier}
            name="carrier"
          />
        </Col>
        <Col md={4}>
          <FormField 
            label="Region" 
            type="select" 
            options={regionOptions}
            value={formData.region}
            onChange={handleInputChange}
            error={errors.region}
            required
            name="region"
          />
        </Col>
        <Col md={4}>
        <FormField 
        label="Source ID" 
        type="text" 
        placeholder="Enter source ID"
        value={formData.sourceId}
        onChange={handleInputChange}
        error={errors.sourceId}
        name="sourceId"
        />
        </Col>
      </Row>
      
    </div>
  );
};

const StepTwo = ({ formData, handleInputChange, errors }) => {
  return (
    <div>
      <Row>
        <Col md={6}>
          <FormField 
            label="Requested On" 
            type="date" 
            value={formData.requestedOn}
            onChange={handleInputChange}
            error={errors.requestedOn}
            required
            name="requestedOn"
          />
        </Col>
        <Col md={6}>
          <FormField 
            label="Validated On" 
            type="date" 
            value={formData.validatedOn}
            onChange={handleInputChange}
            error={errors.validatedOn}
            name="validatedOn"
          />
        </Col>
      </Row>
      
      <FormField 
        label="Priority" 
        type="select" 
        options={priorityOptions}
        value={formData.priority}
        onChange={handleInputChange}
        error={errors.priority}
        required
        name="priority"
      />
      
      <Row>
        <Col md={6}>
          <FormField 
            label="Start Date" 
            type="date" 
            value={formData.startDate}
            onChange={handleInputChange}
            error={errors.startDate}
            required
            name="startDate"
          />
        </Col>
        <Col md={6}>
          <FormField 
            label="End Date" 
            type="date" 
            value={formData.endDate}
            onChange={handleInputChange}
            error={errors.endDate}
            required
            name="endDate"
          />
        </Col>
      </Row>
      
      <FormField 
        label="Project Lead" 
        type="text" 
        placeholder="Enter project lead"
        value={formData.projectLead}
        onChange={handleInputChange}
        error={errors.projectLead}
        required
        name="projectLead"
      />
      
      <Row>
        <Col md={6}>
          <FormField 
            label="Workload" 
            type="text" 
            placeholder="Enter workload (hours)"
            value={formData.workload}
            onChange={handleInputChange}
            error={errors.workload}
            name="workload"
          />
        </Col>
        <Col md={6}>
          <FormField 
            label="Customer Contact" 
            type="text" 
            placeholder="Enter customer contact"
            value={formData.customerContact}
            onChange={handleInputChange}
            error={errors.customerContact}
            required
            name="customerContact"
          />
        </Col>
      </Row>
      
      <FormField 
        label="Description" 
        as="textarea" 
        placeholder="Enter project description"
        value={formData.description}
        onChange={handleInputChange}
        error={errors.description}
        required
        name="description"
      />
    </div>
  );
};

const ProjectModal = ({ show, handleClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step One
    channel: '',
    type: '',
    title: '',
    channelType: '',
    partner: null,
    platform: null,
    product: '',
    message: '',
    integrationType: '',
    carrier: '',
    region: '',
    sourceId: '',
    // Step Two
    requestedOn: '',
    validatedOn: '',
    priority: '',
    startDate: '',
    endDate: '',
    projectLead: '',
    workload: '',
    customerContact: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  // Reset form when modal is closed or opened
  useEffect(() => {
    if (!show) {
      setTimeout(() => {
        setCurrentStep(1);
        setFormData({
          channel: '',
          type: '',
          title: '',
          channelType: '',
          partner: null,
          platform: null,
          product: '',
          message: '',
          integrationType: '',
          carrier: '',
          region: '',
          sourceId: '',
          requestedOn: '',
          validatedOn: '',
          priority: '',
          startDate: '',
          endDate: '',
          projectLead: '',
          workload: '',
          customerContact: '',
          description: ''
        });
        setErrors({});
      }, 300);
    }
  }, [show]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when it changes
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    if (step === 1) {
      // Required fields for step 1
      if (!formData.channel) {
        newErrors.channel = 'Channel is required';
        isValid = false;
      }
      
      if (!formData.type) {
        newErrors.type = 'Type is required';
        isValid = false;
      }
      
      if (!formData.title?.trim()) {
        newErrors.title = 'Title is required';
        isValid = false;
      }
      
      if (!formData.partner) {
        newErrors.partner = 'Partner is required';
        isValid = false;
      }
      
      if (!formData.platform) {
        newErrors.platform = 'Platform is required';
        isValid = false;
      }
      
      if (!formData.region) {
        newErrors.region = 'Region is required';
        isValid = false;
      }
    }
    
    if (step === 2) {
      // Required fields for step 2
      if (!formData.requestedOn) {
        newErrors.requestedOn = 'Requested On date is required';
        isValid = false;
      }
      
      if (!formData.priority) {
        newErrors.priority = 'Priority is required';
        isValid = false;
      }
      
      if (!formData.startDate) {
        newErrors.startDate = 'Start Date is required';
        isValid = false;
      }
      
      if (!formData.endDate) {
        newErrors.endDate = 'End Date is required';
        isValid = false;
      }
      
      // Compare start and end dates
      if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
        newErrors.endDate = 'End Date must be after Start Date';
        isValid = false;
      }
      
      if (!formData.projectLead?.trim()) {
        newErrors.projectLead = 'Project Lead is required';
        isValid = false;
      }
      
      if (!formData.customerContact?.trim()) {
        newErrors.customerContact = 'Customer Contact is required';
        isValid = false;
      }
      
      if (!formData.description?.trim()) {
        newErrors.description = 'Description is required';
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
    
    setSubmitting(true);
    
    try {
      // Prepare data for submission
      const formattedData = {
        ...formData,
        partner: formData.partner?.value,
        platform: formData.platform?.value
      };
      
      // Call API function if provided, or use fake delay
      if (typeof onSubmit === 'function') {
        await onSubmit(formattedData);
      } else {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Form submitted successfully:', formattedData);
      }
      
      // Close modal after successful submission
      handleClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show generic error or handle specific API errors
      setErrors(prev => ({
        ...prev,
        _form: 'Failed to create project. Please try again.'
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
            disabled={submitting}
          >
            Back
          </Button>
        )}
        
        {currentStep < 2 ? (
          <Button 
            variant="danger" 
            onClick={nextStep}
          >
            Next
          </Button>
        ) : (
          <Button 
            variant="danger" 
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                <span className="ms-2">Submitting...</span>
              </>
            ) : 'Submit'}
          </Button>
        )}
      </Modal.Footer>
    </CustomModal>
  );
};

const NewProjectsForm = ({showModal,setShowModal,onSubmit}) => {
// Example Usage Component
//   const [showModal, setShowModal] = useState(false);
  const handleSubmit = async (data) => {
    // Example API call
    // await api.projects.create(data);
    console.log('Project created successfully:', data);
    alert('Project created successfully!');
  };
  
  return (
    <div className="container mt-5">
      <ProjectModal 
        show={showModal} 
        handleClose={() => setShowModal(false)} 
        onSubmit={handleSubmit}
      />
    </div>
  );

}

export default NewProjectsForm