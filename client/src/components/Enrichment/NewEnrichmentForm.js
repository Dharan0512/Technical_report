import React, { useState, useEffect, useCallback } from "react";
import { Modal, Row, Col, Button, Form, Table } from "react-bootstrap";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import { IconCircleXFilled } from "@tabler/icons-react";
import Select from "react-select";
import { Alert, InfoAlert } from "../Common/Alert";
import ExistingPartnerModal from "./ExistingPartnerModal";

const NewEnrichmentForm = ({ onClose }) => {
  const {
    handleColumnChange,
    viewEnrichmentColumn,
    ProjectSearchFilter,
    projectFilterPartner,
    isProjectFilterLoading,
    handleChangeNewFormInput,
    setter,
    loaScopeFilterOption,
    getPlatformDetails,
    // check
    getPlatformDetailsWithName,
    platformDetailsFill,
    showAlert,
    alertMsg,
    platformDetailsCount,
    displayPlatformDetailsById,
    platformInformationById,
    isPlatformListLoading,
    platformDetailsList,
    isProductDetailLoading,
  } = useEnrichmentContext();
  const [stepCount, setStepCount] = useState(0);
  const [isModal, setIsModal] = useState(false);
  const [isExistingFormModal, setExisitingFormModal] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [nameLabel, setNameLabel] = useState({});
  const [platformName, setPlatformNameLabel] = useState([]);
  const [filterType, setFilterType] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [viewPlatformProductsState, setViewPlatformProductsState] =
    useState(false);
  const dupEnrichmentColumn = viewEnrichmentColumn;

  const handleCloseModal = () => {
    setExisitingFormModal(false);
  };

  const handleViewEnrichmentPartners = (e) => {
    displayPlatformDetailsById(e.target.id);
  };

  const [formData, setFormData] = useState({
    customerDetails: {
      name: "",
      bpCode: "",
      officeRegNumber: "",
    },
    platform: {
      name: "",
      email: "",
      apCode: "",
      products: [
        //arr of objects
      ],
      clientCockpitId: "",
    },
    representativeDetails: {
      name: "",
      email: "",
    },
    loaDetails: {
      scope: null,
      creationDate: "", //date: 13-09-2022,
      signedDate: "", //date
    },
    projectTeamDetails: {
      leads: "",
      teams: "", //"1001,1002"
    },
    userId: 1001,
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.checked;
  };

  const handlePreviousPage = (e) => {
    if (stepCount > 0) {
      setStepCount((prev) => {
        return prev - 1;
      });
    }
  };
  const handleEditorSubmit = (e) => {
    if (stepCount <= 1) {
      setStepCount((prev) => {
        return prev + 1;
      });
    } else if (stepCount === 2) {
      // submit
      // onClose()
    }
  };

  const handleApiType = (input, meta, type) => {
    setFilterType(type);
    setInputValue(input);
    //get the additional details with get platform details list
    if (input.length >= 3) {
      ProjectSearchFilter(inputValue, filterType);
    }
  };

  const handleChanges = (newValue, type) => {
    console.log("handleChanges", newValue, type);
    // handleChangeFilter({
    //   value:
    //     type.action === "clear"
    //       ? ""
    //       : type.name === "LoaScope" || type.name === "sort"
    //       ? newValue.value
    //       : typeof newValue.value === "number"
    //       ? type.name === "CustomerName" || type.name === "PlatformName"
    //         ? newValue.value
    //         : newValue.label
    //       : newValue.label,
    //   type: type.name,
    // });
    handleChangeNewFormInput({
      value: type.action === "clear" ? "" : newValue.value,
      type: type.action === "clear" ? "name" : newValue.label,
    });
  };

  const handlePlaformDetailsList = (query) => {
    console.log("handlePlaformDetailsList", query);
    getPlatformDetails(query);
    // getPlatformDetailsWithName(query)
  };

  const handleObjChange = (obj, newValue, type) => {
    console.log("name:", obj, newValue, type);
    let updatedFormData = { ...formData };
    // -------------
    if (newValue !== null && typeof newValue !== "undefined") {
      switch (obj) {
        case "name":
          console.log("setData", newValue.label, newValue.value);
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              name: newValue.label,
              bpCode: newValue.value,
            },
          });
          setNameLabel(newValue);
          break;
        case "officeRegNumber":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              officeRegNumber: newValue,
            },
          });
          break;
        case "representativeName":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              name: newValue,
            },
          });
          break;
        case "representativeEmail":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              email: newValue,
            },
          });
          break;
        case "loaScope":
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              scope: newValue > 0 ? parseInt(newValue) : parseInt(0),
            },
          });
          break;
        case "loaSignedDate":
          console.log("loaSigned Date working");
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              signedDate: newValue,
            },
          });
          break;
        case "loaCreationDate":
          console.log("loaCreation Date working");
          setFormData({
            ...formData,
            loaDetails: {
              ...formData.loaDetails,
              creationDate: newValue,
            },
          });
          break;
        // page 2
        case "platformName":
          console.log("setData", newValue.label, newValue.value);
          handlePlaformDetailsList(newValue);
          setFormData({
            ...formData,
            platform: {
              ...formData.platform.name,
              name: newValue.label,
            },
          });
          setPlatformNameLabel(newValue);
          console.log("is it running...", platformDetailsCount);

          setTimeout(() => {
            if (platformDetailsCount > 0) {
              console.log("yes it is");
              setExisitingFormModal(true);
            }
          }, 3000);
          break;
        default:
          return 1;
      }
    } else {
      // Handle null or undefined case
      switch (obj) {
        case "name":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              bpCode: "",
            },
          });
          setNameLabel("");
          break;
        case "officeRegNumber":
          setFormData({
            ...formData,
            customerDetails: {
              ...formData.customerDetails,
              officeRegNumber: "",
            },
          });
          break;
        case "representativeName":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              name: "",
            },
          });
          break;
        case "representativeEmail":
          setFormData({
            ...formData,
            representativeDetails: {
              ...formData.representativeDetails,
              email: "",
            },
          });
          break;
        case "platformName":
          setFormData({
            ...formData,
            platform: {
              ...formData.platform,
              name: "",
            },
          });
          setPlatformNameLabel("");
        default:
          return 1;
      }
    }
    // -------------
  };

  const ProjectPartnerSuggestions = projectFilterPartner.map((id) => {
    return { value: id.partner.code, label: id.name };
  });

  const loaScopeOptionList = [
    ...loaScopeFilterOption.map((id) => {
      return {
        value: id.id,
        label: id.name,
      };
    }),
  ];

  useEffect(() => {
    if (inputValue.length >= 3) {
      setSuggestions(ProjectPartnerSuggestions);
    }
    if (inputValue.length < 3) {
      setSuggestions([]);
    }
  }, [inputValue, isProjectFilterLoading]);

  useEffect(() => {
    console.log(
      "useEffect",
      platformDetailsList,
      platformDetailsCount,
      "platformInformationById",
      platformInformationById
    );
  }, [
    formData,
    platformDetailsCount,
    isPlatformListLoading,
    platformInformationById,
  ]);

  useEffect(() => {
    if (showAlert) {
      Alert("info", "Message", alertMsg, 2000);
    }
  }, [showAlert]);

  useEffect(() => {
    console.log("call back check");
    if (isPlatformListLoading === true) {
      setExisitingFormModal(true);
    }
    if (isProductDetailLoading === true) {
      setViewPlatformProductsState(true);
    }
  }, [platformDetailsCount, isPlatformListLoading, isProductDetailLoading]);

  return (
    <>
      <Modal
        show
        onHide={onClose}
        style={{ height: "92%", width: "94vw" }}
        // size=""
        fullscreen
        className="modal-fullscreen new-form"
      >
        <div className="d-flex mt-4 justify-content-between modal-head">
          <div></div>
          <div className="justify-content-center">
            <h2>NEW ENRICHMENT</h2>
          </div>
          <div className="ml-2">
            <IconCircleXFilled
              onClick={() => onClose()}
              size={30}
              id="close-btn"
            />
          </div>
        </div>
        <Modal.Body className="px-6">
          <Form>
            <Row className="mb-5">
              <div class="steps steps-counter steps-lime">
                <span
                  href="#"
                  className={`step-item ${stepCount === 0 ? "active" : ""}`}
                >
                  <label className="new-form">ENRICHMENT DETAILS</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 1 ? "active" : ""}`}
                >
                  <label className="new-form">PLAFORM DETAILS</label>
                </span>
                <span
                  href="#"
                  className={`step-item ${stepCount === 2 ? "active" : ""}`}
                >
                  <label className="new-form">PRODUCT DETAILS</label>
                </span>
              </div>
            </Row>
            {stepCount === 0 && (
              <div className="first-step">
                <Row>
                  <Col>
                    <label htmlFor="customerName" className="new-form">
                      Customer Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="bpcode" className="new-form">
                      Customer BP Code
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="officeRegNumber" className="new-form">
                      OfficeRegNumber
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <Select
                        // onChange={(newValue, type) => handleChanges(newValue, type)}
                        onChange={(newValue, type) =>
                          handleObjChange("name", newValue, type)
                        }
                        onInputChange={(newValue, meta) =>
                          handleApiType(newValue, meta, "Partner")
                        }
                        options={suggestions}
                        value={nameLabel}
                        placeholder={"Search.."}
                        name="customerName"
                        isSearchable
                        isClearable
                        required
                        // value={setter.customerDetails.name}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Control
                      // className="form-control"
                      as={"input"}
                      id="bpcode"
                      name="partnersbpcode"
                      value={formData.customerDetails.bpCode}
                      disabled={formData.customerDetails.bpCode}
                      onChange={(e) => {
                        handleChange("bpcode", e.target);
                      }}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="officeRegNumber"
                      name="officeRegNumber"
                      onChange={(e) => {
                        handleObjChange("officeRegNumber", e.target.value);
                      }}
                      value={formData.customerDetails.officeRegNumber}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  <Col>
                    <label htmlFor="representativeName" className="new-form">
                      Representative Name
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="representativeEmail" className="new-form">
                      Representative Email
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeName"
                      name="representativeName"
                      onChange={(e) => {
                        handleObjChange("representativeName", e.target.value);
                      }}
                      value={formData.representativeDetails.name}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="representativeEmail"
                      name="representativeEmail"
                      onChange={(e) => {
                        handleObjChange("representativeEmail", e.target.value);
                      }}
                      value={formData.representativeDetails.email}
                      required
                    />
                  </Col>
                </Row>
                <Row className="mt-5">
                  {/*first row*/}
                  <Col>
                    <label htmlFor="loaScope" className="new-form">
                      LOA Scope
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaSignedDate" className="new-form">
                      LOA Signed Date
                    </label>
                  </Col>
                  <Col>
                    <label htmlFor="loaCreationDate" className="new-form">
                      LOA Creation Date
                    </label>
                  </Col>
                </Row>
                <Row>
                  {/*second row*/}
                  <Col>
                    <Select
                      onChange={(newValue, type) =>
                        handleObjChange("loaScope", newValue, type)
                      }
                      options={loaScopeOptionList}
                      placeholder={"Select."}
                      name="LoaScope"
                      isClearable
                      isSearchable={false}
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaSignedDate"
                      type="date"
                      name="loaSignedDate"
                      onChange={(e) => {
                        handleObjChange("loaSignedDate", e.target.value);
                      }}
                      value={formData.loaDetails.signedDate}
                      required
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      as={"input"}
                      className="form-inputbox"
                      id="loaCreationDate"
                      type="date"
                      name="loaCreationDate"
                      onChange={(e) => {
                        handleObjChange("loaCreationDate", e.target.value);
                      }}
                      value={formData.loaDetails.creationDate}
                      required
                    />
                  </Col>
                </Row>
              </div>
            )}
            {/* second step */}
            {stepCount === 1 && (
              <div className="second-step">
                <Row>
                  <Col>
                    <label htmlFor="platformName" className="new-form">
                      Name
                    </label>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Form.Group>
                      <Select
                        onChange={(newValue, type) =>
                          handleObjChange("platformName", newValue, type)
                        }
                        onInputChange={(newValue, type) =>
                          handleApiType(newValue, type, "Platform")
                        }
                        options={suggestions}
                        value={platformName}
                        placeholder={"Search..."}
                        name="platformName"
                        isSearchable
                        isClearable
                        required
                      />
                    </Form.Group>
                  </Col>
                  {/* <Col>
                    <Form.Control
                      className="form-control"
                      as={"input"}
                      type="email"
                      id="email"
                      name="platform"
                      value={formData.platform.email}
                      onChange={(e) => {
                        handleChange("plaformEmail", e.target.value);
                      }}
                      required
                      // className="form-inputbox"
                    />
                  </Col>
                  <Col>
                    <Form.Control
                      className="form-control"
                      as={"input"}
                      type="email"
                      id="apcode"
                      name="apcode"
                      value={formData.platform.apCode}
                      onChange={(e) => {
                        handleChange("apcode", e.target.value);
                      }}
                      required
                    />
                  </Col> */}
                </Row>
                <Row className="mt-5">
                  {/* <label htmlFor="platformName" className="new-form">
                      Contacts
                    </label> */}
                </Row>
                <Row>
                  {/* table for select contact details */}
                  {isExistingFormModal && (
                    <Table className="table-vcenter mt-3">
                      <thead>
                        <tr>
                          <th></th>
                          <th>NAME</th>
                          <th>Platform Code</th>
                          <th>Email</th>
                          <th>Status</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* {data.map((row) => (
                          <React.Fragment key={row.id}>
                            <tr onClick={() => handleRowClick(row.id)}>
                              <td>{row.column1}</td>
                              <td>{row.column2}</td>
                            </tr>
                            {expandedRow === row.id &&
                              additionalData[row.id] && (
                                <tr>
                                  <td colSpan="2">
                                    {additionalData[row.id].additionalColumn}
                                  </td>
                                </tr>
                              )}
                          </React.Fragment>
                        ))} */}
                        {platformDetailsList.map((platform, index) => {
                          return (
                            <>
                            <tr
                              key={index}
                              data-target={`order${index}`}
                              data-toggle="collapse"
                            >
                              <td>
                                <input type="radio" />
                              </td>
                              <td>{platform.name}</td>
                              <td>{platform.applicativePartnerCode}</td>
                              {platform.contacts.map((d, index) => {
                                console.log("contact", d.email, d.role);
                                return (
                                  <td>
                                    <div>
                                      {d.role === "Technical" ? d.email : "-"}
                                    </div>
                                  </td>
                                );
                              })}
                              {/* <td>{platform.contacts[index].role === "Technical" ?platform.contacts[index].email: "-"}</td> */}
                              <td>{platform.status}</td>
                              <td>
                                <Button
                                  id={platform.id}
                                  className="btn btn-primary btn-sm"
                                  onClick={(e) =>
                                    handleViewEnrichmentPartners(e)
                                  }
                                  data-toggle="collapse"
                                  data-target="#collapseExample"
                                  // aria-expanded="false"
                                  // aria-controls="collapseExample"
                                >
                                  View
                                </Button>
                              </td>
                                </tr>
                                <tr id="collapseExample" class="collapse out">
                                {viewPlatformProductsState
                                  && platformInformationById.authorizedApis.map(
                                    (platform, index) => {
                                      console.log(
                                        "platformInformation products details",
                                          platform.name
                                        );
                                        return (
                                        <td className="d-inline-flex flex-column">
                                          <div
                                            key={index}
                                            className={`order${index} badges-list ${
                                              index > 0 ? "mt-1" : ""
                                            }`}
                                          >
                                            <span className="badge bg-blue text-blue-fg">
                                              {platform.name}
                                            </span>
                                          </div>
                                        </td>
                                        );
                                      }
                                    )
                                  }
                                </tr>
                                </>
                          );
                        })}
                      </tbody>
                    </Table>
                  )}
                </Row>
                {/* <Row><h1>PRODUCT LIST</h1></Row> */}
                {/* <Col className="d-flex">
                  {viewPlatformProductsState &&
                    platformInformationById.authorizedApis.map(
                      (platform, index) => {
                        console.log(
                          "platformInformation products details",
                          platform.name
                        );
                        return (
                          <div
                            key={index}
                            className={`collaps order${index} badges-list`}
                            id="collapseExample"
                          >
                            <span className="badge bg-blue text-blue-fg">{platform.name}</span>&nbsp;
                          </div>
                        );
                      }
                    )}
                </Col> */}
              </div>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => handlePreviousPage()}
            hidden={stepCount === 0}
          >
            Go Back
          </Button>
          <Button variant="primary" onClick={() => handleEditorSubmit()}>
            {stepCount >= 2 ? "Create" : "Next"}
          </Button>
        </Modal.Footer>
      </Modal>
      {/* {isExistingFormModal && <ExistingPartnerModal onClose={handleCloseModal} data={plaformDetailsFill}/>} */}
    </>
  );
};

export default NewEnrichmentForm;
