export const projectApi = {
    getAllProjectListAPI: ()=>{
        return `/api/projects/projectlist`;
    },
    getAllProjectDetailsListAPI: ()=>{
        return `/api/projects/list/details`;
    },
    getCustomColumnListAPI: ()=>{
        return `/api/projects/list/details/customviews`;
    },
    updateCustomColumnListAPI: ()=>{
        return `/api/projects/list/details/customviews`;
    },
    updateProjectHightlightsAPI: (id)=>{
        return `/api/projects/request/hightlights`;
    },
    updateProjectAttentionPointsAPI: (id)=>{
        return `/api/projects/request/attentionpoints`;
    },
    createNewProjectsAPI: ()=>{
        return `/api/projects/request`
    },
    updateNewProjectAPI: (id)=>{
        return `/api/projects/request/${id}`;
    },
    duplicateNewProjectAPI: ()=>{
        return `/api/projects/request/duplicate`;
    },

    // view project page
    getProjectDetailsById: (id)=>{
        return `/api/projects/request/${id}`;
    },
    getProjectsMilestoneDetailsById: (id)=>{
        return `/api/projects/request/milestone/${id}`;
    },
    updateProjectsMilestoneDetailsAPI:()=>{
        return `/api/projects/request/milestone`;
    },
    updateProjectsSkipMilestoneAPI:()=>{
        return `/api/projects/request/skip/milestone`;
    },
    createProjectCommentsAPI: ()=>{
        return `/api/projects/comments`;
    },
    getOnboardingCommentsAPI: (id)=>{
        return `/api/projects/comments/${id}`;
    },
    updateOnboardingCommentsAPI:(id)=>{
        return `/api/projects/comments/${id}`;
    },
    getProjectAttachmentAPI: (id)=>{
        return '/api/projects/attachment/upload'
    },
    deleteProjectAttachmentAPI:(id)=>{
        return '/api/projects/attachment/upload'
    },
    getAttachmentDownloadAPI: ()=>{
        return '/api/projects/attachment/download'
    },
    updateProjectWeatherAPI:()=>{
        return '/api/projects/request/weather'
    },
    updateProjectMarkAsDelayedAPI:()=>{
        return '/api/projects/request/markasdelayed'
    },
    updateProjectRemoveMarkAsDelayedAPI:()=>{
        return '/api/projects/request/removemarkasdelayed'
    },

    updateProjectSwitchMilestonesAPI: ()=>{
        return `/api/projects/request/switch/milestones`
    },

    projectRequestsBlockAPI:()=>{
        return `/api/projects/request/block`
    },
    projectRequestsUnBlockAPI:()=>{
        return `/api/projects/request/unblock`
    },
    projectRequestsCancelAPI:()=>{
        return `/api/projects/request/cancel`
    },
    projectRequestsDeleteAPI:()=>{
        return `/api/projects/request/delete`
    },
    projectRequestAuditLogs:(id)=>{
        return `/api/projects/request/auditlog/${id}`
    },
    projectRequestEmailLogs:(id)=>{
        return `/api/projects/request/emaillog/${id}`
    },
    updateProjectTagsAPI: (id)=>{
        return `/api/projects/request/tags/${id}`
    }
}

export const projectSetupAPI =  {

    // tags setup
    projectTagsList: ()=>{
        return `/api/projects/tagsSetups`
    },
    projectTagsListById: (id)=>{
        return `/api/projects/tagsSetups/${id}`
    },

    // milestone setup
    projectMilestoneList: ()=>{
        return `/api/projects/milestoneSetups`
    },
    projectMilestoneListById: (id)=>{
        return `/api/projects/milestoneSetups/${id}`
    },
    projectMilestoneFilters: ()=>{
        return `/api/projects/milestoneSetups/filters`
    },

    // product setup
    projectProductList: ()=>{
        return `/api/projects/productSetups`
    },
    projectProductListById: (id)=>{
        return `/api/projects/productSetups/${id}`
    },

    // setup filters
    projectProductFilters: ()=>{
        return `/api/projects/productSetups/filters`
    }
}

export const projectSetupFiltersAPI =  {
    projectTagsList: ()=>{
        return `/api/projects/tagsSetups/filters`
    },
}