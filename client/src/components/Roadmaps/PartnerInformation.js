import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import Description from "../Common/Description/Description";
import DescriptonList from "../Common/Description/DescriptonList";
import { IconEdit } from "@tabler/icons-react";
import { useAppContext } from "../../context/appContext";

import axios from "axios";
import Loading from "../Common/Loading";
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
let partner = {
  id: 1,
  shortName: "LOGNET",
  name: "LOGNET",
  partnerType: "C",
  createWith: "PC",
  partnerCode: "0007073759",
  groupCode: "UO00016422",
  groupDescription: "IFB INTL FREIGHTBRIDGE",
  groupCountry: "HK",
  partnerCategory: "EDI",
  partnerSegment: "SRVOTH",
  partnerGeographicalScope: "GEOOTH",
  partnerGaFlag: "Y",
  active: "Y",
  deletedAt: "2023-03-16T19:45:22+05:30",
  createdAt: "2023-03-16T19:45:22+05:30",
  updatedAt: "2023-03-16T19:45:22+05:30",
  createdBy: 1021,
  updatedBy: 1021,
};
const PartnerInformation = ({urlId}) => {
  const [isHover, setIsHover] = useState(false);
  const [content, setContent] = useState("")
  // const {partnerInformation,displayPartner,isLoading} = useAppContext();
  const {partnerInformation,isPartnerLoading,showAlert,isCommentLoading,showCommentAlert,displayRoadmap} = useRoadmapContext();
  const handleIsHover = () => {
    setIsHover(true);
  };
  const handleIsHoverOut = () => {
    setIsHover(false);
  };

  useEffect(()=>{
    // displayPartner()
      displayRoadmap({urlId})
  },[])
  
  useEffect(()=>{
    // displayPartner()
    if ((!isPartnerLoading && showAlert) || (!isCommentLoading && showCommentAlert)) {
      // console.log("isPartnerLoading bool",isPartnerLoading,showAlert)
      displayRoadmap({urlId})
    }
  },[showAlert,showCommentAlert])

  return (
    <Card onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut} >
      <Card.Title className="d-flex flex-row justify-content-between">
        <div>
          <h1>Partner Information</h1>
        </div>
        <div className="pt-1">
          {isHover && (
            <a href="/roadmap">
              <IconEdit />
            </a>
          )}
        </div>
      </Card.Title>
        {/* <DescriptonList>
          <Description dt={"Partner"} dd={partner.name} />
          <Description dt={"UO Code"} dd={partner.groupCode} />
          <Description dt={"Category"} dd={partner.partnerCategory} />
          <Description dt={"Segment"} dd={partner.partnerSegment} />
          <Description dt={"Geographical Scope"} dd={partner.partnerGeographicalScope} />
          <Description dt={"Global Account"} status={["green", partner.partnerGaFlag]} />
        </DescriptonList> */}
        {isPartnerLoading ? (
          <div class="container1">
          <div class="cp-spinner cp-round"></div>
        </div>
        ):
          <Card.Body>
        <DescriptonList>
          <Description dt={"Partner"} link={partnerInformation.shortName} />
          <Description dt={"UO Code"} dd={partnerInformation.groupCode} />
          <Description dt={"Category"} dd={partnerInformation.partnerCategory} />
          <Description dt={"Segment"} dd={partnerInformation.partnerSegment} />
          <Description dt={"Geographical Scope"} dd={partnerInformation.partnerGeographicalScope} />
          {
            partnerInformation.partnerGaFlag === "N" ?(
              <Description dt={"Global Account"} status={["red", partnerInformation.partnerGaFlag]} />
              ):(
                <Description dt={"Global Account"} status={["green", partnerInformation.partnerGaFlag]} />
                )
          }
        </DescriptonList>
      </Card.Body>
        }
    </Card>
  );
};

export default PartnerInformation;
