import React, { useEffect, useMemo, useState } from "react";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import { Card } from "react-bootstrap";
import { IconCircleFilled, IconEdit, IconGlobe } from "@tabler/icons-react";
// import DescriptonList from '../../Common/Description/DescriptonList';
// import Description from '../../Common/Description/Description';
import { useAuthValidator } from "../../../utils/validators";
import SkeletonLoading from "../../Common/SkeletonLoading";
import { useParams } from "react-router-dom";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import PropTypes from "prop-types";
import CustomRow from "../../Common/BootStrap/Row";
import CustomCol from "../../Common/BootStrap/Col";
import { property } from "lodash";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
// import EditOnboardingForm from '../Form/EditOnboardingForm';
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import DescriptionList from "../InformationCard/DescriptionList";
import Description from "../InformationCard/Description";
import EditProjectForm from "../Form/EditProjectForm";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import EditProjectTag from "../InformationCard/ProjectTag";
import { getUserId } from "../../Common/utils/localStorage";
const currentDomain = REDIRECTDOMAIN;

const statusMapper = {
  50: ["success", "Completed"],
  30: ["warning", "In-progress"],
  10: ["info", "New"],
  20: ["secondary", "Assigned"],
  40: ["danger", "Blocked"],
};

// const Description = ({ dt, dd, status, flag, testId,carrier }) => {
//   return (
//     <CustomRow className="mb-2" data-testid={testId}>
//       <CustomCol xs={5} className="text-muted">
//         <span style={{ fontWeight: "500", userSelect: "none" }}>{dt}:</span>
//       </CustomCol>
//       <CustomCol xs={7}>
//         {status ? (
//           <div className="d-flex align-items-center">
//             <IconCircleFilled className={`text-${status[0]} me-1`} size={10} />
//             <span>{status[1]}</span>
//           </div>
//         ) : flag ? (
//           <div className="d-flex align-items-center">
//             {flag === "www"? (
//               <>
//               <FontAwesomeIcon icon={faGlobe} size="lg" />
//               &nbsp;
//               <span style={{ fontWeight: "500" }}>{dd}</span>
//               </>
//             ) :(
//               <>
//             <span className={`me-1 flag flag-sm flag-country-${flag}`}></span>
//             <span style={{ fontWeight: "500" }}>{dd}</span>
//               </>
//             )}
//           </div>
//         ) : carrier ? (
//           <div>
//             <span className="d-flex flex-row">
//                     {carrier.map((id, index) => {
//                       return (
//                         <img
//                           className="w-4 mx-1"
//                           key={index}
//                           src={`https://${currentDomain}/images/logo/carrier-logo/icons/h25/${id}.png`}
//                         />
//                       );
//                     })}
//                   </span>
//           </div>
//         ) : (
//           <span style={{ fontWeight: "500", userSelect: "none" }}>
//             {dd || "-"}
//           </span>
//         )}
//       </CustomCol>
//     </CustomRow>
//   );
// };

// Description.propTypes = {
//   dt: PropTypes.string.isRequired,
//   dd: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
//   status: PropTypes.array,
//   flag: PropTypes.string,
//   testId: PropTypes.string,
// };

// // Description List wrapper component
// const DescriptionList = ({ children, className }) => {
//   return <div className={`px-3 py-2 ${className || ""}`}>{children}</div>;
// };

// DescriptionList.propTypes = {
//   children: PropTypes.node.isRequired,
//   className: PropTypes.string,
// };

const ViewProjectsInformationCard = ({
  title,
  loaderCount = 12,
  loaderCountHeight = 22,
  requestInformation,
  loader,
  className,
  cardClassName,
  customFields,
  customStatusHandler,
  testId,
  defaultFieldMappings,
  editProjectData,
}) => {
    const {setColor,projectFilterTags,isProjectFilterLoading,viewProjectsDetails,updateProjectTags,isTagsUpdateLoading}= useProjectContext();
    const {tags=""} = viewProjectsDetails || {};
  const { id } = useParams();
  const { hasPermission } = useAuthValidator();
  const hasProjectFullAccess = hasPermission("PROJECTS_FULLACCESS");
  const [isHover, setIsHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showEditTagModal,setEditTagModal] = useState(false);
  const [defaultTagValue,setDefaultTagValue] = useState([]);
  const projectTagsOptions = projectFilterTags;
  
  const handleStatus = (status) => {
    if (!status) return ["secondary", "Unknown"];

    // Allow custom status handling if provided
    if (customStatusHandler) {
      const customStatus = customStatusHandler(status);
      if (customStatus) return customStatus;
    }

    return statusMapper[status.id] || ["secondary", status.value || "Unknown"];
  };
  
  const fieldMappings = useMemo(() => {
    if (!customFields) return defaultFieldMappings;

    // Find custom field overrides and new fields
    const mergedFields = [...defaultFieldMappings];

    customFields.forEach((customField) => {
      const existingIndex = mergedFields?.findIndex(
        (field) => field.key === customField.key
      );

      if (existingIndex >= 0) {
        // Override existing field
        mergedFields[existingIndex] = {
          ...mergedFields[existingIndex],
          ...customField,
        };
      } else {
        // Add new field
        mergedFields.push(customField);
      }
    });

    return mergedFields;
  }, [customFields]);

  const isEnchancement = requestInformation?.projectType?.id;
  const channelValue = requestInformation?.channel?.value;
  const visibleFields = useMemo(() => {
    return fieldMappings.filter((field) => {
      // Only show customerOnboardingId if channel is API
    
      if (field.key === "customerOnboardingId") {
        return channelValue === "API";
      }
      if(field.key === "title"){
        return isEnchancement === "EN";
      }
      return true;
    });
  }, [fieldMappings, channelValue]);

  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };

  const handleEditForm = () => {
    setShowModal(true);
  };

  const renderLoading = () => {
    return (
      <SkeletonLoading
        count={loaderCount}
        height={loaderCountHeight}
        width={"90%"}
        style={{ marginTop: "8px",marginLeft:"10px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };

  const handleSelectChange = (e)=>{
    setDefaultTagValue(e)
  }

  const handleSubmit = ()=>{
    const getTagsValue = defaultTagValue?.map(id=>id.value).join(",")
    const getTagsLabel = defaultTagValue?.map(id=>id.label).join(",")
    if(getTagsValue === ""){
      updateProjectTags(id,{userId:getUserId()})
    }else{
      updateProjectTags(id,{userId:getUserId(),projectTags:getTagsValue},getTagsLabel)
    }
  }

  useEffect(()=>{
    if(setColor === "green"){
      setShowModal(false);
      setEditTagModal(false);
    }
  },[setColor])

  useEffect(()=>{
    if(tags && projectFilterTags){
      const tagNamesArray = tags.split(",");
      const selectedTags = tagNamesArray.map(tagName => {
  const matched = projectFilterTags.find(tag => tag.label === tagName.trim());
  return matched ? { label: matched.label, value: matched.value } : null;
}).filter(Boolean);

    setDefaultTagValue(selectedTags)
    }
  },[tags,projectFilterTags])

  return (
    <>
    {showEditTagModal && (
      <EditProjectTag
        handleClose={()=>setEditTagModal(false)}
        onSubmit={handleSubmit}
        show={showEditTagModal}
        onSubmitLoader={isTagsUpdateLoading}
        loader={isProjectFilterLoading}
        options={projectTagsOptions}
        handleSelectChange={handleSelectChange}
        value={defaultTagValue}
      />
    )}
      {showModal &&  (
        <EditProjectForm
          handleClose={() => {
            setShowModal(false);
          }}
          onSubmit={() => {}}
          show={showModal}
        />
      )}
      <CustomCard
        onMouseOver={handleIsHover}
        onMouseOut={handleIsHoverOut}
        className="mb-4 border-0"
        xs={5} md={5} lg={5} xl={5} xxl={5}
      >
        <CustomCardTitle>
          <div className="d-flex justify-content-between">
            <h3 className="titles mb-3 text-uppercase fw-bold">{title}</h3>
            {isHover  &&
              // (hasProjectFullAccess && requestInformation?.status !== "Completed" || !isOnboardingDataLoading ? (
              (hasProjectFullAccess && 
              requestInformation?.channel?.value === "EDI" && 
              ["10","20","30","In-Progress","To be Started","New"].includes(requestInformation?.status?.id) ||
              requestInformation?.channel?.value === "API" && !["ND"].includes(requestInformation?.projectType?.id) && ["10","20","30","In-Progress","To be Started","New"].includes(requestInformation?.status?.id)
              ?
               (
                <IconEdit onClick={handleEditForm} className={"icon-eye"} />
              ) : (
                <IconEdit className="icon-eye-disabled" />
              ))}
          </div>
        </CustomCardTitle>
        <CustomCardBody className="p-0">
          {loader ? (
            renderLoading()
          ) : (
            <>
              <DescriptionList className={className}>
                {visibleFields.map((field, index) => {
                  try {
                    let value = requestInformation[field?.key];
                    let displayValue = "-";
                    let status = null;
                    let flag = null;
                    let carrier = null;
                    let tags = ""
                    let link = ""

                    switch (field.type) {
                      case "object":
                        displayValue = value?.[field.property] || "-";
                        break;
                      case "status":
                        status = field.statusCheck
                          ? field.statusCheck(value)
                          : handleStatus(value);
                        break;
                      case "carrier":
                        carrier = value?.split(",") || ["-"];
                        break;
                      case "flag":
                        displayValue = value || "-";
                        flag = value?.toLowerCase() || "-";
                        break;
                      case "text":
                        displayValue = value || field.defaultValue || "-";
                        break;
                      case "tags":
                        tags = value?.split(",") || value || field?.defaultValue || ["-"];
                        break;
                      case "link":
                        link = value;
                        break;
                      default:
                        if (typeof value === "object" && value !== null) {
                          displayValue = value?.value || JSON.stringify(value); // fallback if no `.value` key
                        } else {
                          displayValue = value || field.defaultValue || "-";
                        }
                    }

                    return (
                      <Description
                        key={`${field.key}-${index}`}
                        dt={field.label}
                        dd={displayValue}
                        status={status}
                        flag={flag}
                        testId={`${testId}-field-${field.key}`}
                        carrier={carrier||null}
                        tags={tags}
                        link={link}
                        isHover={isHover}
                        onTagsEdit={()=>setEditTagModal(true)}
                      />
                    );
                  } catch (error) {
                    console.error(`Error rendering field ${field.key}:`, error);
                    return (
                      <Description
                        key={`${field.key}-${index}`}
                        dt={field.label}
                        dd="Error"
                        testId={`${testId}-field-${field.key}-error`}
                      />
                    );
                  }
                })}
              </DescriptionList>
            </>
          )}
        </CustomCardBody>
      </CustomCard>
    </>
  );
};

ViewProjectsInformationCard.prototype = {
  requestInformation: PropTypes.object,
  className: PropTypes.string,
  cardClassName: PropTypes.string,
  customFields: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["text", "object", "status", "flag"]).isRequired,
      property: PropTypes.string,
      defaultValue: PropTypes.string,
      statusCheck: PropTypes.func,
    })
  ),
  customStatusHandler: PropTypes.func,
  testId: PropTypes.string,
};

ViewProjectsInformationCard.defaultProps = {
  testId: "request-info-card",
};

export default ViewProjectsInformationCard;
