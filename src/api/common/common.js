import axios from "axios"
const localhost = "http://localhost:4000";
const localhostEnv = process.env.REACT_APP_API_URL;
export const axiosInstance = axios.create({ baseURL: localhostEnv});

export const commonfilterListApi = {
     optionSearchFilter: (query="*",type)=>{
        return `api/projects/partners?filter=${query}&filterType=${type}`
     //    return `api/projects/partners?filter=${query}&filterType=${type}&WithPartnerCode=Y`
     },
     optionPartnerSearchFilter: (query="*",type)=>{
          return `api/projects/partners?filter=${query}&filterType=${type}`
          // return `api/projects/partners`
     },
     optionPlatformSearchFilterWithOutPlatformCode: (query="*",type)=>{
         return `api/projects/withoutcode/partners?filter=${query}&filterType=Platform`
     },
     optionPartnerSearchFilterForBPcode: (query="*",type)=>{
          return `api/projects/partners/code?filter=${query}&filterType=${type}`
     },
     optionSearchFilterWithoutPartnerCode: (query="*",type)=>{
        return `api/projects/withoutcode/partners?filter=${query}&filterType=${type}`
     //    return `api/projects/partners?filter=${query}&filterType=${type}&WithPartnerCode=Y`
     },
    optionPartnerTypeList: ()=>{
        return `/api/onboarding/filter/partnerType`
    },

}


export const projectListFilterApi = {
    optionProjectType: ()=>{
        return `/projects/types`
    },
    optionProjectPriorities: ()=>{
        return `/projects/priorities`
    },
    optionProjectProducts: ()=>{
        return `/api/projects/products`
    },
    optionProjectChannel: ()=>{
        return `/projects/channels`
    },
    optionProjectStatus: ()=>{
        return `/api/projects/status`
    },
    optionProjectMilestones: (host)=>{
        return `/api/projects/milestones`
    },
    optionProjectTags: (host)=>{
        return `/api/projects/Tags`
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
    optionChannelType: ()=>{
        return `/api/projects/channelType`
    },
    optionGeoScopesList: ()=>{
        return `/api/projects/geoscopes`
    },
    optionSegmentList: ()=>{
        return `/api/projects/segments`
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
        return `/api/projects/teams`
    },
   
}