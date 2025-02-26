import React,{useEffect, useState} from 'react'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext'
import { Card } from 'react-bootstrap';
import { IconEdit } from '@tabler/icons-react';
import DescriptonList from '../../Common/Description/DescriptonList';
import Description from '../../Common/Description/Description';
import { useAuthValidator } from '../../../utils/validators';
import SkeletonLoading from '../../Common/SkeletonLoading';
import { useParams } from 'react-router-dom';
import EditOnboardingForm from '../Form/EditOnboardingForm';
const ViewOnboardingInformationCard = ({title,loaderCount=10,loaderCountHeight=20}) => {
  const {showAlert,isOnboardingDataLoading,viewOnboardingData} = useBoardingContext();
  const {id}=useParams();
  const {contacts,dates,ecommerceRo,partnerInformation,requestInformation} = viewOnboardingData;

  const {hasPermission} = useAuthValidator();
  const hasProjectFullAccess = hasPermission("PROJECTS_FULLACCESS");
  const [isHover, setIsHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [statusText, setStatusText] = useState(["blue", "To be Started"]);

  const handleStatus = (status)=>{
    let statusWithColor = []
    switch (status) {
      case "To be Started":
        statusWithColor=["blue",status] 
        break;
      case "In-progress":
        statusWithColor=["green","In progress"] 
        break;
      case "Completed":
        statusWithColor=["green","Completed"] 
        break;
      case "Blocked":
        statusWithColor=["orange","Blocked"] 
        break;
      case "Cancelled":
        statusWithColor=["red","Cancelled"] 
        break;
      default:
        statusWithColor=["-","N"] 
        break;
    }
    return statusWithColor;
  }
  const handleIsHover = ()=>{
    setIsHover(true)
  }
  const handleIsHoverOut = () => {
    setIsHover(false);
  };

  const handleEditForm = () => {
    setShowModal(true);
  };

  const renderLoading = () => {
    // if (isLoading || setterLoader) {
    return (
      <SkeletonLoading
        count={loaderCount}
        height={loaderCountHeight}
        width={"80%"}
        style={{ marginTop: "8px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };

  return (
     <>
      {showModal && (
        <EditOnboardingForm
          onClose={() => {
            setShowModal(false);
          }}
        />
      )}
      <Card onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut}>
        <Card.Title>
          <div className="d-flex justify-content-between">
            <h3 className="titles">{title}</h3>
            {isHover &&
              // (hasProjectFullAccess && requestInformation?.status !== "Completed" || !isOnboardingDataLoading ? (
              (hasProjectFullAccess && requestInformation?.status !== "Completed" ? (
                <IconEdit onClick={handleEditForm} className={"icon-eye"} />
              ) : (
                <IconEdit className="icon-eye-disabled" />
              ))
            }
          </div>
        </Card.Title>
        <Card.Body>
          {isOnboardingDataLoading ? (
            renderLoading()
          ) : (
            <DescriptonList>
              <Description dt={"Request ID"} dd={`ND-${requestInformation?.id || "-"}`} />
              <Description dt={"Source ID"} dd={requestInformation?.sourceId} />
              <Description dt={"Request Type"} dd={requestInformation?.requestType} />
              <Description dt={"Customer Name"} dd={requestInformation?.customerName} />
              <Description
                dt={"Channel"}
                dd={requestInformation?.channel}
              />
              <Description dt={"Channel Type"} dd={requestInformation?.channelType} />
              <Description
                dt={"Status"}
                status={
                  // ((isInProgress && isCompleted) && ["green", "Completed"])|| (isInProgress && ["green", "In-progress"]) || (isCompleted && ["green", "Completed"]) || statusText
                  handleStatus(requestInformation?.status)
                }
              />
              <Description dt={"Country"} flag={requestInformation?.country.toLowerCase()} />              {/* <Description dt={"LOA Creation Date"} dd={loaCreationDate} /> */}
              {/* <Description dt={"Requested Date"} dd={createdAt} /> */}
              {/* <Description dt={"Enrichment Date"} dd={updatedAt} /> */}
            </DescriptonList>
          )}
        </Card.Body>
      </Card>
    </>
  )
}

export default ViewOnboardingInformationCard