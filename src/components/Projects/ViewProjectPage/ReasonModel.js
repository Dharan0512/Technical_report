import React, {  useCallback, useEffect, useMemo, useState } from "react";
import { Button, Form, Modal, Spinner } from "react-bootstrap";
import { ReactComponent as CloseBtn } from "../../../assets/images/icons/close-btn.svg";
import { IconAlertOctagonFilled } from "@tabler/icons-react";
import Select,{components} from "react-select";
import { toast } from "react-toastify";
import { formatDate, getCurrentDate } from "../../../utils/formatedDates";
import { getUserId } from "../../Common/utils/localStorage";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { Row, Col, OverlayTrigger, Tooltip } from "react-bootstrap";
import {
  IconCloud,
  IconSunFilled,
  IconCloudRain,
  IconCloudBolt,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const AUTOCLOSE = 3000;
const notify = (str) => {
  toast(str);
};
const errorNotify = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const successNotify = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};

/**
 * Scalable ReasonModal component for different modules
 * @param {Object} props Component props
 * @param {Function} props.onClose Function to close the modal
 * @param {string} props.type Action type (Block, Unblock, Cancel, Delete, etc.)
 * @param {string} props.reason Base reason text
 * @param {Object} props.data Additional data to pass to actions
 * @param {number} props.limit Character limit for reason text
 * @param {Object} props.ids IDs related to the action
 * @param {string} props.module Current module ('enrichment', 'onboarding', 'project')
 * @param {Object} props.services Service methods mapped to the current module
 * @param {Object} props.context Current module's context data
 * @param {boolean} props.isLoading Loading state for the action
 * @param {Function} props.refreshData Function to refresh data after action
 */
const ReasonModal = ({
  onClose,
  type,
  reason = "",
  data = {},
  limit = 1000,
  ids = {},
  module = "enrichment",
  services = {},
  context = {},
  isLoading = false,
  refreshData="",
  requestInformation,
}) => {

   const navigate = useNavigate();
  const { loadBlockCancelOptions, loadBlockCancelLoading } =
    useBoardingContext();
  // Normalize reason text to ensure consistency in field names
  const normalizedReason =
    reason.toLowerCase() === "cancell" ? "cancel" : reason.toLowerCase();

  // State management
  const [formData, setFormData] = useState({
    productId: ids?.prodId?.toString(),
    requestId: ids?.reqId?.toString(),
    userId: getUserId(),
    effectiveDate: getCurrentDate(),
    weather: ids?.weather,
  });
  const [limitReached, setLimitReached] = useState(false);
  const [valueFrom, onChangeFrom] = useState(getCurrentDate());
  const [charCount, setCharCount] = useState(0);
  const [responsiblePartySelect, setResponsibleParty] = useState("");
  const [showReasonField, setShowReasonField] = useState(false);

  // Common responsible party options for all modules
  const commonOptions = [
    { value: "C", label: "Customer" },
    { value: "E", label: "E-Commerce" },
    { value: "I", label: "IT" },
  ];

  // Module-specific responsible party options
  const moduleSpecificOptions = {
    enrichment: [
      { value: "G", label: "Global Accounts" },
      { value: "O", label: "Others" },
      { value: "P", label: "Platform" },
    ],
    onboarding: [],
    project: [
      { value: "P", label: "Project Manager" },
      { value: "D", label: "Development" },
      { value: "B", label: "Business" },
      { value: "O", label: "Others" },
    ],
  };

  // Combine common and module-specific options
  const options = [...commonOptions, ...(moduleSpecificOptions[module] || [])];

  // Custom styles for Select component
  const customStyles = {
    control: (provided) => ({
      ...provided,
      height: "20px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      height: "20px",
      color: "rgb(4,36,106)",
    }),
  };

  // Get reasons based on selected party type
  const getReasonsByPartyType = useCallback(
    (selectedPartyType) => {
      if (!loadBlockCancelOptions) return [];

      const party = loadBlockCancelOptions.find(
        (item) => item.partyType === selectedPartyType
      );
      return party
        ? party.reasons.map((reason) => ({
            ...reason,
            label: reason.reason,
            value: reason.reason,
          }))
        : [];
    },
    [loadBlockCancelOptions]
  );

  // Get responsible party options
  const getResponsiblePartyOption = useCallback(() => {
    if (!loadBlockCancelOptions) return options;

    return loadBlockCancelOptions.map((item) => ({
      value: item?.partyTypeId || item?.partyType[0],
      label: item?.partyType,
    }));
  }, [loadBlockCancelOptions, options, loadBlockCancelLoading]);

  const [selectReasponsibleParty, setSelectResponsibleParty] = useState(
    getResponsiblePartyOption()
  );
  const [selectedReasons, setSelectedReason] = useState(
    getReasonsByPartyType(responsiblePartySelect)
  );

  // Handle input text change
  const handleInputChange = (e) => {
    const inputText = e.target.value;
    const charCount = inputText.length;
    if (inputText.length <= Number(limit)) {
      setFormData({ ...formData, [e.target.name]: e.target.value });
      setCharCount(charCount);
      setLimitReached(false);
    } else {
      setLimitReached(true);
    }
  };

  const renderWeatherField = ({ handleSelect, formData }) => (
    <Form.Group className="mb-3 mt-3" aria-required>
      <Row className="g-2">
        {[
          {
            type: "Sunny",
            icon: <IconSunFilled size={55} color="#facc15" />,
            bg: "bg-light-green-200",
          },
          {
            type: "Cloudy",
            icon: <IconCloud size={55} color="#60a5fa" />,
            bg: "bg-yellow-100",
          },
          {
            type: "Rainy",
            icon: <IconCloudRain size={55} color="#3b82f6" />,
            bg: "bg-yellow-100",
          },
          {
            type: "Stormy",
            icon: <IconCloudBolt size={55} color="#ef4444" />,
            bg: "bg-yellow-100",
          },
        ].map((weather) => (
          <Col key={weather.type} xs={3} className="text-center">
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{weather.type}</Tooltip>}
            >
              <div
                className={`p-2 border rounded ${
                  formData.weather === weather.type ? "border-primary" : ""
                }`}
                onClick={() => handleSelect("weather", weather.type)}
              >
                <div className={`${weather.bg} p-2 rounded position-relative`}>
                  <div className="cloud-icon mx-auto">{weather.icon}</div>
                </div>
                <Form.Check
                  type="radio"
                  name={weather?.type}
                  checked={formData.weather === weather.type}
                  // disabled={}
                  onChange={() => handleSelect("weather", weather.type)}
                />
              </div>
            </OverlayTrigger>
          </Col>
        ))}
      </Row>
    </Form.Group>
  );

  // Handle select dropdown change
  const handleSelectChange = (e, label) => {
    if (label.action === "clear" && e === null) {
      if (label.name === `${normalizedReason}edReasonParty`) {
        setResponsibleParty("");
        setSelectedReason([]);

        // Clear the reason field when party is cleared
        handleSelectChange(null, {
          action: "clear",
          name: `${normalizedReason}edReason`,
        });
      }

      if (label.name === `${normalizedReason}edReason`) {
        setShowReasonField(false);
      }

      setFormData({ ...formData, [label.name]: "" });
    } else {
      if (label.name === `${normalizedReason}edReasonParty`) {
        const newReasons = getReasonsByPartyType(e.label);
        setSelectedReason(newReasons);
        setResponsibleParty(e.label);
      }

      if (e && e.value === "Others") {
        setShowReasonField(true);
      } else if (label.name === `${normalizedReason}edReason`) {
        setShowReasonField(false);
      }

      if (label.name) {
        setFormData({ ...formData, [label.name]: e.value });
      } else {
        setFormData({ ...formData, [e.label]: e.value });
      }
    }
  };

  // Handle date input change
  const handleFromDateInput = (e) => {
    const date = formatDate(e.target.value);
    onChangeFrom(e.target.value);
    setFormData({ ...formData, [e.target.name]: date});
  };

  // Get modal title based on action type
  const getModalTitle = () => {
    const actionMap = {
      Blocked: "Block Reason",
      Block: "Block Reason",
      Unblock: "Unblock Reason",
      Resume: "Unblock Reason",
      Cancell: "Cancel Reason",
      Cancel: "Cancel Reason",
      CancelRequest: "Cancel Reason",
      Delete: "Delete Reason",
      deleteEnrichmentRequeset: "Delete Reason",
      deleteOnboardingRequest: "Delete Reason",
      deleteProjectRequest: "Delete Reason",
      "Onboard Block": "Block Reason",
      "Onboard Unblock": "Unblock Reason",
      "Onboard Cancel": "Cancel Reason",
      "Project Block": "Block Reason",
      "Project Unblock": "Unblock Reason",
      "Project Cancel": "Cancel Reason",
    };

    return actionMap[type] || `${type} Reason`;
  };

  const handleWeatherSelect = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // Get the field name for the reason party
  const getReasonPartyFieldName = () => {
    if (type.toLowerCase() === "unblock" || type === "Resume") {
      return "unblockReasonParty";
    }
    return `${normalizedReason}edReasonParty`;
  };

  // Get the field name for the reason text
  const getReasonFieldName = () => {
    if (type.toLowerCase() === "unblock" || type === "Resume") {
      return "unblockReason";
    }
    return `${normalizedReason}edReason`;
  };
  // Handle form submission
  const handleSubmit = (onClose) => {
    // Check minimum character requirement for reasons
    const reasonFieldName = getReasonFieldName();
    if (
      showReasonField &&
      (!formData[reasonFieldName] || formData[reasonFieldName].length < 10)
    ) {
      errorNotify("Reason should be greater than 10 characters");
      return;
    }

    // Prepare form data for products action api calls
    const commonPayload = {
      ...formData,
      ...data,
      userId: formData.userId,
      effectiveDate: formData.effectiveDate,
    };

    // Map action type to appropriate service method based on module
    const serviceActions = {
      enrichment: {
        Block: () => services.blockEnrichmentProduct(formData),
        Blocked: () =>
          services.onHoldEnrichmentRequest({
            reasonParty: formData[getReasonPartyFieldName()],
            reason: formData[getReasonFieldName()],
            updatedAt: formData.effectiveDate,
            userId: formData.userId,
            requestId: ids.reqId || context?.id,
          }),
        Unblock: () => services.unblockEnrichProduct(formData),
        Resume: () =>
          services.unBlockEnrichmentRequest({
            updatedAt: formData.effectiveDate,
            userId: formData.userId,
            requestId: ids.reqId || context?.id,
          }),
        Cancell: () => services.cancelEnrichmentProduct(formData),
        CancelRequest: () =>
          services.cancelEnrichmentRequest({
            reasonParty: formData[getReasonPartyFieldName()],
            reason: formData[getReasonFieldName()],
            userId: parseInt(formData.userId),
            requestId: ids.reqId || context?.id,
            updatedAt: formData.effectiveDate,
          }),
        Delete: () =>
          services.deleteGroupLevelExistingList({
            ...data,
            reason: formData[getReasonFieldName()],
            apCode: ids.layer ? context?.platformApCode : context?.code,
          }),
        deleteEnrichmentRequeset: () =>
          services.deleteEnrichmentRequest(
            {
              ...data,
              reason: formData[getReasonFieldName()],
              reasonParty: formData[getReasonPartyFieldName()],
              updatedAt: formData.effectiveDate,
              userId: formData.userId,
            },
            ids.reqId || context?.id
          ),
      },
      onboarding: {
        Block: () =>
          services.onboardingProductBlock({
            ...commonPayload,
            environment: ids.env,
          },onClose),
        Blocked: () =>
          services.onboardingRequestBlock({
            userId: formData.userId,
            requestId: ids.reqId,
            blockedReasonParty: formData[getReasonPartyFieldName()],
            blockedReason: formData[getReasonFieldName()],
            effectiveDate: formData.effectiveDate,
          }),
        Unblock: () =>
          services.onboardingProductUnBlock({
            ...commonPayload,
            environment: ids.env,
          }),
        Resume: () =>
          services.onboardingRequestUnBlock({
            effectiveDate: formData.effectiveDate,
            userId: formData.userId,
            requestId: ids.reqId,
            comment: formData[getReasonFieldName()],
          }),
        Cancell: () =>
          services.onboardingProductCancel({
            ...commonPayload,
            environment: ids.env,
            effectiveDate: new Date().toISOString().split("T")[0],
          },onClose),
        CancelRequest: () =>
          services.onboardingRequestCancel({
            userId: formData.userId,
            requestId: ids.reqId,
            CancelReasonParty: formData[getReasonPartyFieldName()],
            cancelledReason: formData[getReasonFieldName()],
            effectiveDate: formData.effectiveDate,
          }),
        Delete: () =>
          services.deleteOnboardExistingPartnersList({
            ...data,
            reason: formData[getReasonFieldName()],
            environment: data?.env,
          }),
      },
      project: {
        // 'Blocked': () => services.projectProductBlock({...commonPayload}),
        Block: () =>
          services.projectRequestBlock({
            userId: formData.userId,
            requestId: ids.reqId,
            blockedReasonParty: formData[getReasonPartyFieldName()],
            blockedReason: formData[getReasonFieldName()],
            effectiveDate: formData.effectiveDate,
            weather: formData?.weather,
          }),
        // 'Unblock': () => services.projectProductUnBlock({...commonPayload}),
        Resume: () =>
          services.projectRequestUnBlock({
            effectiveDate: formData.effectiveDate,
            userId: formData.userId,
            requestId: ids.reqId,
            comment: formData[getReasonFieldName()],
          }),
        Cancell: () => 
          services.projectRequestCancel({
            userId: formData.userId,
            requestId: ids.reqId,
            cancelReasonParty: formData[getReasonPartyFieldName()],
            cancelReason: formData[getReasonFieldName()],
            cancelledAt: formData?.effectiveDate,
        }),
        CancelRequest: () =>
          services.projectRequestCancel({
            userId: formData.userId,
            requestId: ids.reqId,
            cancelReasonParty: formData[getReasonPartyFieldName()],
            cancelReason: formData[getReasonFieldName()],
            cancelledAt: formData?.effectiveDate,
          }),
        Delete: () =>
          services.deleteProjectRequest({
            ...data,
            reason: formData[getReasonFieldName()],
            requestId: ids.reqId,
          },    {
      onSuccess: () => navigate("/v2/projects"),
    }),
      },
    };

    // Execute the appropriate action
    try {
      const moduleActions = serviceActions[module];
      if (moduleActions && moduleActions[type]) {
        moduleActions[type]();
      } else {
        console.error(`No action defined for ${module}/${type}`);
      }
    } catch (error) {
      console.error("Error executing action:", error);
      errorNotify("An error occurred while processing your request");
    }
  };

  // Update state when module context changes
  useEffect(() => {
    // Load reasons for the current action type if onboarding module
    if (module === "onboarding" || module === "project") {
      const reasonType =
        normalizedReason === "cancell" ? "cancel" : normalizedReason;
      services.getAllRequestsReasonType?.({ reasontype: reasonType });
    }
  }, [module]);

  // Close modal when operation completes successfully
  useEffect(() => {
    if (context.showAlert && context.setColor === "green") {
      onClose();
      if (refreshData) refreshData();
      if (type === "deleteEnrichmentRequeset") {
        context.navigate?.("/v2/enrichment");
      }
    }
  }, [context.showAlert, context.setColor]);

  // Initialize the modal with default settings
  useEffect(() => {
    setShowReasonField(type === "Delete" || type === "Resume");
  }, [type]);

  useEffect(() => {
    // const reasonType = getReasonsByPartyType(responsiblePartySelect)
    setSelectedReason(getReasonsByPartyType(responsiblePartySelect));
    setSelectResponsibleParty(getResponsiblePartyOption());
    
  }, [responsiblePartySelect, loadBlockCancelOptions]);

  return (
    <CustomModal
      show
      onHide={()=>onClose()}
      centered
      backdrop="static"
      className="modal-small"
    >
      <CustomModalTitle
        redirectFun={() => onClose()}
        title={getModalTitle().toLocaleUpperCase()}
      />
      <CustomModalBody>
        {/* Responsible Party Selection */}
        {type !== "Delete" && type !== "Unblock" && type !== "Resume" && (
          <div className="mt-3">
            <label>Responsible Party</label>
            <span style={{ color: "red" }}>&nbsp;*</span>
            <Select
              classNamePrefix="react-select"
              options={selectReasponsibleParty}
              onChange={(e, prev) => handleSelectChange(e, prev)}
              name={getReasonPartyFieldName()}
              styles={customStyles}
              // components={{ LoadingIndicator: CustomLoadingIndicator }}
              required
              isSearchable
              isClearable
              id="reasonParty"
              isLoading={loadBlockCancelLoading}
            />
          </div>
        )}

        {/* Reason Selection */}
        {responsiblePartySelect && selectedReasons?.length >= 1 && (
          <div className="mt-3">
            <label>Reason</label>
            <span style={{ color: "red" }}>&nbsp;*</span>
            <Select
              options={selectedReasons}
              classNamePrefix="react-select"
              onChange={(e, prev) => handleSelectChange(e, prev)}
              styles={customStyles}
              required
              isClearable
              isSearchable={false}
              id="reason"
              name={getReasonFieldName()}
              isLoading={loadBlockCancelLoading}
            />
          </div>
        )}

        {type === "Block" &&
          ids.id === "weather" &&
          renderWeatherField({ handleSelect: handleWeatherSelect, formData })}

        {/* Comments/Reason Text Area */}
        {(showReasonField ||
          type === "Unblock" ||
          type === "Resume" ||
          type === "Delete") && (
          <div>
            <div className="mt-3">
              <div className="d-flex">
                <label>Comment</label>
                <span style={{ color: "red" }}>&nbsp;*</span>
              </div>
              <textarea
                style={{ width: "100%", height: "110px" }}
                className="form-control"
                name={getReasonFieldName()}
                onChange={handleInputChange}
                disabled={false}
                minLength={10}
                maxLength={limit}
                id="reason"
              ></textarea>
              {!limitReached && (
                <div className="mt-1">
                  <i>
                    {`Enter the reason for ${normalizedReason} ${
                      type === "Blocked" || type === "CancelRequest"
                        ? "request"
                        : "product"
                    }, should contain 10 character`}
                  </i>
                </div>
              )}
              {limitReached && (
                <div>
                  <p style={{ color: "red" }} className="mt-1">
                    <IconAlertOctagonFilled size={22} />
                    &nbsp;Character limit of {limit} reached
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Effective Date */}
        <div className="mt-3">
          <label>Effective Date</label>
          <span style={{ color: "red" }}>&nbsp;*</span>
          <Form.Control
            as={"input"}
            className="form-inputbox"
            id="effectiveDate"
            type="date"
            name="effectiveDate"
            disabled={
              normalizedReason === "delete" ||
              type === "Delete" ||
              normalizedReason === "unblock" ||
              type === "Resume" || type === "Cancell"
            }
            max={getCurrentDate()}
            onChange={(e) => handleFromDateInput(e)}
            onClick={(e) => e.target.showPicker && e.target.showPicker()}
            value={
              normalizedReason === "delete" ||
              type === "Delete" ||
              normalizedReason === "unblock" ||
              type === "Resume" || type === "Cancell"
                // ? new Date().toISOString().split("T")[0]
                ? getCurrentDate() 
                : valueFrom || ""
            }
          />
        </div>

        {/* Submit Button */}
        <div className="mt-5 d-flex justify-content-center">
          <Button
            variant="danger"
            key={1}
            name="submit-reason"
            onClick={()=>handleSubmit(onClose)}
            disabled={isLoading}
          >
            <span className="px-0 firstCharCapitalize">
              {normalizedReason === "delete"
                ? "Confirm"
                : normalizedReason === "cancel"
                ? "Cancel"
                : normalizedReason?.charAt(0).toUpperCase() +
                  normalizedReason?.slice(1)}
              <span className="px-1">
                {isLoading && (
                  <Spinner as="span" animation="border" size="sm" />
                )}
              </span>
            </span>
          </Button>
        </div>
      </CustomModalBody>
    </CustomModal>
  );
};

export default ReasonModal;
