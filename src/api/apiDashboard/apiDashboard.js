export const apiDashboardKPIApi = {
    // getAllBacklogCount : (urlId)=> {
    //     return `api/dashboard/edi/backlogCount`
    // },
    // getAllToBeStartedCount : (urlId)=> {
    //     return `api/dashboard/edi/toBeStartedCount`
    // },
    // getAllInProgressCount : (urlId)=> {
    //     return `api/dashboard/edi/inProgressCount`
    // },
    // getAllCancelledCount : (urlId)=> {
    //     return `api/dashboard/edi/cancelledCount`
    // },
    // getAllBlockedCount : (urlId)=> {
    //     return `api/dashboard/edi/blockedCount`
    // },
    // getAllNoUpdateCount : (urlId)=> {
    //     return `api/dashboard/edi/noUpdateCount`
    // },
    getAllNewRequestCount : ()=> {
        return `api/dashboard/api/newRequestCount`
    },
    getAllCompletedCount: ()=>{
        return `api/dashboard/api/completedCount`
    },
    getAllTATCount: ()=>{
        return `api/dashboard/api/turnAroundTimeCount`
    },
    getAllBackLogRequestCount: ()=>{
        return `api/dashboard/api/backlogRequestCount`
    },
    getToBeStartedCount: ()=>{
        return `api/dashboard/api/tobestartedCount`
    },
    //TODO
    getBlockedCount: ()=>{
        return `api/dashboard/api/blockedCount`
    },
    getInProgressCount: ()=>{
        return `api/dashboard/api/inProgressCount`
    },
    getCancelledCount: ()=>{
        return `api/dashboard/api/cancelledCount`
    },
    //TODO ---------------end----------------
    getTotalDocumentCount: ()=>{
        return `api/dashboard/api/totalDocumentsCount`
    },
    getTotalCustomerCount: ()=>{
        return `api/dashboard/api/totalCustomerCount`
    },
    getTotalEnrichmentPlatformCount: ()=>{
        return `api/dashboard/api/totalEnrichmentPlatformCount`
    }
    // getAllUpcomingDeliveriesCount : (urlId)=> {
    //     return `api/dashboard/edi/upcomingDeliveryCount`
    // },
    // getAllDeployedCount : (urlId)=> {
    //     return `api/dashboard/edi/deployedCount`
    // },
    // getAllUATCount : ()=>{
    //     return `api/dashboard/edi/uatCount`
    // }
}

export const apiDashboardChartApi = {
    getAllNewRequestMonthlyWiseRequestCount: ()=>{
        return `api/dashboard/api/newRequestMonthlywiseRequestCounts`
    },
    getAllCompletedMonthlyWiseRequestCount: ()=>{
        return `api/dashboard/api/completedMonthlywiseRequestCounts`
    },
    getAllLoaByScopeChart: ()=>{
        return `api/dashboard/api/loaByScopeChart`
    },
    getAllEnrichmentByLayerChart: ()=>{
        return `api/dashboard/api/enrichmentByLayer`
    },
    getAllEnrichmentByTeamChart: ()=>{
        return `api/dashboard/api/enrichmentByTeam`
    },
    getAllBackLogByProductsChart: ()=>{
        return `api/dashboard/api/backlogByProducts`
    },
    getAllBackLogOnboardingByProductStatusChart: ()=>{
        return `api/dashboard/api/backlogOnboardingByProductStatus`
    },
    getAllBacklogEnrichmentPlatformChart: ()=>{
        return `api/dashboard/api/backlogEnrichmentTop`
    },
}

export const apiDashboardListAPI = {
    getAllNewRequestList: ()=>{
        return `api/dashboard/api/newRequestList`
    },
    getAllCompletedList: ()=>{
        return `api/dashboard/api/completedList`
    },
    // todo
    getAllBackLogList: ()=>{
        return `api/dashboard/api/backlogRequestList`
    },
    getAllToBeStartedList: ()=>{
        return `api/dashboard/api/tobestartedList`
    },
    getTotalCustomerLists: ()=>{
        return `api/dashboard/api/totalCustomerList`
    },
    getTotalEnrichmentPlatformList: ()=>{
        return `api/dashboard/api/totalEnrichmentPlatformList`
    },
    //TODO
    getBlockedList: ()=>{
        return `api/dashboard/api/blockedList`
    },
    getInProgressList: ()=>{
        return `api/dashboard/api/inprogressList`
    },
    getCancelledList: ()=>{
        return `api/dashboard/api/cancelledList`
    },
    //TODO ---------------end----------------

}

export const apiDashboardFilterAPI = {
    getProductsFilter : ()=> {
        return `api/dashboard/api/productsFilter`
    },
} 