import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext';
import { toast } from 'react-toastify';
import { useApiDashboardContext } from '../../context/apiDashboardContext/apiDashboardContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { objectToQueryString } from '../../utils/urlSupports';
const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const FilterButton = ({type}) => {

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
        dashboardFilterQuery,
        getAllInUATCount
      } = useDashboardContext();
      const {
        getAllNewRequestAPICount,
        getAllCompletedCount,
        getAllTATCount,
        getAllBackLogRequestCount,
        getToBeStartedCount,
        getTotalDocumentCount,
        getTotalCustomerCount,
        getTotalEnrichmentPlatformCount,
        getAllNewRequestMonthlyWiseRequestCount,
        getAllCompletedMonthlyWiseRequestCount,
        apiDashboardFilterQuery,
        getInProgressCount,
        getBlockedCount,
        getCancelledCount,
        getLoaByScopePIEChart,
        getEnrichmentByLayerPIEChart,
        getEnrichmentByTeamPIEChart,

        getBackLogByProducts,
        getBackLogOnboardingByProducts,
        getBackLogEnrichmentPlatformChart,
        handleChartVisible,
} = useApiDashboardContext(); 

    const navigate = useNavigate();
    const location = useLocation();

    // Initialize the filter state, e.g., with an empty string or a default value
    const [filter, setFilter] = useState('');


    const handleApiTrigger = ()=>{
        if(type === "EDI"){
            const filterQuery = objectToQueryString({Channel:"EDI",...dashboardFilterQuery});

            const searchParams = new URLSearchParams(location.search);
            searchParams.set('filter', filterQuery);  // Updates or adds the filter
            navigate({
                pathname: location.pathname,
                search: searchParams.toString(),  // This now correctly handles the filter parameter
            });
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
                // getDeployedProjectsList(dashboardFilterQuery);
                // getUpcomingDeliveriesList(dashboardFilterQuery);
                getAllInUATCount(dashboardFilterQuery);
            }else{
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
                // getDeployedProjectsList(dashboardFilterQuery);
                // getUpcomingDeliveriesList(dashboardFilterQuery);
                getAllInUATCount(dashboardFilterQuery);
        }
        }else if(type === "API"){
            setFilter(apiDashboardFilterQuery);
            const filterQuery = objectToQueryString(apiDashboardFilterQuery);

            const searchParams = new URLSearchParams(location.search);
            searchParams.set('filter', filterQuery);  // Updates or adds the filter

            navigate({
                pathname: location.pathname,
                search: searchParams.toString(),  // This now correctly handles the filter parameter
            });
        
        if(apiDashboardFilterQuery.Month){
            if(apiDashboardFilterQuery.Year){
                getAllNewRequestAPICount(apiDashboardFilterQuery)
                getAllCompletedCount(apiDashboardFilterQuery)
                getAllTATCount(apiDashboardFilterQuery)
                getAllBackLogRequestCount(apiDashboardFilterQuery)
                getToBeStartedCount(apiDashboardFilterQuery)
                getTotalDocumentCount(apiDashboardFilterQuery)
                getTotalCustomerCount(apiDashboardFilterQuery)
                getTotalEnrichmentPlatformCount(apiDashboardFilterQuery)
                getAllNewRequestMonthlyWiseRequestCount(apiDashboardFilterQuery)
                getAllCompletedMonthlyWiseRequestCount(apiDashboardFilterQuery)

                getInProgressCount(apiDashboardFilterQuery)
                getBlockedCount(apiDashboardFilterQuery)
                getCancelledCount(apiDashboardFilterQuery)

                // getLoaByScopePIEChart(apiDashboardFilterQuery)
                // getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                // getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)

                // getBackLogByProducts(apiDashboardFilterQuery)
                // getBackLogOnboardingByProducts(apiDashboardFilterQuery)
                // getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)

                if(apiDashboardFilterQuery?.Module === "Enrichment"){
                    handleChartVisible("1")

                    getLoaByScopePIEChart(apiDashboardFilterQuery)
                    getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                    getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)
                    getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)
                }else if(apiDashboardFilterQuery?.Module === "Onboarding"){
                    handleChartVisible("2")

                    getBackLogByProducts(apiDashboardFilterQuery)
                    getBackLogOnboardingByProducts(apiDashboardFilterQuery)
                }else{
                    handleChartVisible("0")
                }
            }else{
                notifyError("Year is mandatory for month filter");
            }
        }else if(!apiDashboardFilterQuery.Month){
                getAllNewRequestAPICount(apiDashboardFilterQuery)
                getAllCompletedCount(apiDashboardFilterQuery)
                getAllTATCount(apiDashboardFilterQuery)
                getAllBackLogRequestCount(apiDashboardFilterQuery)
                getToBeStartedCount(apiDashboardFilterQuery)
                getTotalDocumentCount(apiDashboardFilterQuery)
                getTotalCustomerCount(apiDashboardFilterQuery)
                getTotalEnrichmentPlatformCount(apiDashboardFilterQuery)
                getAllNewRequestMonthlyWiseRequestCount(apiDashboardFilterQuery)
                getAllCompletedMonthlyWiseRequestCount(apiDashboardFilterQuery)

                getInProgressCount(apiDashboardFilterQuery)
                getBlockedCount(apiDashboardFilterQuery)
                getCancelledCount(apiDashboardFilterQuery)

                // getLoaByScopePIEChart(apiDashboardFilterQuery)
                // getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                // getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)

                // getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)
                if(apiDashboardFilterQuery?.Module === "Enrichment"){
                    handleChartVisible("1")

                    getLoaByScopePIEChart(apiDashboardFilterQuery)
                    getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                    getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)
                    getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)
                }else if(apiDashboardFilterQuery?.Module === "Onboarding"){
                    handleChartVisible("2")

                    getBackLogByProducts(apiDashboardFilterQuery)
                    getBackLogOnboardingByProducts(apiDashboardFilterQuery)
                }else{
                    handleChartVisible("0")
                }
        }
        }
    }

useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const initialFilter = searchParams.get('filter') || '';
        setFilter(initialFilter);
    }, [location.search]);

    return(
        <Button variant="primary" size="lg" style={{backgroundColor: '#0052E7', fontSize: '16px'}}
        onClick={()=>{handleApiTrigger()}}
        >Filter</Button>
    );
};

export default FilterButton;

