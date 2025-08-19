import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Col,
  Form,
  Modal,
  ModalTitle,
  Row,
  Spinner,
} from "react-bootstrap";
import { IconCircleXFilled } from "@tabler/icons-react";
import PartnerInputFilter from "./PartnerInputFilter";
import NewFormInput from "./NewFormInput";
import PartnerFilter from "../../components/Partners/PartnerFilter";
import { usePartnerContext } from "../../context/partnerContext/partnerContext";
import { getUserId } from "../Common/utils/localStorage";
import { toast, ToastContainer } from "react-toastify";
import CustomModalTitle from "../Common/Modal/CustomModalTitle";
const NewPartnerForm = ({ onClose }) => {
  const navigate = useNavigate();
  const {
    showAlert,
    setColor,
    alertMsg,
    isPartnerCreationLoading,
    createNewPartner,
    createNewPartnerManual,
    isSuggestionListLoading,
    clearPartnerList,
    partnerAutoSuggestionList,
    getParterSuggestionCreateForm,
    segmentFilterSuggestionsList,
    getSegmentFilterList,
    projectsFilterQuery,
    handlePartnersChange,
    displayAllParntersList,
    categoryFilterSuggestionsList,
    getCategoriesFilterList,
    getPartnersFilterList,
    partnerFilterSuggestionsList,
  } = usePartnerContext();

  // loader
  const AUTOCLOSE = 5000;
  const notifyLoader = (str) => {
    toast.info(str, { position: "top-right", theme: "colored" });
  };
  const notifyError = (str) => {
    toast.error(str, {
      position: "top-right",
      theme: "colored",
      autoClose: AUTOCLOSE,
    });
  };
  const notifySuccess = (str) => {
    toast.success(str, {
      position: "top-right",
      theme: "colored",
      autoClose: AUTOCLOSE,
    });
  };
  //  filter options from api
  const partnerFilter = partnerFilterSuggestionsList.map((id) => {
    return { value: id.name, label: id.name };
  });
  const categoriesFilter = categoryFilterSuggestionsList.map((id) => {
    return { value: id.id, label: id.name };
  });
  const segmentFilter = segmentFilterSuggestionsList.map((id) => {
    return { value: id.id, label: id.name };
  });

  //  filter manual options
  const GlobalAccount = [
    { value: "Y", label: "Yes" },
    { value: "N", label: "No" },
  ];
  const strategicAccount = [
    { value: "Y", label: "Yes" },
    { value: "N", label: "No" },
  ];
  const partnerType = [
    { value: "C", label: "Customer" },
    { value: "P", label: "Platform" },
  ];
  const globalScope = [
    { value: "Y", label: "Yes" },
    { value: "N", label: "No" },
  ];
  const partnerTypeManual = [
    {
      value: "P",
      label: "Partner",
    },
  ]
  const categoryManualOptions = [
    {
      value: "EDI",
      label: "Third Party",
    },
    {
      value: "PORTAL",
      label: "Market Place",
    },
  ];
  const segmentManualOptions = [
    {
      value: "SRVOTH",
      label: "OTHER",
    },
  ]

  // options state
  //--search option
  const [selectedPartnerType, setSelectedpartnerType] = useState("business");
  const [partnerCodeInput, setPartnerCodeInput] = useState(null);
  const [partnerNameInput, setPartnerNameInput] = useState(null);
  const [uoCodeInput, setUoCodeInput] = useState(null);
  //--select option
  // business
  const [partnerTypeSelection, setPartnerTypeSelection] = useState(null);
  const [categorySelection, setCategorySelection] = useState(null);
  const [segmentSelection, setSegmentSelection] = useState(null);
  const [geoScopeSelection, setGeoScopeSelection] = useState(null);
  const [gaFlagSelection, setGaFlagSelection] = useState(null);
  const [strategicSelection, setStrategicSelection] = useState(null);
  const [levelOfInfluence, setLevelOfInfluence] = useState(null);
  // manual
  const [partnerNameManualInput, setPartnerNameManualInput] = useState(null);
  const [partnerTypeManualSelection, setPartnerTypeManualSelection] = useState(partnerTypeManual[0]);
  const [categoryManualSelection, setCategoryManualSelection] = useState(null);
  const [segmentManualSelection, setSegmentManualSelection] = useState(segmentManualOptions[0]);
  const [geoScopeManualSelection, setGeoScopeManualSelection] = useState(null);
  const [gaFlagManualSelection, setGaFlagManualSelection] = useState(null);

  const [isSubmit, setIsSubmit] = useState({ business: false, manual: false });
  //modal close
  const handleCloseRedirectNav = () => {
    setSegmentSelection(null);
    setGeoScopeSelection(null);
    setGaFlagSelection(null);
    setUoCodeInput("");
    setPartnerNameInput("");
    setPartnerTypeSelection(null);
    onClose();
    navigate("/v2/partners");
  };
  // handle input function
  const handleInputChange = (e, action, meta) => {
    switch (selectedPartnerType) {
      case "business":
        switch (action.name) {
          case "BpCode":
            setPartnerCodeInput(e);
            if (e.length > 9) {
              getParterSuggestionCreateForm({
                bpCode: e,
                searchBy: "BP",
                userId: getUserId(),
              });
            }
            if (e.length < 10) {
              setPartnerCodeInput("");
              setSegmentSelection(null);
              setCategorySelection(null);
              setGeoScopeSelection(null);
              setGaFlagSelection(null);
              setUoCodeInput("");
              setPartnerNameInput("");
              setLevelOfInfluence(null);
              clearPartnerList("partnerAutoSuggestionList", {});
            }
            break;
          case "partnerName":
            setPartnerNameInput(e);
            break;
          case "UoCode":
            setUoCodeInput(e);
            break;
          default:
            break;
        }
      case "manual":
        switch (action.name) {
          case "partnerName":
            setPartnerNameManualInput(e);
            break;
          default:
            break;
        }
    }
  };
  const handleFilterChange = (value, action) => {
    if (action.action === "select-option" || action.action === "remove-value") {
      switch (action.name) {
        case "partnerType":
          if (selectedPartnerType === "manual") {
            setPartnerTypeManualSelection(value);
          } else {
            setPartnerTypeSelection(value);
          }
          return;
        case "category":
          if (selectedPartnerType === "manual") {
            setCategoryManualSelection(value);
          } else {
            setCategorySelection(value);
          }
          return;
        case "segment":
          if (selectedPartnerType === "manual") {
            setSegmentManualSelection(value);
          } else {
            setSegmentSelection(value);
          }
          return;
        case "geoScope":
          if (selectedPartnerType === "manual") {
            setGeoScopeManualSelection(value);
          } else {
            setGeoScopeSelection(value);
          }
          return;
        case "gaFlag":
          if (selectedPartnerType === "manual") {
            setGaFlagManualSelection(value);
          } else {
            setGaFlagSelection(value);
          }
          return;
        case "levelofInfluence":
          setLevelOfInfluence(value);
          return;
      }
    } else if (action.action === "clear") {
      switch (action.name) {
        case "partnerType":
          if (selectedPartnerType === "manual") {
            setPartnerTypeManualSelection(null);
          } else {
            setPartnerTypeSelection(null);
          }
          return;
        case "category":
          if (selectedPartnerType === "manual") {
            setCategoryManualSelection(null);
          } else {
            setCategorySelection(null);
          }
          return;
        case "segment":
          setSegmentSelection(null);
          return;
        case "geoScope":
          if (selectedPartnerType === "manual") {
            setGeoScopeManualSelection(null);
          } else {
            setGeoScopeSelection(null);
          }
          return;
        case "gaFlag":
          if (selectedPartnerType === "manual") {
            setGaFlagManualSelection(null);
          } else {
            setGaFlagSelection(null);
          }
          return;
        case "levelofInfluence":
          setLevelOfInfluence(null);
          return;
        // case "strategicAccount":
        //     setStrategicSelection(null)
        //     return;
      }
    }
  };
  const handleDisabledOption = (obj, key) => {
    if (Object.keys(obj).length === 0) {
      return true;
    } else {
      if (obj.hasOwnProperty(key)) {
        return true;
      } else {
        return false;
      }
    }
  };
  // create partner button click
  const handleCreatePartner = (formType) => {
    const businessPartnerCode =  !partnerTypeSelection ||
      !categorySelection ||
      !segmentSelection ||
      !geoScopeSelection ||
      !gaFlagSelection;
    const manualPartner = !partnerNameManualInput ||
      !partnerTypeManualSelection || !categoryManualSelection ||
      !segmentManualSelection || !geoScopeManualSelection || !gaFlagManualSelection;
    if (
      businessPartnerCode && selectedPartnerType === "business" ||
      manualPartner && selectedPartnerType === "manual"
    ) {
      setIsSubmit({ [formType]: true });
      notifyError("Please fill all required fields");
    } else {
      setInterval(() => {
        setIsSubmit({ [formType]: false });
      }, 1000);
      if (selectedPartnerType === "business") {
        // console.log({
        //   shortName: partnerAutoSuggestionList.partnerShortName,
        //   name: partnerAutoSuggestionList.partnerFullName,
        //   partnerCode: partnerAutoSuggestionList.partnerCode,
        //   groupCode: uoCodeInput,
        //   groupDescription: partnerAutoSuggestionList.groupDescription,
        //   groupCountry: partnerAutoSuggestionList.country,
        //   partnerType: partnerTypeSelection?.value,
        //   category: categorySelection?.value,
        //   segment: segmentSelection?.value,
        //   geoScope: geoScopeSelection?.value,
        //   gaFlag: gaFlagSelection?.value,
        //   // "strategicAccount":strategicSelection?.value,
        //   levelofInfluence: levelOfInfluence?.value,
        //   userId: getUserId(),
        // });
        createNewPartner({
          shortName: partnerAutoSuggestionList.partnerShortName,
          name: partnerAutoSuggestionList.partnerFullName,
          partnerCode: partnerAutoSuggestionList.partnerCode,
          groupCode: uoCodeInput,
          groupDescription: partnerAutoSuggestionList.groupDescription,
          groupCountry: partnerAutoSuggestionList.country,
          partnerType: partnerTypeSelection?.value,
          category: categorySelection?.value,
          segment: segmentSelection?.value,
          geoScope: geoScopeSelection?.value,
          gaFlag: gaFlagSelection?.value,
          // "strategicAccount":strategicSelection?.value,
          levelofInfluence: levelOfInfluence?.value,
          userId: getUserId(),
        },onClose);
      } else if (selectedPartnerType === "manual") {
        // console.log({
        //   name: partnerNameManualInput,
        //   partnerType: partnerTypeManualSelection?.value,
        //   category: categoryManualSelection?.value,
        //   segment: segmentManualSelection?.value,
        //   geoScope: geoScopeManualSelection?.value,
        //   gaFlag: gaFlagManualSelection?.value,
        //   userId: getUserId(),
        // });
        createNewPartnerManual({
          name: partnerNameManualInput,
          partnerType: partnerTypeManualSelection?.value,
          category: categoryManualSelection?.value,
          segment: segmentManualSelection?.value,
          geoScope: geoScopeManualSelection?.value,
          gaFlag: gaFlagManualSelection?.value,
          userId: getUserId(),
        },onClose);
      }
    }
  };

  useEffect(() => {
    // once get the autoSuggestionsList.
    if (partnerAutoSuggestionList) {
      if (partnerAutoSuggestionList?.category) {
        setCategorySelection({
          value: partnerAutoSuggestionList.category.code,
          label: partnerAutoSuggestionList.category.name,
        });
      }
      if (partnerAutoSuggestionList?.segment) {
        setSegmentSelection({
          value: partnerAutoSuggestionList.segment.code,
          label: partnerAutoSuggestionList.segment.name,
        });
      }
      if (partnerAutoSuggestionList?.geoScope) {
        setGeoScopeSelection({
          value: partnerAutoSuggestionList.geoScope.code,
          label: partnerAutoSuggestionList.geoScope.name,
        });
      }
      if (partnerAutoSuggestionList?.gaFlag) {
        setGaFlagSelection({ value: "Y", label: "Yes" });
      }
      if (partnerAutoSuggestionList?.gaFlag === false) {
        setGaFlagSelection({ value: "N", label: "No" });
      }
      if (partnerAutoSuggestionList?.groupCode) {
        setUoCodeInput(partnerAutoSuggestionList.groupCode);
      }
      if (partnerAutoSuggestionList?.partnerFullName) {
        setPartnerNameInput(partnerAutoSuggestionList.partnerFullName);
      }
      if (partnerAutoSuggestionList?.levelofInfluence) {
        setLevelOfInfluence({
          value: partnerAutoSuggestionList.levelofInfluence,
          label: partnerAutoSuggestionList.levelofInfluence,
        });
      }
    } else {
      setPartnerCodeInput("");
      setSegmentSelection(null);
      setGeoScopeSelection(null);
      setGaFlagSelection(null);
      setUoCodeInput("");
      setPartnerNameInput("");
      setPartnerTypeSelection(null);
      setLevelOfInfluence(null);
    }
  }, [partnerAutoSuggestionList]);

  useEffect(() => {
    // if (showAlert && !isPartnerCreationLoading && setColor === "red") {
    //   notifyError(alertMsg);
    // }
    if (showAlert && !isPartnerCreationLoading && setColor === "green") {
      // onClose();
      // notifySuccess(alertMsg);
      setPartnerCodeInput("");
      setPartnerTypeSelection(null);
      setSegmentSelection(null);
      setGeoScopeSelection(null);
      setGaFlagSelection(null);
      setUoCodeInput("");
      setPartnerNameInput("");
      setLevelOfInfluence(null);
    }
  }, [showAlert]);
  return (
    <>
      <Modal
        show
        onHide={onClose}
        fullscreen
        className="modal-fullscreen  new-form"
        backdrop="static"
      >
        {/* header start */}
        <CustomModalTitle
          title={"NEW PARTNER"}
          redirectFun={() => handleCloseRedirectNav()}
        />
        {/* header end*/}
        <Modal.Body className="px-6">
          {/* {set a loader} */}
          {isSuggestionListLoading && (
            <div
              className="d-flex justify-content-center"
              style={{
                zIndex: 1,
                position: "absolute",
                top: "45%",
                left: "50%",
                transform: "translate(-50%,-50%)",
              }}
            >
              <Spinner animation="grow" />
            </div>
          )}
          <Form>
            <Row>
              <Form.Group as={Row} className="align-items-center d-flex">
                <Form.Label column sm={4} className="new-form mb-0 ">
                  Add Partner with <span style={{ color: "red" }}>*</span>
                </Form.Label>

                <Col sm={4}>
                  <Form.Check
                    type="radio"
                    id="business"
                    label="Business Partner Code"
                    name="partnerType"
                    value="business"
                    checked={selectedPartnerType === "business"}
                    onChange={(e) => setSelectedpartnerType(e.target.value)}
                    className="custom-radio align-items-center"
                  />
                </Col>

                <Col sm={4}>
                  <Form.Check
                    type="radio"
                    id="manual"
                    label="Manual"
                    name="partnerType"
                    value="manual"
                    checked={selectedPartnerType === "manual"}
                    onChange={(e) => setSelectedpartnerType(e.target.value)}
                    className="align-items-center custom-radio"
                  />
                </Col>
              </Form.Group>
            </Row>
            {selectedPartnerType === "business" && (
              <>
                <Row className="mt-3">
                  <Col>
                    <label for="Bpcode" className="new-form mb-0">
                      Business Partner Code
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerInputFilter
                      placeholder={"BpCode"}
                      name={"BpCode"}
                      selectedOption={partnerCodeInput}
                      minLength={10}
                      handleFilterChange={handleInputChange}
                      isDisabled={isSuggestionListLoading}
                    />
                    {isSubmit?.business && !partnerCodeInput && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"partner full name field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="partner" className="new-form mb-0">
                      Partner Full Name
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerInputFilter
                      placeholder={"Partner Name"}
                      name={"partnerName"}
                      selectedOption={partnerNameInput}
                      // selectedOption={uoCodeSelectOption}
                      isSearchable={true}
                      minLength={30}
                      handleFilterChange={handleInputChange}
                      isDropdownIndicator={false}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty("partnerFullName") || true}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "partnerFullName"
                      )}
                    />
                    {isSubmit?.business && !partnerNameInput && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"partner full name field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col>
                    <label for="UoCode" className="new-form mb-0">
                      Ulitimate OwnerCode
                      {levelOfInfluence?.value === "Y" && (
                        <span style={{ color: "red" }}>&nbsp;*</span>
                      )}
                    </label>
                    <PartnerInputFilter
                      selectedOption={uoCodeInput}
                      placeholder={"UO Code"}
                      name={"UoCode"}
                      // selectedOption={uoCodeSelectOption}
                      isSearchable={true}
                      handleFilterChange={handleInputChange}
                      isDropdownIndicator={false}
                      minLength={10}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty("groupCode")}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "groupCode"
                      )}
                    />
                    {isSubmit?.business &&
                      levelOfInfluence?.value === "Y" &&
                      !uoCodeInput && (
                        <span style={{ color: "red" }}>
                          &nbsp;
                          {"Partner type field is required"}
                        </span>
                      )}
                  </Col>
                  <Col>
                    <label for="partnerType" className="new-form mb-0">
                      Partner Type
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"partnerType"}
                      filterOptions={partnerType}
                      name={"partnerType"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={partnerTypeSelection}
                      isDropdownIndicator={true}
                    />
                    {isSubmit?.business && !partnerTypeSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Partner type field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col>
                    <label for="category" className="new-form mb-0">
                      Category
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Category"}
                      filterOptions={
                        partnerAutoSuggestionList.category
                          ? null
                          : categoriesFilter
                      }
                      name={"category"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={categorySelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('category')}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "category"
                      )}
                    />
                    {isSubmit?.business && !categorySelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Category field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="segment" className="new-form mb-0">
                      Segment
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Segment"}
                      filterOptions={segmentFilter}
                      name={"segment"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={segmentSelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('segment')}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "segment"
                      )}
                    />
                    {isSubmit?.business && !segmentSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Segment field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col>
                    <label for="geoScope" className="new-form mb-0">
                      Geographical Scope
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Geographical Scope"}
                      name={"geoScope"}
                      filterOptions={globalScope}
                      handleFilterChange={handleFilterChange}
                      selectedOption={geoScopeSelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('geoScope')}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "geoScope"
                      )}
                    />
                    {isSubmit?.business && !geoScopeSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Geographical Scope field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="gaFlag" className="new-form mb-0">
                      Global Account
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Global Account"}
                      filterOptions={GlobalAccount}
                      name={"gaFlag"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={gaFlagSelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('gaFlag')}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "gaFlag"
                      )}
                    />
                    {isSubmit?.business && !gaFlagSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Global Account field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="gaFlag" className="new-form mb-0">
                      Level Of Influence
                    </label>
                    <PartnerFilter
                      // filterOptions={strategicAccount}
                      placeholder={"Level of influence"}
                      name={"levelofInfluence"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={
                        levelOfInfluence
                          ? levelOfInfluence
                          : { value: "NA", label: "NA" }
                      }
                      isDropdownIndicator={true}
                      isDisabled={handleDisabledOption(
                        partnerAutoSuggestionList,
                        "levelofInfluence"
                      )}
                    />
                  </Col>
                </Row>
              </>
            )}
            {selectedPartnerType === "manual" && (
              <>
                <Row className="mt-3">
                  <Col>
                    <label for="partner" className="new-form mb-0">
                      Partner Full Name
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerInputFilter
                      placeholder={"Partner Name"}
                      name={"partnerName"}
                      selectedOption={partnerNameManualInput}
                      // selectedOption={uoCodeSelectOption}
                      isSearchable={true}
                      minLength={30}
                      handleFilterChange={handleInputChange}
                      isDropdownIndicator={false}
                    />
                    {isSubmit?.manual && !partnerNameManualInput && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Partner Name field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="partnerType" className="new-form mb-0">
                      Partner Type
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"partnerType"}
                      filterOptions={partnerTypeManual}
                      name={"partnerType"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={partnerTypeManualSelection}
                      isDropdownIndicator={true}
                    />
                    {isSubmit?.manual && !partnerTypeManualSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Partner type field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col>
                    <label for="category" className="new-form mb-0">
                      Category
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Category"}
                      filterOptions={categoryManualOptions}
                      name={"category"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={categoryManualSelection}
                      isDropdownIndicator={true}
                    />
                    {isSubmit?.manual && !categoryManualSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Category field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="segment" className="new-form mb-0">
                      Segment
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Segment"}
                      filterOptions={segmentManualOptions}
                      name={"segment"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={segmentManualSelection}
                      isDropdownIndicator={true}
                    />
                    {isSubmit?.manual && !segmentSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Segment field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col>
                    <label for="geoScope" className="new-form mb-0">
                      Geographical Scope
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Geographical Scope"}
                      name={"geoScope"}
                      filterOptions={globalScope}
                      handleFilterChange={handleFilterChange}
                      selectedOption={geoScopeManualSelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('geoScope')}
                      //   isDisabled={handleDisabledOption(
                      //     partnerAutoSuggestionList,
                      //     "geoScope"
                      //   )}
                    />
                    {isSubmit?.manual && !geoScopeSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Geographical Scope field is required"}
                      </span>
                    )}
                  </Col>
                  <Col>
                    <label for="gaFlag" className="new-form mb-0">
                      Global Account
                      <span style={{ color: "red" }}>&nbsp;*</span>
                    </label>
                    <PartnerFilter
                      placeholder={"Select Global Account"}
                      filterOptions={GlobalAccount}
                      name={"gaFlag"}
                      handleFilterChange={handleFilterChange}
                      selectedOption={gaFlagManualSelection}
                      isDropdownIndicator={true}
                      // isDisabled={partnerAutoSuggestionList.hasOwnProperty('gaFlag')}
                      //   isDisabled={handleDisabledOption(
                      //     partnerAutoSuggestionList,
                      //     "gaFlag"
                      //   )}
                    />
                    {isSubmit?.manual && !gaFlagManualSelection?.value && (
                      <span style={{ color: "red" }}>
                        &nbsp;
                        {"Global Account field is required"}
                      </span>
                    )}
                  </Col>
                </Row>
              </>
            )}
            <div className="d-flex justify-content-center mt-7">
              <Button
                size="xl"
                className="btn btn-lg btn-primary"
                onClick={() => handleCreatePartner(selectedPartnerType)}
              >
                Create Partner
                {isPartnerCreationLoading && (
                  <Spinner
                    animation="border"
                    variant="light"
                    size="sm"
                    className="ms-2"
                  />
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default NewPartnerForm;
