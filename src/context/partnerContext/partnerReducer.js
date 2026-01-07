import {
  GET_ALL_PARTNERS_LIST_BEGIN,
  GET_ALL_PARTNERS_LIST,
  GET_ALL_PARTNERS_LIST_ERROR,
  GET_PARTNERS_FILTER_LIST_BEGIN,
  GET_PARTNERS_FILTER_LIST,
  GET_PARTNERS_FILTER_LIST_ERROR,
  GET_CATEGORIES_FILTER_BEGIN,
  GET_CATEGORIES_FILTER_LIST,
  GET_CATEGORIES_FILTER_ERROR,
     GET_LOI_FILTER_BEGIN,
    GET_LOI_FILTER_ERROR,
    GET_LOI_FILTER_SUCCESS,
  HANDLE_FILTER_CHANGE,
  HANDLE_FILTER_CHANGE_CLEAR,
  HANDLE_INPUT_CHANGE,
  GET_SEGMENT_FILTER_ERROR,
  GET_SEGMENT_FILTER_LIST,
  GET_SEGMENT_FILTER_BEGIN,
  CREATE_NEW_PARTNER_BEGIN,
  CREATE_NEW_PARTNER_SUCCESS,
  CREATE_NEW_PARTNER_ERROR,

  GET_PARTNER_FILTER_OPTIONS_BEGIN,
  GET_PARTNER_FILTER_OPTIONS_SUCCESS,
  GET_PARTNER_FILTER_OPTIONS_ERROR,

  CLEAR_PARTNERS_LIST,
  HANDLE_ALERT,
  ERR_NETWORK_CLEAR,
  ERR_NETWORK_SHOW,
  ERR_NETWORK,
      CREATE_NEW_PARTNER_MANUAL_BEGIN,
    CREATE_NEW_PARTNER_MANUAL_SUCCESS,
    CREATE_NEW_PARTNER_MANUAL_ERROR,
} from "./partnerAction";
const partnerReducer = (state, action) => {

    if(action.type === HANDLE_ALERT ){
    return{
      ...state,
      showAlert: false,
      alertMsg: [],
      setColor: "",
    }
  }

  if (action.type === HANDLE_FILTER_CHANGE) {
    const key = Object.keys(action.payload);
    let value;
    if (action.payload[key].value) {
      value = action.payload[key].value;
    } else {
      value = action.payload[key].map((id) => id.value).join(",");
    }
    //   const value = action.payload[key].value
    return {
      ...state,
      projectsFilterQuery: {
        ...state.projectsFilterQuery,
        [key]: value,
      },
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE_CLEAR) {
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.projectsFilterQuery };
      const { [key]: removedKey, ...updatedObj } = queryList;

    return {
      ...state,
      projectsFilterQuery: updatedObj,
    };
  }

  if(action.type === HANDLE_INPUT_CHANGE){
    const key=Object.keys(action.payload)  
    return{
      ...state,
      projectsFilterQuery: {
        ...state.projectsFilterQuery,
        [key]: action.payload[key]
      }
    }
  }
  if (action.type === GET_ALL_PARTNERS_LIST_BEGIN) {
    return {
      ...state,
      isPartnerListLoading: true,
      partnerDetailsList: [],
      partnerDetailsListCount: 0,
    };
  }

  if (action.type === GET_ALL_PARTNERS_LIST) {
    return {
      ...state,
      isPartnerListLoading: false,
      partnerDetailsList: action.payload.data.data,
      partnerDetailsListCount: action.payload.data.count,
    };
  }

  if (action.type === GET_ALL_PARTNERS_LIST_ERROR) {
    return {
      ...state,
      isPartnerListLoading: false,
      setColor: "red",
      showAlert: true,
      partnerDetailsList: [action.payload.errorMsg],
    };
  }

  if (action.type === GET_PARTNERS_FILTER_LIST_BEGIN) {
    return {
      ...state,
      isPartnerFilterListLoading: true,
    };
  }
  if (action.type === GET_PARTNERS_FILTER_LIST) {
    return {
      ...state,
      partnerFilterSuggestionsList: action.payload.data,
      isPartnerFilterListLoading: false,
    };
  }
  if (action.type === GET_PARTNERS_FILTER_LIST_ERROR) {
    return {
      ...state,
      partnerFilterSuggestionsList: [action.payload.errorMsg],
      isPartnerFilterListLoading: false,
    };
  }
  if (action.type === GET_CATEGORIES_FILTER_BEGIN) {
    return {
      ...state,
      isPartnerFilterListLoading: true,
    };
  }

  if (action.type === GET_CATEGORIES_FILTER_LIST) {
    return {
      ...state,
      categoryFilterSuggestionsList: action.payload.data,
      isPartnerFilterListLoading: false,
    };
  }
  if (action.type === GET_CATEGORIES_FILTER_ERROR) {
    return {
      ...state,
      categoryFilterSuggestionsList: [action.payload.errorMsg],
      isPartnerFilterListLoading: false,
    };
  }
  if (action.type === GET_SEGMENT_FILTER_BEGIN) {
    return {
      ...state,
      isPartnerFilterListLoading: true,
    };
  }

  if (action.type === GET_SEGMENT_FILTER_LIST) {
    return {
      ...state,
      segmentFilterSuggestionsList: action.payload.data,
      isPartnerFilterListLoading: false,
    };
  }
  if (action.type === GET_SEGMENT_FILTER_ERROR) {
    return {
      ...state,
      segmentFilterSuggestionsList: [action.payload.errorMsg],
      isPartnerFilterListLoading: false,
    };
  }
  
  if(action.type === GET_LOI_FILTER_BEGIN){
    return{
      ...state,
      levelOfInfluenceSuggestionsList:[],
      isPartnerFilterListLoading: true
    }
  }
  if(action.type === GET_LOI_FILTER_SUCCESS){
    return{
      ...state,
      levelOfInfluenceSuggestionsList: action.payload.data?.map((e) => ({ value: e.id, label: e.value })) || [],
      isPartnerFilterListLoading: false,
    }
  }
  if(action.type === GET_LOI_FILTER_ERROR){
    return{
      ...state,
      levelOfInfluenceSuggestionsList: [],
      isPartnerFilterListLoading: false, 
    }
  }
  if(action.type===CREATE_NEW_PARTNER_BEGIN){
    return{
      ...state,
      isPartnerCreationLoading:true
    }
  }
  if(action.type===CREATE_NEW_PARTNER_SUCCESS){
    return{
      ...state,
      isPartnerCreationLoading:false,
      setColor: "green",
      showAlert: true,
      alertMsg: "Partner Successfully Created",
    }
  }
  if(action.type===CREATE_NEW_PARTNER_ERROR){
    return{
      ...state,
      isPartnerCreationLoading:false,
      setColor: "red",
      showAlert: true,
      alertMsg: action.payload.errorMsg[0],
    }
  }

  if(action.type ===   GET_PARTNER_FILTER_OPTIONS_BEGIN){
    return{
      ...state,
      isSuggestionListLoading: true,
      partnerAutoSuggestionList: []
    }
  }
  if(action.type ===   GET_PARTNER_FILTER_OPTIONS_SUCCESS){
    return{
      ...state,
      isSuggestionListLoading: false,
      partnerAutoSuggestionList: action.payload.data[0]
    }
  }
  if(action.type ===   GET_PARTNER_FILTER_OPTIONS_ERROR){
    return{
      ...state,
      isSuggestionListLoading: false,
      partnerAutoSuggestionList: {},
      setColor: "red",
      showAlert: true,
      alertMsg: action.payload.errorMsg[0]
    }
  }
  if(action.type === CLEAR_PARTNERS_LIST){
    const {key,value} = action.payload;
    return{
      ...state,
      [key]: value,
    }
  }

    if(action.type === ERR_NETWORK){
      return{
        ...state,
        triggerPageNotFound: true 
     }
    }
  if(action.type === ERR_NETWORK_SHOW){
      return{
        ...state,
        triggerPageNotFound: true 
      }
 }
  if( action.type === ERR_NETWORK_CLEAR){
      return{ 
        ...state,
        triggerPageNotFound: false 
      }
 }
  
if(action.type === CREATE_NEW_PARTNER_MANUAL_BEGIN){
  return{
    ...state,
     isPartnerCreationLoading:true,
  }
}
  if(action.type === CREATE_NEW_PARTNER_MANUAL_SUCCESS){
    return{
      ...state,
      isPartnerCreationLoading:false,
      setColor: "green",
      showAlert: true,
      alertMsg: "Partner Successfully Created",
    }
  }
  if(action.type === CREATE_NEW_PARTNER_MANUAL_ERROR){
    return{
      ...state,
      isPartnerCreationLoading:false,
      setColor: "red",
      showAlert: true,
      alertMsg: action.payload.errorMsg[0],
    }
  }
};

export default partnerReducer;
