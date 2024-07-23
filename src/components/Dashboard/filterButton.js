import React from 'react';
import Button from 'react-bootstrap/Button';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import { toast } from 'react-toastify';

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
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
        getAllInUATCount
      } = useDashboardContext();

    const handleApiTrigger = ()=>{
        if(dashboardFilterQuery.Month){
            if(dashboardFilterQuery.Year){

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
                getAllInUATCount(dashboardFilterQuery);
            }else{
                console.error("Year is mandatory for month filter");
                notifyError("Year is mandatory for month filter");
            }
        }else if(!dashboardFilterQuery.Month){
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
                getAllInUATCount(dashboardFilterQuery);
        }
    }


    return(
        <Button variant="primary" size="lg" style={{backgroundColor: '#0052E7', fontSize: '16px'}}
        onClick={()=>{handleApiTrigger()}}
        >Filter</Button>
    );
};

export default FilterButton;

