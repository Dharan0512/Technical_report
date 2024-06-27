import React from 'react';
import Button from 'react-bootstrap/Button';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
const FilterButton = () => {
    const {
        getAllBacklogCount,
        getAllToBeStartedCount,
        getAllInProgressCount,
        getAllCancelledCount,
        getAllBlockedCount,
        getAllNoUpdateCount,
        getAllNewRequestCount,
        getAllUpcomingDeliveriesCount,
        getAllDeployedCount,
        getBacklogProductWiseCount,
        getBacklogMilestoneWise,
        getNewProjectsMonthWise,
        getDeployedProjectsMonthWise,
        getDeployedProjectsList,
        getUpcomingDeliveriesList,
        dashboardFilterQuery,
  
      } = useDashboardContext();

    const handleApiTrigger = ()=>{
        getAllBacklogCount(dashboardFilterQuery);
        getAllToBeStartedCount(dashboardFilterQuery);
        getAllInProgressCount(dashboardFilterQuery);
        getAllCancelledCount(dashboardFilterQuery);
        getAllBlockedCount(dashboardFilterQuery);
        getAllNoUpdateCount(dashboardFilterQuery);
        getAllNewRequestCount(dashboardFilterQuery);
        getAllUpcomingDeliveriesCount(dashboardFilterQuery);
        getAllDeployedCount(dashboardFilterQuery);
        getBacklogMilestoneWise(dashboardFilterQuery);
        getBacklogProductWiseCount(dashboardFilterQuery);
        getNewProjectsMonthWise(dashboardFilterQuery);
        getDeployedProjectsMonthWise(dashboardFilterQuery);
        getDeployedProjectsList(dashboardFilterQuery);
        getUpcomingDeliveriesList(dashboardFilterQuery);
    }


    return(
        <Button variant="primary" size="lg" style={{backgroundColor: '#0052E7', fontSize: '16px'}}
        onClick={()=>{handleApiTrigger()}}
        >Filter</Button>
    );
};

export default FilterButton;

