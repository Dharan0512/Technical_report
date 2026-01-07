import React, { useState, useEffect } from "react";
import DatePicker from "react-date-picker";
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import Select from "react-select";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import FeaturesDate_picker from "../Common/FeaturesDate_picker";
import { formatUTC } from "../../utils/formatedDates";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnglesRight, faPray } from "@fortawesome/free-solid-svg-icons";
import { getUserId } from "../Common/utils/localStorage";

const Step1 = ({ FormData, setFormData, FormLabel, setFormLabel }) => {
  const defaultOption = { value: "title", label: "-" };
  const [value, setvalue] = useState({ defaultOption, ...FormData });
  const [selectedOption, setSelectedOption] = useState(null);
  const [reqDateChange, setReqDateChange] = useState(new Date());
  const [valDateChange, setValDateChange] = useState(new Date());
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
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

  const handleChange = (obj, newValue, type) => {
    switch (obj) {
      case "shipcompCode":
        setFormData({
          ...FormData,
          [obj]: [...newValue],
        });
        setFormLabel({ ...FormLabel, [obj]: [...newValue] });
        break;
      case "region":
        setFormData({
          ...FormData,
          [obj]: newValue.value,
          ["regionFullName"]: newValue.label === "-" ? "" : newValue.label,
        });
        setFormLabel({
          ...FormLabel,
          ["regionFullName"]: newValue,
        });
        break;
      case "channelTypeId":
        if (newValue.value === "D") {
          ProjectSearchFilter("*", "partner");
        } else if (newValue.value === "P") {
          ProjectSearchFilter("*", "platform");
        }
        setFormData({ ...FormData, [obj]: newValue.value });
        setFormLabel({
          ...FormLabel,
          [obj]: { value: newValue.value, label: newValue.label },
        });

        break;

      case "partnerId":
        if (type.action === "clear") {
          setFormData({ ...FormData, [obj]: null });
          setFormLabel({ ...FormLabel, [obj]: null });
          handleChangeFilter({
            value: "",
            type: type.name,
          });
        } else {
          handleChangeFilter({ newValue, type });
          setFormData({
            ...FormData,
            [obj]:
              typeof newValue.value === "number"
                ? newValue.value
                : newValue.label,
          });
          setFormLabel({
            ...FormLabel,
            [obj]: { value: newValue.value, label: newValue.label },
          });
        }
        break;

      case "platformId":
        if (type.action === "clear") {
          setFormData({ ...FormData, [obj]: "" });
          setFormLabel({ ...FormLabel, [obj]: null });
        } else {
          setFormData({
            ...FormData,
            [obj]:
              typeof newValue.value === "number"
                ? newValue.value
                : newValue.label,
          });
          setFormLabel({
            ...FormLabel,
            [obj]: { value: newValue.value, label: newValue.label },
          });
        }
        break;

      case "requestedDate":
        setReqDateChange(() => {
          return newValue;
        });
        setFormData({
          ...FormData,
          [obj]: formatUTC(reqDateChange),
        });
        setFormLabel({
          ...FormData,
          [obj]: reqDateChange,
        });
        break;

      case "validatedDate":
        setValDateChange((e) => {
          return newValue;
        });
        setFormData({
          ...FormData,
          [obj]: formatUTC(valDateChange),
        });
        setFormLabel({
          ...FormData,
          [obj]: formatUTC(valDateChange),
        });
        break;
      default:
        // handleChangeFilter({ newValue, type });
        setFormData({
          ...FormData,
          [obj]:
            typeof newValue.value === "number"
              ? newValue.value
              : newValue.value,
        });
        setFormLabel({
          ...FormLabel,
          [obj]: {
            value: newValue.value,
            label: newValue.label ? newValue.label : newValue.value,
          },
          // typeof newValue.value === "number"
          // ? newValue.label
          // : newValue.label,
        });
    }
  };
  // partner searched option
  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    setInputValue(input);
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
    }
  };
  const handleValue = (e) => {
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
        <Form>
          <Row>
            <Col>Type</Col>
            <Col>Partner</Col>
            <Col>Title</Col>
          </Row>
          <Row style={{ marginTop: "5px" }}>
            <Col>
              <Form.Group>
                <Select
                  defaultValue={defaultOption}
                  options={ProjectTypes}
                  onChange={(newValue) => handleChange("typeId", newValue)}
                  placeholder={"Type"}
                  name="type"
                  value={FormLabel.typeId}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Select
                  defaultValue={selectedOption}
                  onChange={(newValue, type) =>
                    handleChange("partnerId", newValue, type)
                  }
                  onInputChange={(newValue, meta) =>
                    handleApiType(newValue, meta, "partner")
                  }
                  options={suggestions}
                  placeholder={"Search.."}
                  name="partnerId"
                  value={FormLabel.partnerId}
                  isClearable
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Control
                as="input"
                placeholder={"Title"}
                onChange={(e) => {
                  handleChange("title", e.target);
                }}
                name="input"
                value={FormLabel.title.label}
                className="form-inputbox"
              />
            </Col>
          </Row>
          <Row style={{ marginTop: "20px" }}>
            <Col>Channel</Col>
            <Col>Channel Type</Col>
            <Col>
              {FormData.channelTypeId === "P" ? "Platform" : "Third Party"}
            </Col>
          </Row>
          <Row style={{ marginTop: "5px" }}>
            <Col>
              <Select
                defaultValue={defaultOption}
                onChange={(newValue) => handleChange("channelId", newValue)}
                options={ProjectChannel}
                placeholder={"Channel"}
                name={"channel"}
                value={FormLabel.channelId}
              />
            </Col>
            <Col>
              <Select
                placeholder={"Channel Type"}
                name="channelType"
                onChange={(newValue) => handleChange("channelTypeId", newValue)}
                options={ProjectChannelType}
                value={FormLabel.channelTypeId}
              />
            </Col>
            <Col>
              {/* BUG */}
              <Select
                placeholder={"Platform"}
                name="platformId"
                options={ProjectPartnerSuggestions}
                onChange={(newValue, type) =>
                  handleChange("platformId", newValue, type)
                }
                value={FormLabel.platformId}
                isClearable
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
                onChange={(newValue) => handleChange("shipcompCode", newValue)}
                isMulti
                value={FormLabel.shipcompCode}
              />
            </Col>
            <Col>
              <Select
                placeholder={"Country"}
                name="Country"
                options={ProjectCountryList}
                onChange={(newValue) => handleChange("region", newValue)}
                value={FormLabel.regionFullName}
              />
            </Col>
            <Col>
              <Select
                placeholder={"Priority"}
                name="Priority"
                options={ProjectPriorities}
                onChange={(newValue) => handleChange("priorityId", newValue)}
                value={FormLabel.priorityId}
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
              <DatePicker
                className={"form-control form-inputbox"}
                onChange={(e) => handleChange("requestedDate", e)}
                value={FormLabel.requestedDate || reqDateChange}
                clearIcon={true}
                calendarIcon={null}
                clearAriaLabel={null}
                required={true}
                showNavigation={true}
                format="dd-MM-yyyy"
                dayPlaceholder="DD"
                monthPlaceholder="MM"
                yearPlaceholder="YYYY"
                locale="en"
                name="req.Date"
              />
            </Col>
            <Col>
              {/* <FeaturesDate_picker commentDate={todayDate} /> */}
              <DatePicker
                className={"form-control form-inputbox"}
                onChange={(e) => handleChange("validatedDate", e)}
                value={FormLabel.validatedDate || valDateChange}
                clearIcon={true}
                calendarIcon={null}
                clearAriaLabel={null}
                required={true}
                showNavigation={true}
                format="dd-MM-yyyy"
                dayPlaceholder="DD"
                monthPlaceholder="MM"
                yearPlaceholder="YYYY"
                locale="en"
                name="val.Date"
              />
            </Col>
            <Col>
              <Form.Control
                as="input"
                placeholder={"source Id"}
                name="input"
                defaultValue={null}
                onChange={(e) => {
                  handleChange("sourceId", e.target);
                }}
                className="form-inputbox"
                value={FormLabel.sourceId?.label}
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
                  onChange={(newValue) => {
                    handleChange("comment", newValue.target);
                  }}
                  name="textarea"
                  defaultValue={null}
                  className="form-textarea"
                  value={FormLabel.comment?.label}
                />
              </Form>
            </Col>
            <Col>
              <Form>
                <Form.Control
                  as="textarea"
                  placeholder={"cust. contact"}
                  onChange={(newValue) => {
                    handleChange("customerContact", newValue.target);
                  }}
                  name="textarea"
                  defaultValue={null}
                  className="form-textarea"
                  value={FormLabel.customerContact?.label}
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
        </Form>
      </Container>
    </Card>
  );
};

const Step2 = ({ FormData, setFormData, FormLabel, setFormLabel }) => {
  const defaultOption = { value: "", label: "-" };
  const [todayDate, setTodayDate] = useState(new Date());
  const [checkboxes, setCheckboxes] = useState({
    ALC: true,
    BKC: true,
    BKG: true,
    BKR: true,
    BKS: true,
    BL: true,
    BLD: true,
    BLE: true,
    CBL: true,
    INV: true,
    OBL: true,
    PIT: true,
    PRF: true,
    PRI: true,
    PRN: true,
    PRQ: true,
    SCC: true,
    SCH: true,
    SCV: true,
    SI: true,
    SIC: true,
    SIR: true,
    TRK: true,
    VAS: true,
    VGM: true,
    NOA: true,
  });

  const {
    createFormTeamList,
    createIntegrationTypeList,
    projectFilterProducts,
  } = useRoadmapContext();

  const projectProductLists = [
    ...projectFilterProducts.map((id) => {
      return { id: id.id, name: id.name };
    }),
  ];

  const projectTeamList = [
    defaultOption,
    ...createFormTeamList.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const projectInteType = [
    defaultOption,
    ...createIntegrationTypeList.map((id) => {
      return { value: id.id, label: id.name };
    }),
  ];
  const handleCheckboxChange = (value, e) => {
    const updatedRoadmapProducts = [...FormData.roadmapProducts];
    if (!e.target.checked) {
      const productIdToRemove = value.id;
      const filteredRoadmapProducts = updatedRoadmapProducts.filter(
        (product) => product.productId !== productIdToRemove
      );

      setFormData({
        ...FormData,
        roadmapProducts: filteredRoadmapProducts,
      });
    } else {
      updatedRoadmapProducts.push({ productId: value.id });
      setFormData({
        ...FormData,
        // ["roadmapProducts"]:[{productId: value.id}]
        ["roadmapProducts"]: updatedRoadmapProducts,
      });
    }

    setCheckboxes((prevCheckboxes) => ({
      ...prevCheckboxes,
      [value.id]: !prevCheckboxes[value.id],
    }));
  };

  const handleSelectAll = (value) => {
    const updatedCheckboxes = {};

    for (const key in checkboxes) {
      if (Object.hasOwnProperty.call(checkboxes, key)) {
        updatedCheckboxes[key] = true;
      }
    }

    setCheckboxes(updatedCheckboxes);
  };

  const handleChange = (newValue, type, id) => {
    // console.log("change", newValue, type, id, typeof newValue);
    
    const updatedRoadmapProducts = [...FormData.roadmapProducts];
    const existingProductIndex = updatedRoadmapProducts.findIndex((product) => {
      // console.log("updatedRoadmapProducts", updatedRoadmapProducts, product);
      return product.productId === productId;
    });
    const productId = id.id;
    let projectTeamId = 0;
    let integrationTypeId = "";
    let estimatedStartDate = newValue;
    let estimatedEndDate = newValue;
    if (type.name === "projectTeamId") {
      projectTeamId = newValue.value;
    }
    if (type.name === "integrationTypeId") {
      integrationTypeId = newValue.value;
    }
    if (
      type.name === "estimatedStartDate"
    ) {
      estimatedStartDate = formatUTC(newValue);
      setFormLabel({ ...FormLabel, [type.name]: estimatedStartDate });
      // console.log("estimatedDate", estimatedStartDate);
    }
    if (
      type.name === "estimatedEndDate"
    ) {
      estimatedEndDate = formatUTC(newValue);
      setFormLabel({ ...FormLabel, [type.name]: estimatedEndDate});
      // console.log("estimatedDate", estimatedEndDate);
    }


    if (existingProductIndex !== -1) {
      updatedRoadmapProducts[existingProductIndex] = {
        integrationTypeId:
          type.name === "integrationTypeId"
            ? newValue.value
            : updatedRoadmapProducts[existingProductIndex].integrationTypeId,
        // integrationTypeId: newValue.value,
        productName: id.name,
        projectTeamId:
          type.name === "projectTeamId"
            ? newValue.value
            : updatedRoadmapProducts[existingProductIndex].projectTeamId,
        // projectTeamId: newValue.value,
        productId: productId,
        estimatedStartDate: estimatedStartDate,
        estimatedEndDate: estimatedEndDate,
      };
    } else {
      updatedRoadmapProducts.push({
        integrationTypeId:
          type.name === "integrationTypeId"
            ? newValue.value
            : updatedRoadmapProducts[existingProductIndex].integrationTypeId,
        productName: id.name,
        projectTeamId:
          type.name === "projectTeamId"
            ? newValue.value
            : updatedRoadmapProducts[existingProductIndex].projectTeamId,
        // projectTeamId: newValue.value,
        productId: productId,
        estimatedStartDate: estimatedStartDate,
        estimatedEndDate: estimatedEndDate,
      });
    }

    setFormData({
      ...FormData,
      roadmapProducts: updatedRoadmapProducts,
    });
  };

  const handleDeselectAll = () => {
    const updatedCheckboxes = {};
    for (const key in checkboxes) {
      if (Object.hasOwnProperty.call(checkboxes, key)) {
        updatedCheckboxes[key] = false;
      }
    }
    setCheckboxes(updatedCheckboxes);
  };
  const options = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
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
        <div className="d-flex flex-row justify-content-end">
          <div>
            <Button className="btn btn-outline-info" onClick={handleSelectAll}>
              Select All
            </Button>
          </div>
          <div>
            <Button
              className="btn btn-outline-info"
              onClick={handleDeselectAll}
            >
              De-select All
            </Button>
          </div>
        </div>
        <i>Please select your validated projects</i>
        <Row style={{ marginTop: "20px" }}>
          <Col>Product</Col>
          <Col>Int Type</Col>
          <Col>Project Team</Col>
          <Col>Est. Start Date</Col>
          <Col>Est. End Date</Col>
        </Row>
        {projectProductLists.map((product, index) => {
          const { id, name } = product;
          return (
            <Row style={{ marginTop: "15px" }} key={id}>
              <Col>
                <input
                  type="checkbox"
                  name={"productId"}
                  className="form-check-input"
                  onChange={(e) => handleCheckboxChange(product, e)}
                  key={id}
                  checked={checkboxes[id]}
                  required
                />
                &nbsp;{name}
              </Col>
              <Col>
                <Select
                  placeholder={"Int type"}
                  name="integrationTypeId"
                  options={projectInteType}
                  onChange={(newValue, type) =>
                    handleChange(newValue, type, product)
                  }
                  isDisabled={!checkboxes[id]}
                  required
                />
              </Col>
              <Col>
                <Select
                  placeholder={"Project Team"}
                  name="projectTeamId"
                  options={projectTeamList}
                  onChange={(newValue, type) =>
                    handleChange(newValue, type, product)
                  }
                  isDisabled={!checkboxes[id]}
                  required
                />
              </Col>
              <Col>
                {/* <FeaturesDate_picker commentDate={todayDate} /> */}
                <DatePicker
                  className={"form-control form-inputbox"}
                  onChange={(newValue, e) =>
                    handleChange(
                      newValue,
                      { name: "estimatedStartDate" },
                      product
                    )
                  }
                  value={
                    FormData.roadmapProducts[index]?.estimatedStartDate ||
                    todayDate
                  }
                  clearIcon={true}
                  calendarIcon={null}
                  clearAriaLabel={null}
                  showNavigation={true}
                  format="dd-MM-yyyy"
                  dayPlaceholder="DD"
                  monthPlaceholder="MM"
                  yearPlaceholder="YYYY"
                  locale="en"
                  name="estimatedStartDate"
                  disabled={!checkboxes[id]}
                  required={true}
                />
              </Col>
              <Col>
                {/* <FeaturesDate_picker commentDate={todayDate} /> */}
                <DatePicker
                  className={"form-control form-inputbox"}
                   onChange={(newValue, e) =>
                    handleChange(
                      newValue,
                      { name: "estimatedEndDate" },
                      product
                    )
                  }
                  value={
                    FormData.roadmapProducts[index]?.estimatedEndDate ||
                    todayDate
                  }
                  clearIcon={true}
                  calendarIcon={null}
                  clearAriaLabel={null}
                  required={true}
                  showNavigation={true}
                  format="dd-MM-yyyy"
                  dayPlaceholder="DD"
                  monthPlaceholder="MM"
                  yearPlaceholder="YYYY"
                  locale="en"
                  name="estimatedEndDate"
                  disabled={!checkboxes[id]}
                />
              </Col>
            </Row>
          );
        })}
      </Container>
    </Card>
  );
};

const CreateForm = () => {
  const [page, setPage] = useState(0);
  const [storageData, setStorageData] = useState();
  const [formData, setFormData] = useState({
    typeId: "",
    partnerId: 0,
    channelId: "",
    channelTypeId: "",
    platformId: 0,
    userId: getUserId(), //baluraj id
    title: "", //BUG
    shipcompCode: null, //carriers
    region: "",
    regionFullName: "",
    priorityId: "",
    requestedDate: "",
    validatedDate: "",
    sourceId: null, //Num
    customerContact: "",
    comment: "",
    roadmapProducts: [], //id,proName, intTypeId,projectTeamId, startDate, EndDate
    projectId: null, //Num
  });

  const [formLabel, setFormLabel] = useState({
    typeId: "",
    partnerId: 0,
    channelId: "",
    channelTypeId: "",
    platformId: 0,
    userId: getUserId(), //baluraj id
    title: "", //BUG
    shipcompCode: null, //carriers
    // region: "", No need for label. using the regionFullName
    regionFullName: "",
    priorityId: "",
    requestedDate: "",
    validatedDate: "",
    sourceId: null, //Num
    customerContact: "",
    comment: "",
    roadmapProducts: [], //id,proName, intTypeId,projectTeamId, startDate, EndDate
    projectId: null, //Num,
    estimatedStartDate: "",
    estimatedEndDate: "",
  });

  const FormTitles = ["Roadmap Information", "Products Details"];


  const PageDisplay = () => {
    if (page === 0) {
      return (
        <Step1
          FormData={formData}
          setFormData={setFormData}
          key={"roadmapInfo"}
          FormLabel={formLabel}
          setFormLabel={setFormLabel}
        />
      );
    } else if (page === 1) {
      return (
        <Step2
          FormData={formData}
          setFormData={setFormData}
          key={"partnerInfo"}
          FormLabel={formLabel}
          setFormLabel={setFormLabel}
        />
      );
    }
  };

  const handleCreateFormSubmit = ()=>{
  }

  useEffect(() => {
    // console.log("log formData", formData);
  }, [formData]);

  return (
    <div className="form">
      <div className="progressbar">
        <div
          style={{ width: page === 0 ? "20%" : page === 1 ? "80%" : "100%" }}
        >
          <div className="progressbar-step">{/* stepper */}</div>
        </div>
      </div>
      <div className="form-container">
        <Container>
          <div className="header">
            <h1>{FormTitles[page]}</h1>
          </div>
        </Container>
        <div className="body">{PageDisplay()}</div>
        <div className="footers">
          <button
            disabled={page == 0}
            className="btn btn-outline-info"
            onClick={() => {
              setPage((currPage) => currPage - 1);
            }}
          >
            Prev
          </button>
          <button
            className="btn btn-outline-info"
            onClick={() => {
              if (page === FormTitles.length - 1) {
              } else {
                setPage((currPage) => currPage + 1);
              }
            }}
          >
            {page === FormTitles.length - 1 ? <span onClick={handleCreateFormSubmit}>Create</span> : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateForm;
