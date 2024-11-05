import React from 'react';
import Button from 'react-bootstrap/Button';
import { useApiDashboardContext } from '../../context/apiDashboardContext/apiDashboardContext';
import { toast } from 'react-toastify';

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const FilterButton = () => {

const {
  getAllNewRequestCount,
  newRequestCountLoading,
  newRequestCountData,

  getAllNewRequestList,
  newRequestListLoading,
  newRequestListData,

  getAllCompletedCount,
  completedCountLoading,
  completedCountData,

  getAllTATCount,
  TATCountLoading,
  TATCountData,

  getAllBackLogRequestCount,
  backlogRequestCountLoading,
  backlogRequestCountData,

  getToBeStartedCount,
  toBeStartedCountLoading,
  toBeStartedCountData,

  getTotalDocumentCount,
  totalDocumentCountLoading,
  totalDocumentCountData,

  getTotalCustomerCount,
  totalCustomerCountLoading,
  totalCustomerCountData,

  getTotalEnrichmentPlatformCount,
  totalEnrichmentPlatformLoading,
  totalEnrichmentPlatformCountData,

  getAllNewRequestMonthlyWiseRequestCount,
  getAllCompletedMonthlyWiseRequestCount,

  newRequestMonthlyWiseLoading,
  newRequestMonthlyWiseYaxis,
  newRequestMonthlyWiseXaxis,

  completedMonthlyWiseLoading,
  completedMonthlyWiseXaxis,
  completedMonthlyWiseYaxis,

  handleApiDashboardFilterChange,
  handleApiDashboardQueryClear,
  triggerPageNotFound,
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


} = useApiDashboardContext(); 

    const handleApiTrigger = ()=>{
        if(apiDashboardFilterQuery.Month){
            if(apiDashboardFilterQuery.Year){
                getAllNewRequestCount(apiDashboardFilterQuery)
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

                getLoaByScopePIEChart(apiDashboardFilterQuery)
                getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)

                getBackLogByProducts(apiDashboardFilterQuery)
                getBackLogOnboardingByProducts(apiDashboardFilterQuery)
                getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)
            }else{
                notifyError("Year is mandatory for month filter");
            }
        }else if(!apiDashboardFilterQuery.Month){
                getAllNewRequestCount(apiDashboardFilterQuery)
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

                getLoaByScopePIEChart(apiDashboardFilterQuery)
                getEnrichmentByLayerPIEChart(apiDashboardFilterQuery)
                getEnrichmentByTeamPIEChart(apiDashboardFilterQuery)

                getBackLogByProducts(apiDashboardFilterQuery)
                getBackLogOnboardingByProducts(apiDashboardFilterQuery)
                getBackLogEnrichmentPlatformChart(apiDashboardFilterQuery)
        }
    }


    return(
        <Button variant="primary" size="lg" style={{backgroundColor: '#0052E7', fontSize: '16px'}}
        onClick={()=>{handleApiTrigger()}}
        >Filter</Button>
    );
};

export default FilterButton;

