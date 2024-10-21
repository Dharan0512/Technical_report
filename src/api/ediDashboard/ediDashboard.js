export const ediDashboardKPIApi = {
    getAllBacklogCount : (urlId)=> {
        return `api/dashboard/edi/backlogCount`
    },
    getAllToBeStartedCount : (urlId)=> {
        return `api/dashboard/edi/toBeStartedCount`
    },
    getAllInProgressCount : (urlId)=> {
        return `api/dashboard/edi/inProgressCount`
    },
    getAllCancelledCount : (urlId)=> {
        return `api/dashboard/edi/cancelledCount`
    },
    getAllBlockedCount : (urlId)=> {
        return `api/dashboard/edi/blockedCount`
    },
    getAllNoUpdateCount : (urlId)=> {
        return `api/dashboard/edi/noUpdateCount`
    },
    getAllNewRequestCount : (urlId)=> {
        return `api/dashboard/edi/newRequestCount`
    },
    getAllUpcomingDeliveriesCount : (urlId)=> {
        return `api/dashboard/edi/upcomingDeliveryCount`
    },
    getAllDeployedCount : (urlId)=> {
        return `api/dashboard/edi/deployedCount`
    },
    getAllUATCount : ()=>{
        return `api/dashboard/edi/uatCount`
    }
}

export const ediDashboardProjectListApi = {
    getAllBacklogList : (urlId)=> {
        return `api/dashboard/edi/backlogList`
    },
    getAllToBeStartedList: ()=>{
        return `api/dashboard/edi/toBeStartedList`
    },
    getAllDeloyedList: ()=>{
        return `api/dashboard/edi/deployedList`
    },
    getAllInProgressList: ()=>{
        return `api/dashboard/edi/inProgressList`
    },
    getAllBlockedList: ()=>{
        return `api/dashboard/edi/blockedList`
    },
    getAllUpcomingDeliveriesList: ()=>{
        return `api/dashboard/edi/upcomingDeliveryList`
    },
    getAllUATList: ()=>{
        return `api/dashboard/edi/uatList`
    },
    getAllCancelledList: ()=>{
        return `api/dashboard/edi/cancelledList`
    },
    getAllNoUpdateList: ()=>{
        return `api/dashboard/edi/noupdateList`
    },
    getAllNewRequestList:()=>{
        return `api/dashboard/edi/newRequestList`
    },
    getAllDeployedProjectsList:()=>{
        return `api/dashboard/edi/deployedProjectsList`
    },
}

export const ediDashboardColumnChartApi = {
    getBacklogProductWiseCount : (urlId)=> {
        return `api/dashboard/edi/backlogProductWiseCount`
    },
    getBacklogMilestoneWise : (urlId)=> {
        return `api/dashboard/edi/backlogMilestonetWise`
    }
}

export const ediDashboardLineChartApi = {
    getNewProjectsMonthWise : (urlId)=> {
        return `api/dashboard/edi/newProjectsMonthWise`
    },
    getDeployedProjectsMonthWise : (urlId)=> {
        return `api/dashboard/edi/deployedProjectsMonthWise`
    }
}

export const ediDashboardListApi = {
    getDeployedProjectsList : (urlId)=> {
        return `api/dashboard/edi/deployedProjectsList`
    },
    getUpcomingDeliveriesList : (urlId)=> {
        return `api/dashboard/edi/upcomingDeliveriesList`
    }
}

//the filters need to fix it in index or somewhere cuz this is related to the projects module
export const ediDashboardFilterApi = {
    getProductsFilter : (urlId)=> {
        // return `api/dashboard/productsFilter`
        return `api/projects/products`
    },
    getTeamsFilter : (urlId)=> {
        return `api/dashboard/edi/teamsFilter`
    },
    getTypeFilter : (urlId)=> {
        return `api/dashboard/edi/typeFilter`
    },
    getChannelFilter : (urlId)=> {
        return `api/dashboard/edi/channelFilter`
    },
    getSegmentFilter : (urlId)=> {
        return `api/dashboard/edi/segmentFilter`
    },
    getCategoryFilter : (urlId)=> {
        return `api/dashboard/edi/categoryFilter`
    },
}