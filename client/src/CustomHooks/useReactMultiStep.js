import React, { useState, useEffect } from "react";
import MultiStep from "react-multistep";
import Select from "react-select";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useRoadmapContext } from "../context/roadmapContext/roadmapContext";
import Date_Picker from "../components/Common/DatePicker";
import FeaturesDate_picker from "../components/Common/FeaturesDate_picker";

const Step1 = ({ data, handleChange }) => {
  const defaultOption = { value: "", label: "-" };
  const [selectedOption, setSelectedOption] = useState(null);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [todayDate, setTodayDate] = useState(new Date());
  const {
    projectListFilterOption,
    projectFilterType,
    projectFilterPriorites,
    projectFilterProducts,
    projectFilterChannel,
    projectFilterStatus,
    projectFilterMilestone,
    // filters
    ProjectSearchFilter,
    projectFilterPartner,
    isProjectFilterLoading,
    // test
    handleChangeFilter,
    // new filters
    createFormChannelTypeOption,
    createFormCountryListOption,
    createFormCarrierListOption,
  } = useRoadmapContext();

  const ProjectTypes = [
    defaultOption,
    ...projectFilterType.map((id) => ({
      value: id.id,
      label: id.name,
      order: id.order,
    })),
  ];
  const ProjectPartner = [
    defaultOption,
    ...projectFilterPartner.map((id) => {}),
  ];
  const ProjectPriorities = [
    defaultOption,
    ...projectFilterPriorites.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectProducts = [
    defaultOption,
    ...projectFilterProducts.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectChannel = [
    defaultOption,
    ...projectFilterChannel.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectChannelType = [
    defaultOption,
    ...createFormChannelTypeOption.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectCarrierList = [
    defaultOption,
    ...createFormCarrierListOption.map((id) => {
      return { value: id.shipcompCode, label: id.shipcompName };
    }),
  ];
  const ProjectCountryList = [
    defaultOption,
    ...createFormCountryListOption.map((id) => {
      return { value: id.countryCode, label: id.countryName };
    }),
  ];
  const ProjectStatus = [
    defaultOption,
    ...projectFilterStatus.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectMilestone = [
    defaultOption,
    ...projectFilterMilestone.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.id, label: id.name };
  });

  // const handleChanges = (newValue, type) => {
  //   handleChangeFilter({
  //     value: newValue.value,
  //     type: type.name,
  //   });
  // };

  const handleApiType = (input, meta, type) => {
    // console.log("handleApiType", input);
    setFilterType(type);
    setInputValue(input);
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
    }
  };

  useEffect(() => {
    projectListFilterOption();
  }, []);

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
  }, [inputValue, isProjectFilterLoading]);

  return (
    <Card
      style={{
        position: "relative",
        background: "white",
        padding: "2rem",
        color: "black",
        backgroundColor: "smokewhite",
        margin: "1.5rem",
        borderRadius: "20px",
      }}
    >
      <Container>
        <Row>
          <Col>Type</Col>
          <Col>Partner</Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <Select
              defaultValue={selectedOption}
              options={ProjectTypes}
              onChange={(newValue, type) => handleChange(newValue, type)}
              placeholder={"Type"}
              name="type"
            />
          </Col>
          <Col>
            <Select
              defaultValue={selectedOption}
              onChange={(newValue, type) => handleChange(newValue, type)}
              onInputChange={(newValue, meta) =>
                handleApiType(newValue, meta, "Partner")
              }
              options={suggestions}
              placeholder={"Search.."}
              name="partner"
              isClearable
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "20px" }}>
          <Col>Channel</Col>
          <Col>Channel Type</Col>
          <Col>Third Party</Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <Select
              defaultValue={defaultOption}
              onChange={(newValue, type) => handleChange(newValue, type)}
              options={ProjectChannel}
              placeholder={"Channel"}
              name={"channel"}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Channel Type"}
              name="chn type"
              options={ProjectChannelType}
            />
          </Col>
          <Col>
            {/* BUG */}
            <Select
              placeholder={"Third Party fix"}
              name="chn type"
              options={suggestions}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "20px" }}>
          <Col>Carriers</Col>
          <Col>Country</Col>
          <Col>Priority</Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <Select
              placeholder={"Carriers"}
              name="Carriers"
              options={ProjectCarrierList}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Country"}
              name="Country"
              options={ProjectCountryList}
              onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Priority"}
              name="Priority"
              options={ProjectPriorities}
              onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "20px" }}>
          <Col>Req. No</Col>
          <Col>Val. Date</Col>
          <Col>Source ID</Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Form.Control
              as="input"
              placeholder={"source Id"}
              name="input"
              defaultValue={null}
              className="form-inputbox"
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "20px" }}>
          <Col>Comments</Col>
          <Col>Customer Contact</Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <Form>
              <Form.Control
                as="textarea"
                placeholder={"comments"}
                name="textarea"
                defaultValue={null}
                className="form-textarea"
              />
            </Form>
          </Col>
          <Col>
            <Form>
              <Form.Control
                as="textarea"
                placeholder={"cust. contact"}
                name="textarea"
                defaultValue={null}
                className="form-textarea"
              />
            </Form>
          </Col>
        </Row>

        {/* <form>
        <div style={{ position: "absolute", top: ".5rem", right: ".5rem" }}>
          <input
            type="text"
            name="field1"
            value={data}
            onChange={handleChange}
            placeholder="Field 1"
          />
        </div>
    </form> */}
      </Container>
    </Card>
  );
};

const Step2 = ({ data, handleChange }) => {
  const [todayDate, setTodayDate] = useState(new Date());
  const [checkboxes, setCheckboxes] = useState({});

  const handleCheckboxChange = (value) => {
  setCheckboxes((prevCheckboxes) => ({
    ...prevCheckboxes,
    [value]: !prevCheckboxes[value],
  }));
};

const handleSelectAll = (value) => {
  const updatedCheckboxes = {};
    updatedCheckboxes[value] = true;
  setCheckboxes(updatedCheckboxes);
};

const handleDeselectAll = () => {
  setCheckboxes({});
};
const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  // Add more options as needed
];


  return (
    <Card
      style={{
        position: "relative",
        background: "white",
        padding: "2rem",
        color: "black",
        backgroundColor: "smokewhite",
        margin: "1.5rem",
        borderRadius: "20px",
      }}
    >
      <Container>
        <Row className="d-flex flex-end">
          <Col>
            <Button className="btn-info" onClick={handleSelectAll}>Select All</Button>
          </Col>
          <Col>
            <Button className="btn-info" onClick={handleDeselectAll}>De-select All</Button>
          </Col>
        </Row>
        
          <Row style={{ marginTop: "20px" }}>
          <Col>Product</Col>
          <Col>Int Type</Col>
          <Col>Project Team</Col>
          <Col>Est. Start Date</Col>
          <Col>Est. End Date</Col>
          <Col>Status</Col>
        </Row>
        <Row style={{ marginTop: "15px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input" onChange={() => handleCheckboxChange("value")}/>
            &nbsp;Vessel Schedules
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
              />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
              />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
              />
          </Col>

        </Row>
         <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp;Customer Schedules
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Pricing - Contracts - Quotations
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Pricing - Contracts - USC
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
         <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Booking Request
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Booking - Shipping Order
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Booking Confirmation
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Shipping Instructions - Request
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Shipping Instructions - Confirmation
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
          <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; VGM
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Bills of Lading - BLPDF - Copy
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Bills of Lading - BLPDF - Copy
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
          <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Tracking
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
        <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Invoices
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
         <Row style={{ marginTop: "5px" }}>
          <Col>
            <input type="checkbox" value={"vs"} name="vessel schedules" className="form-check-input"/>
            &nbsp; Arrival Notice
          </Col>
          <Col>
            <Select
              placeholder={"Int type"}
              name="integration type"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Project Team"
              options={{ value: "", label: "" }}
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <FeaturesDate_picker commentDate={todayDate} />
          </Col>
          <Col>
            <Select
              placeholder={"Project Team"}
              name="Priority"
              options={{ value: "", label: "" }}
              defaultValue={{ label: "validated", value: "la" }}
              isDisabled
              // onChange={(newValue, type) => handleChange(newValue, type)}
            />
          </Col>
        </Row>
      </Container>
      {/* <form>
        <div style={{ position: "absolute", top: ".5rem", right: ".5rem" }}>
          <input
            type="text"
            name="field2"
            value={data}
            onChange={handleChange}
            placeholder="Field 2"
          />
        </div>
      </form> */}
    </Card>
  );
};

const steps = [
  { title: "Step 1", component: <Step1 /> },
  { title: "Step 2", component: <Step2 /> },
];

const CustomButton = ({ onClick, disabled, label }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`multistepcustom-button ${disabled ? "disabled" : ""}`}
    >
      {label}
    </button>
  );
};

export const MultiStepForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({ field1: "", field2: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handlePrevious = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = () => {
    // Handle form submission logic
    console.log(formData);
  };
  const handleStepChange = (step) => {
    // console.log("step", step);
    setActiveStep(step);
  };
  const stepCustomStyle = {
    color: "black",
    width: "100%",
  };
  return (
    <div className="multistep-form">
      <MultiStep
        steps={steps}
        stepCustomStyle={stepCustomStyle}
        stepTitles={false}
        onChange={(e) => handleStepChange(e)}
        activeStep={activeStep}
        // prevButton={{title: "Prev",style:{color: 'black',backgroundColor: 'green',marginRight: "10rem",marginLeft: "10rem"},className:"btn"}}
        prevButton={{
          title: "Prev",
          style: {
            display: "inline-block",
            fontWeight: "400",
            textAlign: "center",
            whiteSpace: "nowrap",
            verticalAlign: "middle",
            userSelect: "none",
            border: "1px solid transparent",
            padding: "0.375rem 0.75rem",
            fontSize: " 1rem",
            lineHeight: " 1.5",
            borderRadius: "0.25rem",
            color: "#fff",
            backgroundColor: "#117a8b",
            borderColor: "#117a8b",
            marginLeft: "10rem",
            marginLeft: "13rem",
          },
        }}
        nextButton={{
          title: `${1 === 2 ? "Create" : "Next"}`,
          style: {
            display: "inline-block",
            fontWeight: "400",
            textAlign: "center",
            whiteSpace: "nowrap",
            verticalAlign: "middle",
            userSelect: "none",
            border: "1px solid transparent",
            padding: "0.375rem 0.75rem",
            fontSize: " 1rem",
            lineHeight: " 1.5",
            borderRadius: "0.25rem",
            color: "#fff",
            backgroundColor: "#117a8b",
            borderColor: "#117a8b",
            marginLeft: "13rem",
          },
        }}
      />
    </div>
  );
};

export default MultiStepForm;
