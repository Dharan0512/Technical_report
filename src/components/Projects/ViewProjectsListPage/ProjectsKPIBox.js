import React, { useEffect, useMemo, useState } from "react";
import { CustomCardBody } from "../../Common/BootStrap/Card";
import TotalKpiBox from "../../Common/KPIBox/TotalKpiBox";
import CustomRow from "../../Common/BootStrap/Row";
import CustomCol from "../../Common/BootStrap/Col";
import { useProjectContext } from "../../../context/projectContext/projectContext";
import SkeletonLoading from "../../Common/SkeletonLoading";
import StatusCard from "../../Common/CardComponent/StatusCard";
import { findListPageRole, getTeamLabelFromLocalStorage, getTeamListFromLocalStorage } from "../../Common/utils/localStorage";

const ProjectsKPIBox = React.memo(() => {
  const { isProjectStatusLoading, getProjectListStatus, productStatusDetails,getProjectListDetailsWithQuery,projectsCount,totalProjectsCount,teamListOptions } = useProjectContext();

  const projectLoaderData = [0,0,0,0,0];
  const [teamOptions,setTeamOptions] = useState([])
  const [label, setLabel] = useState("")

  // Custom styles for each card type
  const cardStyles = {
    totalCard: {
      backgroundColor: "#0a2057",
      color: "white",
      borderRadius: "5px",
    },
    totalNumber: {
      color: "#dc3545",
      fontSize: "2.5rem",
      fontWeight: "bold",
    },
    20: {
      borderTop: "4px solid #0d6efd",
      color: "#0d6efd",
    },
    30: {
      borderTop: "4px solid #28a745",
      color: "#28a745",
    },
    40: {
      borderTop: "4px solid #856404",
      color: "#856404",
    },
    60: {
      borderTop: "4px solid #dc3545",
      color: "#dc3545",
    },
    50: {
      borderTop: "4px solid #198754",
      color: "#198754",
    },
    statusTitle: {
      //   fontSize: '1rem',
      //   textTransform: 'uppercase',
      color: "#5c5c5c ",
      fontWeight: "regular",
    },
    statusNumber: {
      fontSize: "2rem",
      fontWeight: "bold",
      fontFamily: "'roboto', sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center", // Fixed typo from alignItem to alignItems
      position: "absolute",
      right: "1rem", // Use fixed distance instead of percentage transform
      top: "31%",
      transform: "none", // Remove the transform that's causing the issue
    },
  };
  const getNameById = (id) => {
  const result = teamListOptions.find(item => item.id === id);
  return result ? result.name : null;
};

  const memoizedStatusCards = useMemo(() => {
    return productStatusDetails?.map((item) => (
      <StatusCard
        key={item.statusId}
        title={item.statusName}
        count={item.count}
        color={cardStyles[Number(item.statusId)]?.color}
        cardStyles={cardStyles}
      />
    ));
  }, [productStatusDetails]);

  useEffect(()=>{
    const teamListOptionsList = getTeamListFromLocalStorage();
    const teamLabelList = getTeamLabelFromLocalStorage();
    const teamNameList = teamListOptionsList?.map((e)=> e.label);
    setTeamOptions(teamNameList)
    setLabel(getNameById(findListPageRole()))
  },[])
  return (
    <>
      <CustomRow className="g-3 mt-1" style={{ alignItem: "baseline" }}>
        {/* Total Projects Card */}
        <CustomCol className={"mb-4"}>
          <TotalKpiBox apiURL={getProjectListDetailsWithQuery} statusBoxAPIURL={getProjectListStatus} totalCount={totalProjectsCount}
          dropDownListOptions={teamOptions}
          initialTitle={getTeamLabelFromLocalStorage()}
          />
        </CustomCol>

        {isProjectStatusLoading &&
          projectLoaderData.map((item, index) => (
            <CustomCol key={index}>
                <CustomCardBody className="text-center">
                  <SkeletonLoading
                    count={1}
                    height={70}
                    width={"100%"}
                    baseColor={"white"}
                  />
                </CustomCardBody>
            </CustomCol>
          ))}
          {memoizedStatusCards}
      </CustomRow>
    </>
  );
});


export default ProjectsKPIBox;
