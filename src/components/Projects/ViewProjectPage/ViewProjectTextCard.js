import React, { useState } from "react";
import { Card } from "react-bootstrap";
import SkeletonLoading from "../../Common/SkeletonLoading";
import DescriptonList from "../../Common/Description/DescriptonList";
import Description from "../../Common/Description/Description";
import { parseContacts } from "../../../utils/stringUtils/parseContacts";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import CustomCard, {
  CustomCardBody,
  CustomCardTitle,
} from "../../Common/BootStrap/Card";
import { getLeadName } from "../../Common/utils/localStorage";
const ViewProjectTextCard = ({ title, requestInformation, loader }) => {
  // const {viewOnboardingData, isOnboardingDataLoading} = useProjectContext();
  // const {contacts} = viewOnboardingData;

  const getPrasedContacts = requestInformation;

  const renderContent = () => {
    const formatTextWithBreaks = (text) => {
      return text.split("\r\n").map((line, index) => (
        <React.Fragment key={index}>
          {title === "PROJECT TEAM" && (
            <>
              {getLeadName()}
              <br />
            </>
          )}
          {/* <br/> */}
          {line}
          {/* <br /> */}
        </React.Fragment>
      ));
    };
    return (
      <>
        {getPrasedContacts?.length > 0 ? (
          <span>
            <p>{formatTextWithBreaks(requestInformation)}</p>
          </span>
        ) : (
          <p>No data available</p>
        )}
      </>
    );
  };
  const renderLoading = () => {
    return (
      <SkeletonLoading
        count={2}
        height={15}
        width={"80%"}
        style={{ marginTop: "10px" }}
        baseColor={"#f1f0f0"}
        highlightColor={"#e1e0e0"}
      />
    );
  };
  return (
    <>
      <CustomCard>
        <CustomCardTitle className="d-flex justify-content-start">
          <h3 className="titles">{title}</h3>
        </CustomCardTitle>
        <CustomCardBody className="d-flex flex-column justify-content-start mt-0">
          {loader ? renderLoading() : renderContent()}
        </CustomCardBody>
      </CustomCard>
    </>
  );
};

export default ViewProjectTextCard;
