import React,{useState} from 'react'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import { Card } from 'react-bootstrap';
import SkeletonLoading from '../../Common/SkeletonLoading';
import DescriptonList from '../../Common/Description/DescriptonList';
import Description from '../../Common/Description/Description';
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";


const ViewOnboardThirdPartyDetails = ({title}) => {

  const { viewOnboardingData, isOnboardingDataLoading } =
    useBoardingContext();
  const { partnerInformation } = viewOnboardingData || {};
  const [isLoading, setIsLoading] = useState(true);
  const currentDomain = REDIRECTDOMAIN;
  const renderContent = () => {
    return (
      <>
        <DescriptonList>
          {/* <Description dt={"Partner"} link={partnerInformation?.partner} url={`http://${currentDomain}/projects/partners/show/${partnerInformation?.partnerId}`}/> */}
          <Description dt={"Partner"} link={partnerInformation?.partner} url={`#`}/>
          <Description dt={"BP Code"} dd={partnerInformation?.partnerCode}/>
          <Description dt={"UO Code"} dd={partnerInformation?.uoCode || "-"} />
          <Description dt={"Category"} dd={partnerInformation?.category} />
          <Description dt={"Segment"} dd={partnerInformation?.segment} />
          <Description dt={"Geographical Scope"} dd={partnerInformation?.geographicalScope || "-"} />
          <Description dt={"Global Account"} status={[partnerInformation?.globalAccount === "Y"?"green":"red",partnerInformation?.globalAccount]} />
        </DescriptonList>
      </>
    );
  };

  const renderLoading = () => {
    // if (isLoading || setterLoader) {
    return (
      <SkeletonLoading
        count={6}
        height={16}
        width={"80%"}
        style={{ marginTop: "10px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };
  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
          {/* <div className='mx-3'>
                <Button variant='danger' size='sm' style={{borderRadius: "3px"}}><IconSquareRoundedPlusFilled size={15}/>&nbsp;CREATE/ADD</Button>
            </div> */}
        </Card.Title>
        <Card.Body>
          {isOnboardingDataLoading ? renderLoading() : renderContent()}
        </Card.Body>
      </Card>
    </>
  );
};

export default ViewOnboardThirdPartyDetails