import { Row,Col,Form, Button,Spinner } from "react-bootstrap";
import { CustomDateInput,CustomInput,CustomSelect } from "./FormFields"; 
import { getCurrentDate } from "../../utils/formatedDates";
import {
  DropdownIndicatorCustoms,
} from "../../utils/reactSelectCustoms";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";

const DynamicEditFormOld = ({handleSubmit, fields, formData, handleObjChange }) => {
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
  const rowFieldCounts = [2, 2, 2, 2,2];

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
      width: "100%",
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
const DynamicEditForm = ({ handleSubmit, fields, formData, handleObjChange }) => {
  const { isLoading } = useEnrichmentContext();

  // Utility function to group fields into specified row lengths
  const groupFieldsByRowCount = (fields, rowFieldCounts) => {
    const grouped = [];
    let group = [];

    fields.forEach((field, index) => {
      group.push(field);
      const currentRowLimit = rowFieldCounts[grouped.length] || 2;
      const isLastField = index === fields.length - 1;

      if (group.length === currentRowLimit || isLastField) {
        grouped.push(group);
        group = [];
      }
    });

    return grouped;
  };

  const rowFieldCounts = [2, 2, 2, 2, 2]; // Custom grouping structure
  const groupedFields = groupFieldsByRowCount(fields, rowFieldCounts);

  const customStyles = {
    control: (provided) => ({
      ...provided,
      height: "30px",
      width: "100%",
      color: "blue",
    }),
    indicatorSeparator: () => ({ display: "none" }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px",
    }),
  };

  const renderFormField = (field) => {
    if (field.placeHolder === "string" && field.editable) {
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
      return (
        <CustomSelect
          field={field}
          handleObjChange={handleObjChange}
          customStyles={customStyles}
          DropdownIndicatorCustoms={DropdownIndicatorCustoms}
        />
      );
    } else if (!field.editable) {
      return (
        <CustomInput
          field={field}
          formData={formData}
          handleObjChange={handleObjChange}
        />
      );
    }
    return null;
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
              <Form>{renderFormField(field)}</Form>
            </Col>
          ))}
        </Row>
      ))}

      <div className="d-flex mt-4 justify-content-center">
        <Button type="button" onClick={handleSubmit}>
          <span className="px-2">Submit</span>
          {isLoading && <Spinner animation="border" />}
        </Button>
      </div>
    </div>
  );
};


export default DynamicEditForm
// Usage
