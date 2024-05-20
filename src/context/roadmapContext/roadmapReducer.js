
import {
  DISPLAY_PARTNER_INFORMATION_BEGIN,
  DISPLAY_PARTNER_INFORMATION,
  DISPLAY_STATUS,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_ERROR,
  EDIT_ROADMAPCOMMENTS_BEGIN,
  EDIT_ROADMAPCOMMENTS,
  EDIT_ROADMAPCOMMENTS_DONE,
  HANDLE_CHANGE,
  HANDLE_PROJECT_FILTER,
  ADD_ROADMAPCOMMENTS_BEGIN,
  ADD_ROADMAPCOMMENTS,
  EDIT_EXTENDROADMAP_BEGIN,
  EDIT_EXTENDROADMAP,
  EDIT_EXTENDROADMAP_ERROR,
  EDIT_UPDATEROADMAPSTATUS_BEGIN,
  EDIT_UPDATEROADMAPSTATUS,
  EDIT_UPDATEROADMAPSTATUS_ERROR,
  EDIT_ONHOLDROADMAPSTATUS,
  EDIT_ONHOLDROADMAPSTATUS_ERROR,
  EDIT_ONHOLDROADMAPSTATUS_BEGIN,
  EDIT_CANCELROADMAPSTATUS_BEGIN,
  EDIT_CANCELROADMAPSTATUS,
  EDIT_CANCELROADMAPSTATUS_ERROR,
  CLEAR_VALUES,
  GET_PROJECTLIST_OPTION_BEGIN,
  GET_PROJECTLIST_OPTION,
  GET_PROJECTLIST_OPTION_ERROR,
  GET_PROJECTLIST_FILTEROPTION_BEGIN,
  GET_PROJECTLIST_FILTEROPTION,
  GET_PROJECTLIST_FILTEROPTION_ERROR,
  GET_PROJECTLIST_DATA_BEGIN,
  GET_PROJECTLIST_DATA,
  GET_PROJECTLIST_DATA_ERROR,
  HANDLE_PROJECT_FILTER_CLEAR,
  GET_ROADMAPLIST_DATA_BEGIN,
  GET_ROADMAPLIST_DATA,
  GET_ROADMAPLIST_DATA_ERROR,
  GET_ROADMAPLIST_DATA2_BEGIN,
  GET_ROADMAPLIST_DATA2,
  GET_ROADMAPLIST_DATA2_ERROR
} from "./roadmapAction";

const roadmapReducer = (state, action) => {
  if (action.type === DISPLAY_STATUS) {
    return {
      ...state,
      showAlert: true,
      alertType: "danger",
      alertText: "hold-on Roadmap",
    };
  }

  if (action.type === DISPLAY_PARTNER_INFORMATION_BEGIN) {
    return {
      ...state,
      // isLoading: true,
      isPartnerLoading:true,
      showAlert: false,
    };
  }

  if (action.type === DISPLAY_PARTNER_INFORMATION) {
    let icon = action.payload.carrierIcon.split(',')
    return {
      ...state,
      // isLoading: false,
      isPartnerLoading:false,
      partnerInformation: action.payload.partner,
      title: action.payload.titles,
      roadmapInformation: action.payload.roadmapInfo,
      carrierIcon: icon,
    };
  }

   if (action.type === DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN) {
    return {
      ...state,
      // isLoading: true,
      isCommentLoading: true,
      
    };
  }

   if (action.type === DISPLAY_ROAMDMAPCOMMENTS_INFORMATION) {
    // console.log("display information roadmap",state,action.payload)
    return {
      ...state,
      roadmapComments: [...action.payload.data],
      // isLoading: false,
      isCommentLoading: false,
    };
  }

  // Error
    if(action.type === EDIT_ROADMAPCOMMENTS_BEGIN){
    // return {...state,isLoading: true}
    return {...state,isCommentLoading: false,showCommentAlert: false,}
  }

  if(action.type === EDIT_ROADMAPCOMMENTS){
  return {
    ...state,
    // isLoading: false,
      showCommentAlert: true,
      alertType: 'success',
      isCommentLoading: true,
      alertText: "comment updated sucessfully"
  }
  }
  // BUG
  if(action.type === EDIT_ROADMAPCOMMENTS_DONE){
    return{
      ...state,
      showCommentAlert: true,
      alertType: 'success',
      isCommentLoading: false,
      alertText: "comment updated sucessfully"
    }
  }

  if(action.type === ADD_ROADMAPCOMMENTS_BEGIN){
    // console.log("is working while updating the edit roadmap")
    return {...state,isCommentLoading: false,}
  }

  if(action.type === ADD_ROADMAPCOMMENTS){
    return {
      ...state,
      isCommentLoading: true,
      showCommentAlert: true,
      alertType: 'success',
      alertText: "comment added sucessfully"
    }
  }

  if(action.type === EDIT_EXTENDROADMAP_BEGIN){
    return{
      ...state,
      // setLoader
      isCommentLoading: false,
    }
  }

  if(action.type === EDIT_EXTENDROADMAP){
    return{
      ...state,
      // showAlert: true,
      // isCommentLoading: true,
      showCommentAlert: true, //for loaded the entire page for commant need to load
      alertText: "Extend Roadmap successfully updated",
      alertType: "success",
      extendStatusCode: action.payload.extendStatusCode
    }
  }

  if(action.type === EDIT_EXTENDROADMAP_ERROR){
    return{
      ...state,
      showStatusAlert: true,
      alertType: 'info',
      alertText: "Contant Admin. Sever Error"
    }
  }

   if(action.type === EDIT_UPDATEROADMAPSTATUS_BEGIN ){
    return{
      ...state,
      // setLoader
    }
  }

  if(action.type === EDIT_UPDATEROADMAPSTATUS){
    return{
      ...state,
      showAlert: true,
      alertText: "Roadmap successfully updated",
      alertType: "Success"
    }
  }

  if(action.type === EDIT_UPDATEROADMAPSTATUS_ERROR){
    return{
      ...state,
      // showReqAlert: true,
      showStatusAlert: true,
      // alertText: action.payload.errorMessage,
      alertText: "Roadmap Cannot be go-live! - Active projects found!",
      alertType: "danger"
    }
  }

  if(action.type === EDIT_ONHOLDROADMAPSTATUS_BEGIN){
    return{
      ...state,
      showStatusAlert: false,
    }
  }

  if(action.type === EDIT_ONHOLDROADMAPSTATUS){
    return{
      ...state,
      // isPartnerLoading: false,
      showStatusAlert: true,
      // showAlert: true,
      showCommentAlert: true,
      alertText: "Your Status is on-hold",
      alertType: 'success'
    }
  }

  if(action.type === EDIT_ONHOLDROADMAPSTATUS_ERROR){
    // console.log("onHoldRoadmap status",action)
    return{
      ...state,
      showStatusAlert: true,
      // showAlert: true,
      alertText: action.payload.errorMessage,
      alertType: "danger"
    }
  }

  if(action.type === EDIT_CANCELROADMAPSTATUS_BEGIN){
     return{
      ...state,
      showStatusAlert: false,
      // isPartnerLoading: true,
    }
  }

  if(action.type === EDIT_CANCELROADMAPSTATUS){
    return{
      ...state,
      // showReqAlert: true,
      showStatusAlert: true,
      alertText: "Your Status is cancelled",
      alertType: 'info'
    }
  }

  if(action.type === EDIT_CANCELROADMAPSTATUS_ERROR){
    return{
      ...state,
      // showReqAlert: true,
      showStatusAlert: true,
      alertText: action.payload.errorMessage,
      alertType: "danger"
    }
  }


  if (action.type === HANDLE_CHANGE) {
    return {
      ...state,
      [action.payload.name]: action.payload.value,
    };
  }

  if(action.type === HANDLE_PROJECT_FILTER){
    // console.log("existing list",state.projectListQuery)
    return{
      ...state,
      // isRoadmapProjectListLoading: true,
      // projectListSelectedOption: {
      // ...state.projectListSelectedOption,
      // [action.payload.type]: action.payload.value
      // },
      projectListQuery: {
        ...state.projectListQuery,
        [action.payload.type]:action.payload.value
      }
    }
  }

  if(action.type === HANDLE_PROJECT_FILTER_CLEAR){
    let queryList = {...state.projectListQuery}
    // if(action.payload.type in state.projectListQuery){
      //     delete state.projectListQuery[action.payload.type]
      // }
      
  if (action.payload.type in queryList) {
  // Create a new object without the specified property
  queryList = Object.keys(queryList).reduce((acc, key) => {
    if (key !== action.payload.type) {
      acc[key] = queryList[key];
    }
    return acc;
  }, {});
}
    // console.log("queryList",queryList)
    return{
      ...state,
      projectListQuery: queryList
    }
  }


  if(action.type === CLEAR_VALUES){
    const initialState ={
      showAlert: false,
      alertType: null,
      showCommentAlert: false,
      selectStatusId: null,
      // -
      showStatusAlert: false,
      // gantt
      showGanttAlert: false,
      showGanttError: ""
    }
    return{
      ...state,
      ...initialState
    }
  }

  if(action.type === GET_PROJECTLIST_OPTION_BEGIN){
    return{
      ...state,
      isRoadmapProjectListLoading: true
    }
  }

  if(action.type === GET_PROJECTLIST_OPTION){
    // console.log("reducer filter",action.payload)
    return{
      ...state,
      isRoadmapProjectListLoading: false,
      projectFilterType: action.payload.type,
      projectFilterPriorites: action.payload.priorities,
      projectFilterProducts: action.payload.products,
      projectFilterChannel: action.payload.channel,
      projectFilterStatus: action.payload.status,
      roadmapFilterStatus: action.payload.roadmapStatuses,
      projectFilterMilestone: action.payload.milestones,
      createFormChannelTypeOption: action.payload.channelType,
      createFormCountryListOption: action.payload.countryList,
      createFormCarrierListOption: action.payload.carrierList,
      createFormTeamList: action.payload.teamList,
      createIntegrationTypeList: action.payload.integrationType,
      // projectFilterMessageType: action.payload.messageType,
      // projectFilterWeather: action.payload.weather 
    }
  }
  // --GET_PROJECTLIST_OPTION_ERROR
  if(action.type === GET_PROJECTLIST_FILTEROPTION_BEGIN){
    return {
      ...state,
      isProjectFilterLoading: true
    }
  }

  if(action.type === GET_PROJECTLIST_FILTEROPTION){
    return {
      ...state,
      isProjectFilterLoading: false,
      projectFilterPartner: action.payload.partnerFilter
    } 
  }
  // -- GET_PROJECTLIST_FILTEROPTION_ERROR
  //  roadmapProjectList
  if(action.type === GET_PROJECTLIST_DATA_BEGIN){
    return{
      ...state,
      isRoadmapProjectListLoading: true,  
    }
  }

  if(action.type === GET_PROJECTLIST_DATA){
    return{
      ...state,
      isRoadmapProjectListLoading: false,
      roadmapProjectList : action.payload.data.projectList,
      roadmapProjectListCount: action.payload.data.projectCount
    }
  }
  if(action.type === GET_PROJECTLIST_DATA_ERROR){
    return{
      ...state,
    }
  }

  if(action.type === GET_ROADMAPLIST_DATA_BEGIN){
    return{
      ...state,
      isRoadmapListLoading: true,
      showGanttAlert:true 
    }
  }

  if(action.type === GET_ROADMAPLIST_DATA){
    return{
      ...state,
      isRoadmapListLoading: false,
      roadmapDataList: action.payload.data,
      roadmapDataListCount : action.payload.count,
      showGanttAlert: false 
    }
  }

  if( action.type === GET_ROADMAPLIST_DATA_ERROR){
    // console.log("action",action.payload.errors)
    return{
      ...state,
      showGanttAlert: true,
      showGanttError: action.payload.errors
    }
  }
  if(action.type === GET_ROADMAPLIST_DATA2){
    // console.log("payload",action.payload.data)
    const updatedRoadmapData = [...state.roadmapDataList]
    updatedRoadmapData.push(...action.payload.data)
    return{
      ...state,
      isRoadmapListLoading: false,
      roadmapDataList: updatedRoadmapData,

      showGanttAlert: true
    }
  }

};

export default roadmapReducer;
