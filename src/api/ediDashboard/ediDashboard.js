export const ediDashboardKPIApi = {
    getAllBacklogCount : (urlId)=> {
        return `api/dashboard/backlogCount`
    },
    getAllToBeStartedCount : (urlId)=> {
        return `api/dashboard/toBeStartedCount`
    },
    getAllInProgressCount : (urlId)=> {
        return `api/dashboard/inProgressCount`
    },
    getAllCancelledCount : (urlId)=> {
        return `api/dashboard/cancelledCount`
    },
    getAllBlockedCount : (urlId)=> {
        return `api/dashboard/blockedCount`
    },
    getAllNoUpdateCount : (urlId)=> {
        return `api/dashboard/noUpdateCount`
    },
    getAllNewRequestCount : (urlId)=> {
        return `api/dashboard/newRequestCount`
    },
    getAllUpcomingDeliveriesCount : (urlId)=> {
        return `api/dashboard/upcomingDeliveryCount`
    },
    getAllDeployedCount : (urlId)=> {
        return `api/dashboard/deployedCount`
    },
    getAllUATCount : ()=>{
        return `api/dashboard/uatCount`
    }
}

export const ediDashboardProjectListApi = {
    getAllBacklogList : (urlId)=> {
        return `api/dashboard/backlogList`
    },
    getAllToBeStartedList: ()=>{
        return `api/dashboard/toBeStartedList`
    },
    getAllDeloyedList: ()=>{
        return `api/dashboard/deployedList`
    },
    getAllInProgressList: ()=>{
        return `api/dashboard/inProgressList`
    },
    getAllBlockedList: ()=>{
        return `api/dashboard/blockedList`
    },
    getAllUpcomingDeliveriesList: ()=>{
        return `api/dashboard/upcomingDeliveryList`
    },
    getAllUATList: ()=>{
        return `api/dashboard/uatList`
    },
    getAllCancelledList: ()=>{
        return `api/dashboard/cancelledList`
    },
    getAllNoUpdateList: ()=>{
        return `api/dashboard/noupdateList`
    },
    getAllNewRequestList:()=>{
        return `api/dashboard/newRequestList`
    },
    getAllDeployedProjectsList:()=>{
        return `api/dashboard/deployedProjectsList`
    },
}

export const ediDashboardColumnChartApi = {
    getBacklogProductWiseCount : (urlId)=> {
        return `api/dashboard/backlogProductWiseCount`
    },
    getBacklogMilestoneWise : (urlId)=> {
        return `api/dashboard/backlogMilestonetWise`
    }
}

export const ediDashboardLineChartApi = {
    getNewProjectsMonthWise : (urlId)=> {
        return `api/dashboard/newProjectsMonthWise`
    },
    getDeployedProjectsMonthWise : (urlId)=> {
        return `api/dashboard/deployedProjectsMonthWise`
    }
}

export const ediDashboardListApi = {
    getDeployedProjectsList : (urlId)=> {
        return `api/dashboard/deployedProjectsList`
    },
    getUpcomingDeliveriesList : (urlId)=> {
        return `api/dashboard/upcomingDeliveriesList`
    }
}

//the filters need to fix it in index or somewhere cuz this is related to the projects module
export const ediDashboardFilterApi = {
    getProductsFilter : (urlId)=> {
        // return `api/dashboard/productsFilter`
        return `api/projects/products`
    },
    getTeamsFilter : (urlId)=> {
        return `api/dashboard/teamsFilter`
    },
    getTypeFilter : (urlId)=> {
        return `api/dashboard/typeFilter`
    },
    getChannelFilter : (urlId)=> {
        return `api/dashboard/channelFilter`
    },
    getSegmentFilter : (urlId)=> {
        return `api/dashboard/segmentFilter`
    },
    getCategoryFilter : (urlId)=> {
        return `api/dashboard/categoryFilter`
    },
}