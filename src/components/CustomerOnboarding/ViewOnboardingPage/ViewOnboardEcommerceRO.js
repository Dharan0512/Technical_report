import React from 'react'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import { Card } from 'react-bootstrap';
import SkeletonLoading from '../../Common/SkeletonLoading';
import DescriptonList from '../../Common/Description/DescriptonList';
import Description from '../../Common/Description/Description';

const ViewOnboardEcommerceRO = ({title}) => {
   const {viewOnboardingData, isOnboardingDataLoading} = useBoardingContext();
    const {ecommerceRo} = viewOnboardingData || {};

    const renderContent = ()=>{
        return (
        <>
        <DescriptonList>
            <Description dt={"Region"} dd={ecommerceRo?.region}/>
            <Description dt={"POC"} dd={ecommerceRo?.roContactEmail}/>
        </DescriptonList>
        </>
    )
    }
    const renderLoading = () => {
    return (
      <SkeletonLoading
        count={2}
        height={13}
        width={"80%"}
        style={{ marginTop: "10px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };
  return(
    <>
    <Card>
        <Card.Title className='d-flex justify-content-start'>
            <h3 className='titles'>{title}</h3>
        </Card.Title>
        <Card.Body>
            {isOnboardingDataLoading ? renderLoading() : renderContent()}
        </Card.Body>
    </Card>
    </>
  )
}

export default ViewOnboardEcommerceRO