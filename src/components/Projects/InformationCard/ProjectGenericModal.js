import React from 'react';
import { Modal, Button, Form, Row, Col, Spinner, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { IconCloud, IconClock, IconBan, IconSwitchHorizontal,IconSunFilled, IconCloudFilled, IconCloudRain, IconCloudBolt } from '@tabler/icons-react';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
import { getCurrentDate } from '../../../utils/formatedDates';
import Select from "react-select";
import { useProjectContext } from '../../../context/projectContext/projectContext';
const ProjectGenericModal = ({ show, handleClose, action, formData, handleInputChange, handleSelect, handleSubmit,loader=false }) => {
const {projectFilterMilestone} = useProjectContext();
  const responsiblePartyOptions = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "I", label: "IT" },
  ]
      const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "20px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
      color:"#04246a"
    }),
  };

  const renderWeatherFieldOld = ({handleSelect,formData})=>{
    return(
      <Form.Group className="mb-3" aria-required>
              <Row className="g-2">
                <Col xs={3} className="text-center">
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{"Sunny"}</Tooltip>}
            >
                  <div className={`p-2 border rounded ${formData.weatherType === 'sunny' ? 'border-primary' : ''}`} onClick={() => handleSelect('weatherType', 'Sunny')}>
                    <div className="bg-light-green-200 p-2 rounded position-relative">
                      <div className="cloud-icon mx-auto">
                        <IconSunFilled size={55}/>
                      </div>
                    </div>
                    <Form.Check type="radio" name="weatherType" checked={formData.weatherType === 'Sunny'} onChange={() => handleSelect('weatherType', 'Sunny')} />
                  </div>
            </OverlayTrigger>
                </Col>
                <Col xs={3} className="text-center">
                <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{"Cloudy"}</Tooltip>}
            >

                  <div className={`p-2 border rounded ${formData.weatherType === 'Cloudy' ? 'border-primary' : ''}`} onClick={() => handleSelect('weatherType', 'Cloudy')}>
                    <div className="bg-yellow-100 p-2 rounded">
                      <div className="cloud-icon mx-auto"><IconCloud size={55}/></div>
                    </div>
                    <Form.Check type="radio" name="weatherType" checked={formData.weatherType === 'Cloudy'} onChange={() => handleSelect('weatherType', 'Cloudy')} />
                  </div>
            </OverlayTrigger>
                </Col>
                <Col xs={3} className="text-center">
                <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{"Rainy"}</Tooltip>}
            >

                  <div className={`p-2 border rounded ${formData.weatherType === 'Rainy' ? 'border-primary' : ''}`} onClick={() => handleSelect('weatherType', 'Rainy')}>
                    <div className="bg-yellow-100 p-2 rounded">
                      <div className="rainy-icon mx-auto"><IconCloudRain size={55}/></div>
                    </div>
                    <Form.Check type="radio" name="weatherType" checked={formData.weatherType === 'Rainy'} onChange={() => handleSelect('weatherType', 'Rainy')} />
                  </div>
            </OverlayTrigger>
                </Col>
                <Col xs={3} className="text-center">
                <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{"Stormy"}</Tooltip>}
            >

                  <div className={`p-2 border rounded ${formData.weatherType === 'Stormy' ? 'border-primary' : ''}`} onClick={() => handleSelect('weatherType', 'Stormy')}>
                    <div className="bg-yellow-100 p-2 rounded">
                      <div className="stormy-icon mx-auto"><IconCloudBolt size={55}/></div>
                    </div>
                    <Form.Check type="radio" name="weatherType" checked={formData.weatherType === 'Stormy'} onChange={() => handleSelect('weatherType', 'Stormy')} />
                  </div>
            </OverlayTrigger>
                </Col>
                {/* Additional weather options can go here */}
              </Row>
      </Form.Group>
    )
  }
  const renderWeatherField = ({ handleSelect, formData }) => {
  return (
    <Form.Group className="mb-3" aria-required>
      <Row className="g-2">

        {/* Sunny */}
        <Col xs={3} className="text-center">
          <OverlayTrigger placement="top" overlay={<Tooltip>Sunny</Tooltip>}>
            <div
              className={`p-2 border rounded ${formData.weatherType === 'Sunny' ? 'border-primary' : ''}`}
              onClick={() => handleSelect('weatherType', 'Sunny')}
              style={{ cursor: 'pointer' }}
            >
              <div className="p-2 rounded position-relative bg-light">
                <div className="cloud-icon mx-auto">
                  <IconSunFilled size={55} color="#facc15" />
                </div>
              </div>
              <Form.Check
                type="radio"
                name="weatherType"
                checked={formData.weatherType === 'Sunny'}
                onChange={() => handleSelect('weatherType', 'Sunny')}
              />
            </div>
          </OverlayTrigger>
        </Col>

        {/* Cloudy */}
        <Col xs={3} className="text-center">
          <OverlayTrigger placement="top" overlay={<Tooltip>Cloudy</Tooltip>}>
            <div
              className={`p-2 border rounded ${formData.weatherType === 'Cloudy' ? 'border-primary' : ''}`}
              onClick={() => handleSelect('weatherType', 'Cloudy')}
              style={{ cursor: 'pointer' }}
            >
              <div className="p-2 rounded position-relative bg-light">
                <div className="cloud-icon mx-auto">
                  <IconCloud size={55} color="#60a5fa" />
                </div>
              </div>
              <Form.Check
                type="radio"
                name="weatherType"
                checked={formData.weatherType === 'Cloudy'}
                onChange={() => handleSelect('weatherType', 'Cloudy')}
              />
            </div>
          </OverlayTrigger>
        </Col>

        {/* Rainy */}
        <Col xs={3} className="text-center">
          <OverlayTrigger placement="top" overlay={<Tooltip>Rainy</Tooltip>}>
            <div
              className={`p-2 border rounded ${formData.weatherType === 'Rainy' ? 'border-primary' : ''}`}
              onClick={() => handleSelect('weatherType', 'Rainy')}
              style={{ cursor: 'pointer' }}
            >
              <div className="p-2 rounded position-relative bg-light">
                <div className="rainy-icon mx-auto">
                  <IconCloudRain size={55} color="#3b82f6" />
                </div>
              </div>
              <Form.Check
                type="radio"
                name="weatherType"
                checked={formData.weatherType === 'Rainy'}
                onChange={() => handleSelect('weatherType', 'Rainy')}
              />
            </div>
          </OverlayTrigger>
        </Col>

        {/* Stormy */}
        <Col xs={3} className="text-center">
          <OverlayTrigger placement="top" overlay={<Tooltip>Stormy</Tooltip>}>
            <div
              className={`p-2 border rounded ${formData.weatherType === 'Stormy' ? 'border-primary' : ''}`}
              onClick={() => handleSelect('weatherType', 'Stormy')}
              style={{ cursor: 'pointer' }}
            >
              <div className="p-2 rounded position-relative bg-light">
                <div className="stormy-icon mx-auto">
                  <IconCloudBolt size={55} color="#ef4444" />
                </div>
              </div>
              <Form.Check
                type="radio"
                name="weatherType"
                checked={formData.weatherType === 'Stormy'}
                onChange={() => handleSelect('weatherType', 'Stormy')}
              />
            </div>
          </OverlayTrigger>
        </Col>

      </Row>
    </Form.Group>
  );
};



  const renderEffectiveDateField = ({handleInputChange,formData,title="Effective Date"})=>{
    return(
       <Form.Group className="mb-3">
              <Form.Label>{title}<span className="text-danger">&nbsp;*</span></Form.Label>
              <Form.Control
                type="date"
                name="effectiveDate"
                value={formData.effectiveDate}
                onChange={handleInputChange}
                max={getCurrentDate()}
                 onClick={(e) => e.target.showPicker && e.target.showPicker()}
                 required
              />
        </Form.Group>
    )
  }
  const renderReasonField = ({title,handleInputChange,formData})=>{
    return(
       <Form.Group className="mb-3">
              <Form.Label>{title} Reason<span className="text-danger">*</span></Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                placeholder={`Enter short details on the cause of ${action}`}
              />
              {action==="delay" && <>
              <i>Enter short details on the cause of delay</i>
              </>}
            </Form.Group>
    )
  }
  const renderResponsibleParty = ({handleInputChange,formData,handleSelect})=>{
    return(
         <>
            <Form.Group className="mb-3">
              <Form.Label>Responsible Party <span className="text-danger">*</span></Form.Label>
              <Select
              options={responsiblePartyOptions}
              onChange={(e)=>handleSelect("responsibleParty",e?.value)}
              styles={customStyles}
              isSearchable
              isClearable
              required
              id={"responsibleParty"}
              />
            </Form.Group>
          </>
    )
  }
    const renderMilestoneField = ({handleSelect})=>{
    const milestoneOptions = projectFilterMilestone?.map(m => ({
  label: m.name,
  value: m.id
}));
    return(
         <>
            <Form.Group className="mb-3">
              <Form.Label>New Milestone <span className="text-danger">&nbsp;*</span></Form.Label>
              <Select
              options={milestoneOptions}
              onChange={(e)=>handleSelect("milestone",e?.value)}
              styles={customStyles}
              isSearchable
              isClearable
              required
              id={"milestone"}
              />
            </Form.Group>
          </>
    )
  }
  const renderFormFields = () => {
    switch(action) {
      case 'delay':
        return (
          <>
            {renderResponsibleParty({handleInputChange,handleSelect,formData})}
            {renderReasonField({handleInputChange,formData})}
            {renderWeatherField({handleSelect,formData})}
            {renderEffectiveDateField({handleInputChange,formData})}
          </>
        );
      case 'removedelay':
        return(
          <>
            {renderEffectiveDateField({handleInputChange,formData})}
          </>
        )
      case 'milestone':
        return (
          <>
            {renderMilestoneField({handleSelect})} 

            <Form.Group className="mb-3">
              {renderEffectiveDateField({handleInputChange,formData,title:"Start Date"})}
            </Form.Group>
          </>
        );
      case 'weather':
        return (
          <Form.Group className="mb-3">
            {/* {renderReasonField({title:"Change Reason",handleInputChange,formData})} */}
            <Form.Label>Choose Weather<span className="text-danger">&nbsp;*</span></Form.Label>
            {renderWeatherField({handleSelect,formData})}
            {renderEffectiveDateField({handleInputChange,formData})}
          </Form.Group>
        );
      case 'blocked':
        return (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Reason for Blocking</Form.Label>
              <Form.Control as="textarea" rows={3} name="blockReason" value={formData.blockReason} onChange={handleInputChange} />
            </Form.Group>
          </>
        );
      default:
        return null;
    }
  };

  


  return (
    <CustomModal show={show} onHide={handleClose} backdrop="static" keyboard={false} centered >
        <CustomModalTitle title={action === 'delay' ? 'Mark as Delayed' : action === "removedelay" ? "Remove Delay" :action === 'milestone' ? 'Switch Milestone' : 'Change Weather'} redirectFun={handleClose}/>
        {/* <Button variant="link" className="close-button" onClick={handleClose}>
          ×
        </Button> */}
      <CustomModalBody>
        <Form>{renderFormFields()}</Form>
      </CustomModalBody>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
       
        <Button variant="primary" onClick={handleSubmit} className="d-flex align-items-center justify-content-center" style={{ minWidth: "120px" }}>
  {loader ? (
    <>
      <span className="px-2">Confirm</span>
      <Spinner size="sm" animation="border" />
    </>
  ) : (
    <span>Confirm</span>
  )}
</Button>

      </Modal.Footer>
    </CustomModal>
  );
};

export default ProjectGenericModal;
