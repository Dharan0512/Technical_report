import React,{useState} from 'react'
import { useBoardingContext } from '../../../context/customerOnboardingContext/onBoardingContext';
import { Card } from 'react-bootstrap';
import SkeletonLoading from '../../Common/SkeletonLoading';
import DescriptonList from '../../Common/Description/DescriptonList';
import Description from '../../Common/Description/Description';
import { parseContacts } from '../../../utils/stringUtils/parseContacts';
const ViewOnboardContacts = ({title}) => {
    const {viewOnboardingData, isOnboardingDataLoading} = useBoardingContext();
    const {contacts} = viewOnboardingData || {};

    const getPrasedContacts = parseContacts(contacts);

    const renderContent = ()=>{
        return (
       <>
        {getPrasedContacts.length > 0 ? (
            getPrasedContacts.map((contact, index) => (
            <span className={`${index==0 ? "mt-0":"mt-1"}`}>
          <DescriptonList key={contact?.contactType?.value}>
            <dt>{`${contact?.contactType?.value}`}</dt>
            <h4>{contact?.contactName}&nbsp;-&nbsp;{`${contact?.contactEmail}`}</h4>
          </DescriptonList>
            </span>
            ))
        ) : (
            <p>No contacts available</p>
        )}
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

export default ViewOnboardContacts;