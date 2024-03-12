import { Row,Col,Form, Button,Spinner } from "react-bootstrap";
import { CustomDateInput,CustomInput,CustomSelect } from "./FormFields"; 
import { getCurrentDate } from "../../utils/formatedDates";
import {
  DropdownIndicatorCustoms,
} from "../../utils/reactSelectCustoms";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";

const DynamicEditForm = ({handleSubmit, fields, formData, handleObjChange }) => {
  const {loaScopeFilterOption,isLoading} = useEnrichmentContext()
  const loaScopeOptionList = [
    ...loaScopeFilterOption.map((id) => {
      return {
        value: id.id,
        label: id.name,
      };
    }),
  ];
  // Group fields into arrays of 3 [2,2,3,4]
  const groupedFields = [];
  let group = [];
  const rowFieldCounts = [2, 2, 3, 2,2];

  fields.forEach((field, index) => {
  group.push(field);
  if (group.length === rowFieldCounts[groupedFields.length] || index === fields.length - 1) {
    groupedFields.push(group);
    group = [];
  }
});

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      // borderRadius: "none"
      height: "30px",
      width: "190px",
      color: "blue"
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px", // Adjust the height of the selected value
    }),
  };


const renderFormField = (field) => {
    if (field.placeHolder === "string" && field.editable === true) {
      return (
        <CustomInput
          field={field}
          formData={formData}
          handleObjChange={handleObjChange}
        />
      );
    } else if (field.placeHolder === "date") {
      return (
       
        <CustomDateInput
          field={field}
          formData={formData}
          handleObjChange={handleObjChange}
        />
      );
    } else if (field.placeHolder === "option") {
      // const fields = { ...field, options: loaScopeOptionList };
      return (
        <CustomSelect
          field={field}
          handleObjChange={handleObjChange}
          customStyles={customStyles}
          DropdownIndicatorCustoms={DropdownIndicatorCustoms}
        />
      );
    }else if(field.editable === false){
      return(
      <CustomInput
          field={field}
          formData={formData}
          handleObjChange={handleObjChange}
        />
      )
    }
  };

  return (
    <div className="dynamic-form">
      {groupedFields.map((group, groupIndex) => (
        <Row key={groupIndex} className="mt-3">
          {group.map((field, fieldIndex) => (
            <Col key={fieldIndex}>
              <label htmlFor={field.id} className="new-form">
                {field.label}
              </label>
              {/* <Form.Control
                as="input"
                id={field.id}
                name={field.name}
                value={formData[field.name]}
                onChange={(e) => {
                  handleObjChange(field.name, e.target.value)
                }}
                placeholder={field.placeHolder}
                disabled={!field.editable || formData[field.name]}
                required
              /> */}
              <Form>
                {renderFormField(field)}
              </Form>
            </Col>
          ))}
        </Row>
      ))}

     <div className="d-flex mt-4 justify-content-center">
            <Button type='btn' onClick={handleSubmit}>
            <span className="px-2">
                  Submit
            </span>
              {isLoading ? <Spinner animation="border" /> : null}
              </Button>
        </div>
    </div>
  );
};




export default DynamicEditForm
// Usage
