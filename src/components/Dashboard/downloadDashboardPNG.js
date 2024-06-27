import React, { useRef } from 'react';
import { useDashboardContext } from "../../context/dashboardContext/dashboardContext";
import Button from 'react-bootstrap/Button';

import {
    IconCameraDown
  } from "@tabler/icons-react";

const DownloadDashboardPNG = ({handleDownload}) => {
    const {
        KPIBoxBackLogLoading,
        toBeStartedLoader,
        inProgressLoader,
        blockedLoader,
        cancelledLoader,
        noUpdateLoader,
        newRequestLoader,
        upcomingDeliveryLoader,
        deployedProjectsLoader
      } = useDashboardContext();
  
  return (
    <div>
      <div >
      </div>
      <Button variant="primary" size="lg" style={{backgroundColor: '#0052E7'}} onClick={()=>handleDownload()}
      disabled={(KPIBoxBackLogLoading || toBeStartedLoader ||
        inProgressLoader ||
        blockedLoader ||
        cancelledLoader ||
        noUpdateLoader ||
        newRequestLoader ||
        upcomingDeliveryLoader ||
        deployedProjectsLoader)} 
      ><IconCameraDown /></Button>
    </div>
  );
};




export default DownloadDashboardPNG;