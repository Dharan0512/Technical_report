export const roadmapApi = {
    getRoadmapData: (host,urlId)=>{
        return `${host}/api/projects/roadmaps/show/${urlId}`
    },
    getRoadmapComments: (host,urlId)=>{
        return `${host}/api/projects/roadmaps/comments/${urlId}`
    },
    editRoadmapComments: (host,commentId)=>{
        return `${host}/api/projects/roadmaps/comments/${commentId}`
    },
    addRoadmapComments: (host)=>{
        return `${host}/api/roadmaps/comments`
    },
    extendRoadmap: (host,roadmapId)=>{
        return `${host}/api/roadmaps/extends/${roadmapId}`
    },
    updateStatus: (host,roadmapId)=>{
        return `${host}/api/roadmaps/status/${roadmapId}`
    },
    onHoldStatus: (host,roadmapId)=>{
        return `${host}/api/roadmaps/holds/${roadmapId}`
    },
    cancelStatus: (host,roadmapId)=>{
        return `${host}/api/roadmaps/cancels/${roadmapId}`
    },
    getRoadmapDataList: ()=>{
        return `/roadmaps?userId=10006`
        // return `${host}/api/roadmaps`
    }
}

export const roadmapProjectListApi = {
    optionProjectType: ()=>{
        return `/projects/types`
    },
    optionProjectPriorities: ()=>{
        return `/projects/priorities`
    },
    optionProjectProducts: ()=>{
        return `/projects/products`
    },
    optionProjectChannel: ()=>{
        return `/projects/channels`
    },
    optionProjectStatus: ()=>{
        return `/api/projects/statuses`
    },
    optionRoadmapStatus: (host)=>{
        return `/roadmaps/statuses`
    },
    optionProjectMilestones: (host)=>{
        return `/projects/milestones`
    },
    optionProjectMessageType: (host)=>{
        return `/projects/messagetypes`
    },
    optionProjectWeather: (host)=>{
        return `/api/projects/weathers`
    },
    optionProjectData: (host, roadmapId)=>{
        return `${host}/api/projects/${roadmapId}`
    },
    // partner && platform search
    optionSearchFilter: (query="*",type)=>{
        // console.log("checkSearch", query,type)
        return `/projects/partners?filter=${query}&filterType=${type}`
    },
    optionChannelType: (host)=>{
        return `${host}/api/projects/channels/types`
    },
    optionCountryList: (host)=>{
        return `${host}/api/projects/countries`
    },
    optionCarrierList: (host)=>{
        return `${host}/api/projects/carriers`
    },
    optionIntegrationTypeList: (host)=>{
        return `${host}/api/projects/integrations/types`
    },
    optionTeamsList: ()=>{
        return `/projects/teams`
    }

}