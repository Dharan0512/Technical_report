import React, { useEffect, useState } from "react";
import { Button, Card, Table } from "react-bootstrap";
import DescriptonList from "../Common/Description/DescriptonList";
import Description from "../Common/Description/Description";
import { IconChecks, IconSquareRoundedPlusFilled } from "@tabler/icons-react";
import { useEnrichmentContext } from "../../context/enrichmentContext/enrichmentContext";
import {
  IconWorldDownload,
  IconCircleCheck,
  IconCircleCheckFilled,
} from "@tabler/icons-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import CreateAPCodeModal from "./CreateAPCodeModal";
import SkeletonLoading from "../Common/SkeletonLoading";
import { useParams } from "react-router-dom";
export const EnrichmentInformationCard = ({ title }) => {
  const { getEnrichmentIdData } = useEnrichmentContext();
  const {
    id,
    customerName,
    customerBpCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
  } = getEnrichmentIdData;
  return (
    <>
      <Card>
        <Card.Title>
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          <DescriptonList>
            <Description dt={"Enrichment ID"} dd={id} />
            <Description dt={"Customer Name"} dd={customerName} />
            <Description dt={"Customer BP Code"} dd={customerBpCode} />
            <Description dt={"Representative Name"} dd={representativeName} />
            <Description
              dt={"Representative e-mail"}
              dd={representativeEmail}
            />
            <Description dt={"Loa Scope"} dd={loaScope} />
            <Description dt={"Status"} dd={status} />
            <Description dt={"Requested Date"} dd={createdAt} />
            <Description dt={"Enrichment Date"} dd={updatedAt} />
            <Description dt={"Loa Creation Date"} dd={loaCreationDate} />
            <Description dt={"Loa Signed Date"} dd={loaSignedDate} />
          </DescriptonList>
        </Card.Body>
      </Card>
    </>
  );
};

// export const CustomerApCode = ({ title }) => {
//   const { getEnrichmentIdData,displayAPDetails,displayCustomerAPCodeDetails } = useEnrichmentContext();
//   const { id, customerBpCode,customerApCode,platformName } = getEnrichmentIdData;
//   const [showButton, setShowButton] = useState(false);
//   const [isInfo, setIsInfo] = useState(false)

//   const handleModal = ()=>{
//     setShowButton(true)
//   }
//   useEffect(()=>{
//     console.log("data",getEnrichmentIdData)
//     if(customerApCode && (isInfo === false)){
//       console.log("displayCustomer",displayCustomerAPCodeDetails)
//       displayAPDetails(customerApCode)
//       if(Object.keys(displayCustomerAPCodeDetails).length > 1){
//         setIsInfo(true) // set isInfo to false if data is not empty
//       }
//     }
//   },[customerApCode,displayCustomerAPCodeDetails])

//   return (
//     <>
//       <Card>
//         <Card.Title className="d-flex justify-content-start">
//           <h3 className="titles">{title}</h3>
//         </Card.Title>
//         <Card.Body>
//           {showButton && (
//             <>
//               <CreateAPCodeModal onClose={()=>setShowButton(false)}/>
//             </>
//           )}
//           {isInfo ? (
//           <>
//             <DescriptonList>
//               <Description dt={"Customer AP Code"} dd={displayCustomerAPCodeDetails.code} />
//               <Description
//                 dt={"Customer Name"}
//                 dd={displayCustomerAPCodeDetails.label}
//               />
//               {/* <Description dt={"Receiver ID"} dd={platformName?.slice(0, 10) || ''} /> */}
//               <Description dt={"Receiver ID"} dd={displayCustomerAPCodeDetails.receiverId} />
//             </DescriptonList>
//           </>
//           ):(
//             <>
//             {!id && !displayCustomerAPCodeDetails.code && !isInfo ? (
//               <SkeletonLoading count={3} height={16} width={"80%"} style={{marginTop: "10px"}} baseColor={"#f0f0f0"} highlightColor={"#e0e0e0"}/>
//             ):(
//             <>
//               <Button
//               variant="danger"
//               size="md"
//               style={{ borderRadius: "3px" }}
//               onClick={() => handleModal()}
//               >
//                 <IconSquareRoundedPlusFilled size={15} />
//                 &nbsp;CREATE/ADD
//               </Button>
//             </>
//                 )}
//             </>
//           )}
//         </Card.Body>
//       </Card>
//     </>
//   );
// };

export const CustomerApCode = ({ title }) => {
  const {
    getEnrichmentIdData,
    displayAPDetails,
    displayCustomerAPCodeDetails,
  } = useEnrichmentContext();
  const { id, customerBpCode, customerApCode, platformName } =
    getEnrichmentIdData;
  const [showButton, setShowButton] = useState(false);
  const [isInfo, setIsInfo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleModal = () => {
    setShowButton(true);
  };

  useEffect(() => {
    // console.log("data", getEnrichmentIdData);
    if(customerApCode && !isInfo) {
      displayAPDetails(customerApCode);
      console.log("displayCustomer", displayCustomerAPCodeDetails);
      setIsLoading(true);
      if(Object.keys(displayCustomerAPCodeDetails).length > 1) {
        setIsInfo(true);
        setIsLoading(false);
      }
    }
    // for display button
    if(!customerApCode && customerBpCode){
      setIsInfo(false);
      setIsLoading(false);
    }
  }, [customerApCode, displayCustomerAPCodeDetails,customerBpCode]);

  const renderLoading = () => {
    if(isLoading) {
      return (
        <SkeletonLoading
          count={3}
          height={16}
          width={"80%"}
          style={{ marginTop: "10px" }}
          baseColor={"#f1f0f0"}
          highlightColor={"#e1e0e0"}
        />
      );
    }
    
  };

  const renderButton = ()=>{
   if (true) {
      return (
        <Button
          variant="danger"
          size="md"
          style={{ borderRadius: "4px" }}
          onClick={handleModal}
        >
          <IconSquareRoundedPlusFilled size={15} />
          &nbsp;CREATE/ADD
        </Button>
      );
    } 
  }
  const renderDescription = () => {
    if (!isInfo) {
      return null;
    }

    return (
      <DescriptonList>
        <Description
          dt={"Customer AP Code"}
          dd={displayCustomerAPCodeDetails.code}
        />
        <Description
          dt={"Customer Name"}
          dd={displayCustomerAPCodeDetails.label}
        />
        <Description
          dt={"Receiver ID"}
          dd={displayCustomerAPCodeDetails.receiverId}
        />
      </DescriptonList>
    );
  };

  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          {showButton && (
            <CreateAPCodeModal onClose={() => setShowButton(false)} />
          )}
          {/* {isInfo ? renderDescription: renderButton()} */}
          {isInfo && isLoading === false ? renderDescription()  
            :  isLoading? renderLoading() : renderButton() }
        </Card.Body>
      </Card>
    </>
  );
};

export const ThirdPartyDetails = ({ title }) => {
  const { getEnrichmentIdData } = useEnrichmentContext();
  const { platformApCode, platformName, platformEmail } = getEnrichmentIdData;
  const [isLoading, setIsLoading] = useState(true);
  const renderContent = ()=>{
    return(
      <>
        <DescriptonList>
            <Description dt={"Third Party AP Code"} dd={platformApCode} />
            <Description dt={"Thrid Party Name"} dd={platformName} />
            <Description dt={"Thrid Party E-mail"} dd={platformEmail} />
        </DescriptonList>
      </>
    )
  }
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
          {renderContent()}
        </Card.Body>
      </Card>
    </>
  );
};

export const DataExtraction = ({ title }) => {
  const { getEnrichmentIdData } = useEnrichmentContext();
  const {
    id,
    customerName,
    customerBpCode,
    representativeEmail,
    representativeName,
    loaScope,
    status,
    createdAt,
    updatedAt,
    loaCreationDate,
    loaSignedDate,
  } = getEnrichmentIdData;
  return (
    <>
      <Card>
        <Card.Title className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </Card.Title>
        <Card.Body>
          <div className="d-flex justify-content-between">
            <span>Extract BP Codes as per Scope</span>
            <span>
              <IconWorldDownload color="#BD0000" />
            </span>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <span>Extract Sample POL-POD pairs</span>
            <span>
              <IconWorldDownload color="#BD0000" />
            </span>
          </div>
        </Card.Body>
      </Card>
    </>
  );
};

export const ProductViewEnrichmentTable = ({ title }) => {
  const { getEnrichmentIdData,displayEnrichmentProducts,displayEnrichmentProductsList } = useEnrichmentContext();
  const {id} = useParams()
  // const {
  //   id,
  //   customerName,
  //   customerBpCode,
  //   representativeEmail,
  //   representativeName,
  //   loaScope,
  //   status,
  //   createdAt,
  //   updatedAt,
  //   loaCreationDate,
  //   loaSignedDate,
  // } = getEnrichmentIdData;

  const MessageSetupButton = (label="", isDisabled=false,varient="primary")=>{
    return(
      <>
          <Button variant={varient} size="sm" disabled={isDisabled}>
            {label}
          </Button>
      </>
    )
  }
  
  console.log("displayEnrichmentProductsList",displayEnrichmentProductsList)
  useEffect(()=>{
    displayEnrichmentProducts(id)
  },[id])

  return (
    <>
      <Card>
        <Card.Title>
          {/* <div>
            <h3 className="titles">{title}</h3>
            <Button variant="primary" >Notify</Button>
          </div> */}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3 className="titles" style={{ alignSelf: "flex-start" }}>
              {title}
            </h3>
            <div style={{ alignSelf: "flex-end", marginRight: "10px" }}>
              <Button variant="primary">Notify</Button>
            </div>
          </div>
        </Card.Title>
        <Card.Body>
          <Table className="table card-table table-vcenter table-hover table-bordered">
            <thead>
              <tr className="text-center">
                <th>REQUESTED</th>
                <th>API</th>
                <th>LEAD</th>
                <th>STATUS</th>
                <th>MESSAGE</th>
                <th>CUSTOMER GROUPING</th>
                <th>THRID PARTY GROUPING</th>
              </tr>
            </thead>
            <tbody>
              {displayEnrichmentProductsList.map((id)=>{
                return (
                  <tr className="text-center">
                    <td>
                      <FontAwesomeIcon icon={faCircleCheck} color="green" size="lg"/>
                    </td>
                    <td>
                      {id.productName}
                    </td>
                    <td>
                      {id.lead}
                    </td>
                    <td>
                      {id.status}
                    </td>
                    <td>
                      { id.isSetupRequired === "Y" ? id.prdMessageSetupAt === "" ? MessageSetupButton("Setup") : "view" : MessageSetupButton("Click",true) }
                    </td>
                    <td>
                      {id.prdMessageSetupAt !== "" ? id.prdCustomerGroupingAt === "" ? MessageSetupButton("Clickme") : "view" : MessageSetupButton("Click",true,"danger")}
                    </td>
                    <td>
                      {id.prdMessageSetupAt !== "" ? id.prdPartnerGroupingAt === "" ? MessageSetupButton("Clickme") : "view" : MessageSetupButton("Click",true,"danger")}
                    </td>
                  </tr>
                )
              })}
              <tr className="text-center">
                <td>
                  {/* <IconCircleCheckFilled size={20} color="white"/> */}
                  <FontAwesomeIcon icon={faCircleCheck} color="green" size="lg"/>
                </td>
                <td>BL Copy PDF</td>
                <td>AK</td>
                <td>In-Progress</td>
                <td>
                  <IconChecks color="green" />
                </td>
                <td>
                  <IconChecks color="green" />
                </td>
                <td>
                  <Button variant="danger" size="sm">
                    Group L2
                  </Button>
                </td>
              </tr>
              <tr className="text-center">
                <td>
                  <IconCircleCheck size={20} color="grey" />
                </td>
                <td>BL Copy PDF</td>
                <td>AK</td>
                <td>In-Progress</td>
                <td>
                  <Button variant="primary" size="sm">
                    Setup
                  </Button>
                </td>
                <td>
                  <Button variant="primary" size="sm">
                    Setup
                  </Button>
                </td>
                <td>
                  <Button variant="primary" size="sm">
                    Group L2
                  </Button>
                </td>
              </tr>
              <tr className="text-center">
                <td>
                  <IconCircleCheck size={20} color="grey" />
                </td>
                <td>BL Copy PDF</td>
                <td>AK</td>
                <td>In-Progress</td>
                <td>
                  <Button variant="primary" size="sm">
                    Setup
                  </Button>
                </td>
                <td>
                  <Button variant="primary" size="sm">
                    Setup
                  </Button>
                </td>
                <td>
                  <Button variant="primary" size="sm">
                    Group L2
                  </Button>
                </td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
};
