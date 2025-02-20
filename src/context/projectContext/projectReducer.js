import{
    DISPLAY_ALL_PROJECT_DETAILS_BEGIN,
    DISPLAY_ALL_PROJECT_DETAILS,
    DISPLAY_ALL_PROJECT_DETAILS_ERROR,

    HANDLE_PROJECT_FILTER,
    HANDLE_PROJECT_FILTER_CLEAR,

    GET_PROJECTLIST_OPTION_BEGIN,
    GET_PROJECTLIST_OPTION,
    GET_PROJECTLIST_OPTION_ERROR,

    ERR_NETWORK,
    ERR_NETWORK_CLEAR,
    ERR_NETWORK_SHOW,

} from "./projectAction"


const projectReducer = (state, action)=>{
    if(action.type === DISPLAY_ALL_PROJECT_DETAILS_BEGIN){
        return {
            ...state,
            isProjectListLoading: true
        }
    }

    if(action.type === DISPLAY_ALL_PROJECT_DETAILS){
        return {
            ...state,
            isListLoading:false,
            dataList: action.payload.data.data,
            dataListCount: action.payload.data.count
        }
    }

    if(action.type === DISPLAY_ALL_PROJECT_DETAILS_ERROR){
        return {
            ...state,
            isProjectListLoading:false 
        }
    }

    if(action.type === HANDLE_PROJECT_FILTER){
          return {
      ...state,
      projectListQuery: {
        ...state.projectListQuery,
        [action.payload.type]: action.payload.value,
      },
      // getAllEnrichmentData: [],
      // getAllEnrichmentDataCount: 0 
    };
    }

    if(action.type === HANDLE_PROJECT_FILTER_CLEAR){
         let queryList = { ...state.projectListQuery };
          if (action.payload.type in queryList) {
            queryList = Object.keys(queryList).reduce((acc, key) => {
              if (key !== action.payload.type) {
                acc[key] = queryList[key];
              }
              return acc;
            }, {});
          }
    return {
      ...state,
      projectListQuery: queryList,
      // getAllEnrichmentData: [],
      // getAllEnrichmentDataCount: 0 
    };
    }


  if(action.type === GET_PROJECTLIST_OPTION_BEGIN){
    return{
      ...state,
      isProjectListLoading: true
    }
  }

  if(action.type === GET_PROJECTLIST_OPTION){
    return{
      ...state,
    //   isProjectListLoading: false,
    //   projectFilterType: action.payload.type,
    //   projectFilterPriorites: action.payload.priorities,
      projectProductsFilterList: action.payload.products,
    //   projectFilterChannel: action.payload.channel,
    //   projectFilterStatus: action.payload.status,
      projectStatusFilterList: action.payload.roadmapStatuses,
      projectFilterMilestone: action.payload.projectMilestones,
      projectFilterTags: action.payload.projectTags,
      channelTypeOptionList: action.payload.channelType,
    //   createFormCountryListOption: action.payload.countryList,
    //   createFormCarrierListOption: action.payload.carrierList,
      teamListOptions: action.payload.teamList,
      geoScopeListOptions: action.payload.geoScopeList,
      segmentListOptions: action.payload.segmentList,
    //   createIntegrationTypeList: action.payload.integrationType,
      // projectFilterMessageType: action.payload.messageType,
      // projectFilterWeather: action.payload.weather 
    }
  }

  if(action.type === GET_PROJECTLIST_OPTION_ERROR){
    return{
      ...state,
      isProjectListLoading: false 
    }
  }

    
  if(ERR_NETWORK){
      return{
        ...state,
        triggerPageNotFound: true 
     }
    }
  if(ERR_NETWORK_SHOW){
      return{
        ...state,
        triggerPageNotFound: true 
      }
 }
  if(ERR_NETWORK_CLEAR){
      return{
        ...state,
        triggerPageNotFound: false 
      }
 }
}


export default projectReducer