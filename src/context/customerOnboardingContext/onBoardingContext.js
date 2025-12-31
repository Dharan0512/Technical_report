import React, {useContext, useReducer, useMemo} from "react";
import {
   GET_TYPE_FILTER_BEGIN,
   GET_TYPE_FILTER,
   GET_TYPE_FILTER_ERROR,

   GET_ONBOARDING_LIST_BEGIN,
   GET_ONBOARDING_LIST_SUCCESS,
   GET_ONBOARDING_LIST_ERROR,

   //country filter
   GET_COUNTRY_FILTER_LIST_BEGIN,
   GET_COUNTRY_FILTER_LIST_SUCCESS,
   GET_COUNTRY_FILTER_LIST_ERROR,

   GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN,
   GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS,
   GET_ONBOARDING_STATUS_FILTER_LIST_ERROR,

   GET_ECOMRO_FILTER_LIST_BEGIN,
   GET_ECOMRO_FILTER_LIST_ERROR,
   GET_ECOMRO_FILTER_LIST_SUCCESS,

   GET_PARTNER_SUGGESTIONS_LIST_BEGIN,
   GET_PARTNER_SUGGESTIONS_LIST_SUCCESS,
   GET_PARTNER_SUGGESTIONS_LIST_ERROR,

   GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN,
   GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS,
   GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR,

   HANDLE_FILTER_CHANGE,
   HANDLE_INPUT_CHANGE,
   HANDLE_FILTER_CHANGE_CLEAR,

   GET_COCKPIT_PARTNER_LIST_BEGIN,
   GET_COCKPIT_PARTNER_LIST_SUCCESS,
   GET_COCKPIT_PARTNER_LIST_ERROR,

   GET_ONBOARDING_PRODUCTS_BEGIN,
   GET_ONBOARDING_PRODUCTS_SUCCESS,
   GET_ONBOARDING_PRODUCTS_ERROR,

   GET_ONBOARDING_PACKAGE_LIST_BEGIN,
   GET_ONBOARDING_PACKAGE_LIST_SUCCESS,
   GET_ONBOARDING_PACKAGE_LIST_ERROR,

   CREATE_NEW_ONBOARDING_REQUEST_BEGIN,
   CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
   CREATE_NEW_ONBOARDING_REQUEST_ERROR,

   GET_ONBOARDING_ID_DATA_BEGIN,
   GET_ONBOARDING_ID_DATA_SUCCESS,
   GET_ONBOARDING_ID_DATA_ERROR,

   GET_APCODE_PRD_DATA_BEGIN,
   GET_APCODE_PRD_DATA_SUCCESS,
   GET_APCODE_PRD_DATA_ERROR,

   GET_APCODE_UAT_DATA_BEGIN,
   GET_APCODE_UAT_DATA_SUCCESS,
   GET_APCODE_UAT_DATA_ERROR,

   GET_COCKPITCLIENT_PRD_DATA_BEGIN,
   GET_COCKPITCLIENT_PRD_DATA_SUCCESS,
   GET_COCKPITCLIENT_PRD_DATA_ERROR,

   GET_COCKPITCLIENT_UAT_DATA_BEGIN,
   GET_COCKPITCLIENT_UAT_DATA_SUCCESS,
   GET_COCKPITCLIENT_UAT_DATA_ERROR,

   ERR_NETWORK,
   ERR_NETWORK_CLEAR,
   ERR_NETWORK_SHOW,

   CREATE_APCODE_BEGIN,
   CREATE_APCODE_SUCCESS,
   CREATE_APCODE_ERROR,

   CREATE_EXISTING_APCODE_BEGIN,
   CREATE_EXISTING_APCODE_SUCCESS,
   CREATE_EXISTING_APCODE_ERROR,

   CREATE_COCKPIT_CLIENT_BEGIN,
   CREATE_COCKPIT_CLIENT_SUCCESS,
   CREATE_COCKPIT_CLIENT_ERROR,

   CREATE_EXISTING_COCKPIT_CLIENT_BEGIN,
   CREATE_EXISTING_COCKPIT_CLIENT_SUCCESS,
   CREATE_EXISTING_COCKPIT_CLIENT_ERROR,

   GET_REQUESTED_PRODUCTS_DATA_BEGIN,
   GET_REQUESTED_PRODUCTS_DATA_SUCCESS,
   GET_REQUESTED_PRODUCTS_DATA_ERROR,

   GET_ONBOARD_MESSAGESETUP_BEGIN,
   GET_ONBOARD_MESSAGESETUP_SUCCESS,
   GET_ONBOARD_MESSAGESETUP_ERROR,
   GET_ONBOARD_MESSAGESETUP_FINAL,

   CREATE_ONBOARD_PARTNER_GROUPING_BEGIN,
   CREATE_ONBOARD_PARTNER_GROUPING_SUCCESS,
   CREATE_ONBOARD_PARTNER_GROUPING_ERROR,
   CREATE_ONBOARD_PARTNER_GROUPING_FINAL,


   ONBOARD_PARTNER_SCOPE_BEGIN,
   ONBOARD_PARTNER_SCOPE_SUCCESS,
   ONBOARD_PARTNER_SCOPE_ERROR,

   ADD_ONBOARDING_COMMENTS_BEGIN,
   ADD_ONBOARDING_COMMENTS_SUCCESS,
   ADD_ONBOARDING_COMMENTS_ERROR,

   EDIT_ONBOARDING_COMMENTS_BEGIN,
   EDIT_ONBOARDING_COMMENTS_SUCCESS,
   EDIT_ONBOARDING_COMMENTS_ERROR,

    GET_ONBOARDING_COMMENTS_BEGIN,
    GET_ONBOARDING_COMMENTS_SUCCESS,
    GET_ONBOARDING_COMMENTS_ERROR,

    GROUPING_PRODUCTS_EXISTING_LIST_BEGIN,
    GROUPING_PRODUCTS_EXISTING_LIST_SUCCESS,
    GROUPING_PRODUCTS_EXISTING_LIST_ERROR,

    SKIP_GROUPING_BEGIN,
    SKIP_GROUPING_SUCCESS,
    SKIP_GROUPING_ERROR,

    DELETE_EXISTING_GROUPED_PARTNERS_BEGIN,
    DELETE_EXISTING_GROUPED_PARTNERS_SUCCESS,
    DELETE_EXISTING_GROUPED_PARTNERS_ERROR,

    GROUPING_MESSAGE_CODE_LIST_BEGIN,
    GROUPING_MESSAGE_CODE_LIST_SUCCESS,
    GROUPING_MESSAGE_CODE_LIST_ERROR,

    GET_EXISTING_PARTNER_SEARCH_BEGIN,
    GET_EXISTING_PARTNER_SEARCH_SUCCESS,
    GET_EXISTING_PARTNER_SEARCH_ERROR,

    GET_PRODUCT_GROUP_OPTION_BEGIN,
    GET_PRODUCT_GROUP_OPTION_SUCCESS,
    GET_PRODUCT_GROUP_OPTION_ERROR,

    GET_REQUEST_REASON_OPTIONS_BEGIN,
    GET_REQUEST_REASON_OPTIONS_SUCCESS,
    GET_REQUEST_REASON_OPTIONS_ERROR,

    GET_ONBOARD_AUDIT_LOGS_BEGIN,
    GET_ONBOARD_AUDIT_LOGS_SUCCESS,
    GET_ONBOARD_AUDIT_LOGS_ERROR,

    GET_ONBOARD_EMAIL_LOGS_BEGIN,
    GET_ONBOARD_EMAIL_LOGS_SUCCESS,
    GET_ONBOARD_EMAIL_LOGS_ERROR,

    ONBOARD_PRODUCTS_BLOCK_BEGIN,
    ONBOARD_PRODUCTS_BLOCK_SUCCESS,
    ONBOARD_PRODUCTS_BLOCK_ERROR,

    ONBOARD_PRODUCTS_CANCEL_BEGIN,
    ONBOARD_PRODUCTS_CANCEL_SUCCESS,
    ONBOARD_PRODUCTS_CANCEL_ERROR,

    ONBOARD_PRODUCTS_UNBLOCK_BEGIN,
    ONBOARD_PRODUCTS_UNBLOCK_SUCCESS,
    ONBOARD_PRODUCTS_UNBLOCK_ERROR, 

    PRODUCTS_UAT_COMPLETE_BEGIN,
    PRODUCTS_UAT_COMPLETE_SUCCESS,
    PRODUCTS_UAT_COMPLETE_ERROR,

    HANDLE_ALERT,

    GET_ONBOARD_REPORTS_BEGIN,
    GET_ONBOARD_REPORTS_SUCCESS,
    GET_ONBOARD_REPORTS_ERROR,

    UPDATE_ONBOARDING_REQUEST_BEGIN,
    UPDATE_ONBOARDING_REQUEST_SUCCESS,
    UPDATE_ONBOARDING_REQUEST_ERROR,

    GET_REFRESH_PRODUCTS_SCOPE_BEGIN,
    GET_REFRESH_PRODUCTS_SCOPE_SUCCESS,
    GET_REFRESH_PRODUCTS_SCOPE_ERROR,

    SKIP_NOTIFY_ONBOARD_PRODUCTS_BEGIN,
    SKIP_NOTIFY_ONBOARD_PRODUCTS_SUCCESS,
    SKIP_NOTIFY_ONBOARD_PRODUCTS_ERROR,

    GET_ONBOARD_NOTIFICATION_TEMPLATE_BEGIN,
    GET_ONBOARD_NOTIFICATION_TEMPLATE_SUCCESS,
    GET_ONBOARD_NOTIFICATION_TEMPLATE_ERROR,

    GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_BEGIN,
    GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_SUCCESS,
    GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_ERROR,

      UPLOAD_ATTACHMENT_BEGIN,
  UPLOAD_ATTACHMENT_PROGRESS,
  UPLOAD_ATTACHMENT_SUCCESS,
  UPLOAD_ATTACHMENT_ERROR,

    SEND_NOTIFY_DRAFT_BEGIN,
  SEND_NOTIFY_DRAFT,
  SEND_NOTIFY_DRAFT_ERROR,

  REDUCE_ELEMENT,
  CLEAR_VALUES,

    HANDLE_VALUE_CHANGE,
  HANDLE_VALUE_CHANGE_CLEAR,
  HANDLE_VALUE_CHANGE_REMOVE,

  UPDATE_COCKPIT_REQUEST_BEGIN,
  UPDATE_COCKPIT_REQUEST_SUCCESS,
  UPDATE_COCKPIT_REQUEST_ERROR,

  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_BEGIN,
  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_SUCCESS,
  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_ERROR,

  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_BEGIN,
  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_SUCCESS,
  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_ERROR,

  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_BEGIN,
  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_SUCCESS,
  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_ERROR,

  GET_DYNAMIC_ONBOARDING_LIST_SUCCESS,
  GET_DYNAMIC_ONBOARDING_LIST_BEGIN,
  GET_DYNAMIC_ONBOARDING_LIST_ERROR,

  GET_SEARCH_OPTION_BEGIN,
  GET_SEARCH_OPTION_SUCCESS,
  GET_SEARCH_OPTION_ERROR,

HANDLE_DYNAMIC_FILTER_CHANGE,
HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR,
HANDLE_DYNAMIC_INPUT_CHANGE,

DELETE_ONBOARDING_PRODUCT_SETUP_BEGIN,
DELETE_ONBOARDING_PRODUCT_SETUP_SUCCESS,
DELETE_ONBOARDING_PRODUCT_SETUP_ERROR,

} from "./onBoardingAction"

import serverHost from "../globalContext/appContext";
import onBoardingReducer from "./onBoardingReducer";
import { onboardingApi,onboardingFilterApi } from "../../api/onboarding";
import { commonfilterListApi } from "../../api/common";
import axios from "axios";
import { useParams } from "react-router-dom";
import { getUserId } from "../../components/Common/utils/localStorage";
import { errorNotify, successNotify } from "../../helpers/notifyMessage";
import { onboardingLaraMessageSetupAPI, onboardingProductSetupAPI } from "../../api/onboarding/onboarding";
export const initialState = {
    showAlert: false,
    alertMsg: [],
    showApCodeAlert: false,
    setColor: "",
    isRequestedProductsLoading: false,
    onboardingProductsList: [],

    onboardingFilterQuery: {SortBy:'D'},
    isOnboardingListLoading: false,
    onboardingListDataCount: 0,
    onboardingListData: [],

    onboardingPartnerFilterSuggestionsList: [],
    partnerTypeFilterSuggestionsList: [],
    countryFilterSuggestionsList:[],
    eComROFilterSuggestionsList:[],
    onboardingStatusFilterSuggestionsList:[],
    partnerFilterSuggestionsList: [],
    // partnerTypeFilterSuggestionsList:[],
    isOnboardingFilterLoading: false,
    isOnboardingPartnerLoading: false,

    // equivallents cockpit data
    cockpitPartnerDetailsLoading: false,
    cockpitPartnerDetailsPRODList:[],
    cockpitPartnerDetailsUATList:[],
    cockpitPartnerDetailsListCount: 0,

    isOnboardingProductsListLoading: false,
    // onboardingProductsList: [],

    isOnboardingProductsPackageListLoading: true,
    onboardingPackageList: [], 

    isNewOnboardingRequestLoading: false,
    newOnboardingRequestId: null,
    
    isOnboardingDataLoading: false,
    viewOnboardingData: [],

    isCreateApCodeLoading: false,

    apCodeDetailsLoading: false,
    applicativeCodeDetailsPRD: [],
    applicativeCodeDetailsUAT: [],

    cockpitDetailsPRDLoading: false,
    cockpitDetailsUATLoading: false,
    cockpitClientDetailsPRD: [],
    cockpitClientDetailsUAT: [],

    isUpdateCockpitClientLoading: false,

    loadingMessageSetupRows: {},

    loadingScopeSetupRows: {},
    isOnboardParterScopeLoading:false,

    loadingGroupSetupRows:{},
    isOnboardPartnerGrouping: false,
    isOnboardPartnerGroupingsetColor: "",

    isProductMessageLoading: false,
    isDeleteOnboardExistingGrouping: false,
    onboardProductMessageList:[],

    loadingUatRows: {},

    // comments
    onboardCommentList:[],
    isOnboardCommentLoading: false,
    showOnboardCommentAlert: false,

    isAddPartnerLoading: false,
    laraPartnerData:[],
    laraPartnerIsNext:false,

    productGroupOptionList:[],

    loadBlockCancelOptions:[],
    isLogLoading: false,
    onboardingAuditLogsList: [],
    onboardingEmailLogsList: [],

    isProductBlockLoading: false,
    isProductUnBlockLoading: false,
    isProductCancelLoading: false,
    isProductControlColor: "",
    isRequestControlColor: "",

    isRefreshScopeLoading: false,
    isSkipNotifyLoading: false,

    onboardNotificationTemplateProductsList: [],
    isNotificationTemplateProductsLoading: false,

    isAttachmentProgressLoading: false, 
    attachmentedFileCollectionData:[],
    progress: {started: false,pc:0 },

    isSendNotifyLoading: false,
    emailNotifyQuery:{},
    emailNotifyQueryOption:{To:[],Cc:[],Bcc:[]},

    isInitalOnboardingProductSetupListLoading: false,
    isOnboardingProductSetupListLoading: false,
    onboardingProductSetupListData: [],
    onboardingProductSetupListDataCount: 0,

    onboardingProductListQuery:{},
    isDeleteOnboardingProductSetupLoading: false,

    onboardingLaraMessageSetupListData: [],
    isOnboardingLaraMessageSetupListLoading: false,

    onboardingMessageSetupListQuery: {},
    isonboardingMessageSetupListQueryLoading: false,
};

const axiosInstance = serverHost;

const OnBoardingContext = React.createContext();

const parseMessageSetupDate = (isoDateString) => {
    // Extract the date part (YYYY-MM-DD) from the input
    const datePart = isoDateString.split("T")[0];
    
    // Split the date into components
    const [year, month, day] = datePart.split("-");
    
    // Return the formatted date as "DD MM YYYY"
    return `${day} ${month} ${year}`;
  }
const OnBoardingProvider = ({ children }) => {

    const [state, dispatch] = useReducer(onBoardingReducer, initialState);
    const {id} = useParams()

   const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };

  // manage to handle emailQuery values
    const handleValueChange = (value,action)=>{
    //select-option,pop-value,removed-value,clear
    if(action.action === "select-option"){
      dispatch({
        type: HANDLE_VALUE_CHANGE,
        payload: {[action.name]: value },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_VALUE_CHANGE_CLEAR,
        payload: { [action.name]: action.removedValue },
      });
    }else if(action.action === "pop-value" || action.action === "remove-value"){
      dispatch({
        type: HANDLE_VALUE_CHANGE_REMOVE,
        payload: {[action.name]: action.removedValue },
      });
    }
  }

    const handleOnboardingQueryChange = (action,value)=>{
    if(action.action === "select-option"){
      
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_FILTER_CHANGE_CLEAR,
        payload: { [action.name]: value },
      });
    }else if(action.action === "remove-value"){
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "input-change"){
      dispatch({
        type: HANDLE_INPUT_CHANGE,
        payload: { [action.name]: value },
      });
    }
  }

    const displayAllOnboardingRequest = async (query = {}, range = "0-19") => {
        dispatch({
            type: GET_ONBOARDING_LIST_BEGIN,
            payload: { ...state },
        });
        try {
            const response = await axiosInstance.get(
            onboardingApi.getOnboardingListAPI(),
            { params: query || {}, crossdomain: true, headers: { range: range } }
            );
            let data = response.data;
            dispatch({
                type: GET_ONBOARDING_LIST_SUCCESS,
                payload: {
                ...state,
                data,
                },
            });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARDING_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  };

  const displayDynamicOnboardingRequest = async ({
  query = {},
  loadingKey = "isOnboardingListLoading",
  dataKey = "onboardingListData",
  apiFn = onboardingApi.getOnboardingListAPI,
},range) => {
  // Set loading state
  dispatch({
    type: GET_DYNAMIC_ONBOARDING_LIST_BEGIN,
    payload: {
      ...state,
      [loadingKey]: true,
      [dataKey]: [],
    },
  });

  try {
    const response = await axiosInstance.get(apiFn(), {
      params: query || {},
      crossdomain: true,
      headers: { range },
    });

    const data = response.data;

    // Success dispatch
    dispatch({
      type: GET_DYNAMIC_ONBOARDING_LIST_SUCCESS,
      payload: {
        ...state,
        [dataKey]: data?.data,
        [`${dataKey}Count`]: data?.count,
        [loadingKey]: false,
      },
    });
  } catch (error) {
    const errorMsg = error?.response?.data || error.message;

    // Error dispatch
    dispatch({
      type: GET_DYNAMIC_ONBOARDING_LIST_ERROR,
      payload: {
        ...state,
        [loadingKey]: false,
        errorMsg,
      },
    });
  }
};


const displayOnboardingListSearchFilterOption = async(query,range="0-49",apiFun)=>{
    dispatch({ type: GET_SEARCH_OPTION_BEGIN,payload:{
      ...state,
      filterKey: query?.filterName,
    } });
     try {
      const response = await axiosInstance.get(
        apiFun,
        { params: {userId: getUserId(),...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: GET_SEARCH_OPTION_SUCCESS,
        payload: {
          ...state,
          data,
          filterKey: query?.filterName
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_SEARCH_OPTION_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
}

  const handleDynamicOnboardingListQueryChangeOld = (key,action,value)=>{
    if(action.action === "select-option"){
      dispatch({
        type: HANDLE_DYNAMIC_FILTER_CHANGE,
        payload: { [action.name]: value,key:key },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR,
        payload: { [action.name]: value,key:key },
      });
    }else if(action.action === "remove-value"){
      dispatch({
        type: HANDLE_DYNAMIC_FILTER_CHANGE,
        payload: { [action.name]: value,key:key },
      });
    }else if(action.action === "deselect-option"){
      dispatch({
        type: HANDLE_DYNAMIC_FILTER_CHANGE,
        payload: { [action.name]: value,key:key },
      });
    }
    else if(action.action === "input-change"){
      dispatch({
        type: HANDLE_DYNAMIC_INPUT_CHANGE,
        payload: { [action.name]: value },
      });
    }
  }

  const handleDynamicOnboardingListQueryChange = (key, action, value) => {
  const payload = { key, name: action.name, value };

  switch (action.action) {
    case "select-option":
    case "remove-value":
    case "deselect-option":
      dispatch({ type: HANDLE_DYNAMIC_FILTER_CHANGE, payload });
      break;

    case "clear":
      dispatch({ type: HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR, payload });
      break;

    case "input-change":
      dispatch({ type: HANDLE_DYNAMIC_INPUT_CHANGE, payload });
      break;

    default:
      break;
  }
};

          
  const getOnboardingPartnersFilterList = async (query={},range="0-9")=>{
        dispatch({
            type: GET_PARTNER_SUGGESTIONS_LIST_BEGIN,
            payload: { ...state },
            });
    try {
      const response = await axiosInstance.get(
        onboardingFilterApi.getOnboardingPartnerFilterAPI(),
        { params: {WithPartnerCode:"Y",...query} || {WithPartnerCode:"Y"}, crossdomain: true,range:range}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_PARTNER_SUGGESTIONS_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PARTNER_SUGGESTIONS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

   const getOnboardingPartnersFormFilterList = async (query={},range="0-9")=>{
        dispatch({
            type: GET_PARTNER_SUGGESTIONS_LIST_BEGIN,
            payload: { ...state },
            });
    try {
      const response = await axiosInstance.get(
        commonfilterListApi.optionSearchFilter(query?.input,"Partner"),
        { params:{WithPartnerCode:"N"}, crossdomain: true,range:range}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_PARTNER_SUGGESTIONS_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PARTNER_SUGGESTIONS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }


   const getOnboardingPartnersTypeFilterList = async (query={})=>{
        dispatch({
            type: GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN,
            payload: { ...state },
            });
    try {
      const response = await axiosInstance.get(
        commonfilterListApi.optionPartnerTypeList(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }
    
  const getCountryFilterList = async (query={})=>{
        dispatch({
            type: GET_COUNTRY_FILTER_LIST_BEGIN,
            payload: { ...state },
            });

    try {
      const response = await axiosInstance.get(
        onboardingFilterApi.getCountryFilterAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_COUNTRY_FILTER_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_COUNTRY_FILTER_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

    const getOnboardingPackageList = async (query={})=>{
     dispatch({
         type: GET_ONBOARDING_PACKAGE_LIST_BEGIN,
         payload: { ...state },
      });
    try {
      const response = await axiosInstance.get(
        onboardingApi.getOnboardingPackageListAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_ONBOARDING_PACKAGE_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARDING_PACKAGE_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

  const getOnboardingProducts = async (query={})=>{
     dispatch({
            type: GET_ONBOARDING_PRODUCTS_BEGIN,
            payload: { ...state },
            });

    try {
      const response = await axiosInstance.get(
        onboardingApi.getOnboardingProductsAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_ONBOARDING_PRODUCTS_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARDING_PRODUCTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }
    
  
  const getOnboardingStatusFilterList = async (query={})=>{
        dispatch({
            type: GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN,
            payload: { ...state },
        });

    try {
      const response = await axiosInstance.get(
        onboardingFilterApi.getOnboardingStatusFilterAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARDING_STATUS_FILTER_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

      
  const getEcomROFilterList = async (query={})=>{
        dispatch({
            type: GET_ECOMRO_FILTER_LIST_BEGIN,
            payload: { ...state },
            });

    try {
      const response = await axiosInstance.get(
        onboardingFilterApi.getEComROFilterAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_ECOMRO_FILTER_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ECOMRO_FILTER_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

  const getPartnerDetailsFromCockpit = async (query={},range)=>{
    dispatch({
            type: GET_COCKPIT_PARTNER_LIST_BEGIN,
            payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        onboardingApi.getOnboardingPartnerDetailsFromCockpit(),
        { params: query || {}, crossdomain: true, headers: {range:range}}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_COCKPIT_PARTNER_LIST_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
      console.error("Error fetching onboarding request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_COCKPIT_PARTNER_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

   const createNewOnboardingRequest = async (data) => {
    try {
      dispatch({
        type: CREATE_NEW_ONBOARDING_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        onboardingApi.createNewOnboardingAPI(),
        data
      );
      const responseData = response.data;
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
          payload: {
            ...state,
            setColor: "green",
            data: responseData,
          },
        });
      }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_NEW_ONBOARDING_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  const createOnboardingProductsSetupAndMessageSetupRequest = async(data,handleClose,apiFn)=>{
        try {
      dispatch({
        type: CREATE_NEW_ONBOARDING_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        apiFn(),
        data
      );
      const responseData = response.data;
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
          payload: {
            ...state,
            setColor: "green",
            data: responseData,
          },
        });
        displayOnboardingListSearchFilterOption({filterName:"APIID",filter:""},"0-24",onboardingProductSetupAPI.optionSearchFilterList())
        displayOnboardingListSearchFilterOption({filterName:"NAME",filter:""},"0-24",onboardingProductSetupAPI.optionSearchFilterList())
        displayDynamicOnboardingRequest({
          query: { userId: getUserId() },
          loadingKey: "isOnboardingProductSetupListLoading",
          dataKey: "onboardingProductSetupListData",
          apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
        })
        displayDynamicOnboardingRequest({
        query: { userId: getUserId() },
        loadingKey: "isOnboardingLaraMessageSetupListLoading",
        dataKey: "onboardingLaraMessageSetupListData",
        apiFn: onboardingLaraMessageSetupAPI.getOnboardingLaraMessageSetupsDetailsAPI,
        })
        successNotify("Onboarding Products Created");
        handleClose()
      }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_NEW_ONBOARDING_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      console.log("errorMeg",errorMsg);
      errorNotify(errorMsg[0]);
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  }

    const updateOnboardingProductsSetupAndMessageSetupRequest = async(id,data,handleClose,apiFn,metaData)=>{
    try {
      dispatch({
        type: UPDATE_ONBOARDING_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.patch(
        apiFn(id),
        data
      );
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_ONBOARDING_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });
        // console.log("responseData",responseData);
        successNotify(responseData);
        handleClose();
        
        // already applied filter used render here
         displayDynamicOnboardingRequest({
          query: { ...metaData?.query, userId: getUserId() },
          loadingKey: "isOnboardingProductSetupListLoading",
          dataKey: "onboardingProductSetupListData",
          apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
        })
        // already applied filter used render here
         displayDynamicOnboardingRequest({
        query: { ...metaData?.query, userId: getUserId() },
        loadingKey: "isOnboardingLaraMessageSetupListLoading",
        dataKey: "onboardingLaraMessageSetupListData",
        apiFn: onboardingLaraMessageSetupAPI.getOnboardingLaraMessageSetupsDetailsAPI,
        })
      }
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_ONBOARDING_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(()=>{
        handleShowAlert();
      },100)
    }
    }
  }

    const deleteOnboardingProductsSetup = async(body,onClose)=>{
     dispatch({
      type: DELETE_ONBOARDING_PRODUCT_SETUP_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(
        onboardingProductSetupAPI?.deleteOnboardingProductSetupAPI(body?.id),
        { params: body }
      );
      const data = response.data;
      const successMsg = "Product Setup Deleted Successfully"
      if (response.status === 200) {
        dispatch({
          type: DELETE_ONBOARDING_PRODUCT_SETUP_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
         displayDynamicOnboardingRequest({
          query: { userId: getUserId() },
          loadingKey: "isOnboardingProductSetupListLoading",
          dataKey: "onboardingProductSetupListData",
          apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
        })
        successNotify(successMsg);
        onClose();
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DELETE_ONBOARDING_PRODUCT_SETUP_ERROR,
        payload: { ...state, errorMsg },
      });
      errorNotify(errorMsg);
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  }


  const deleteOnboardingLaraMessageSetup = async(body, onClose)=>{
         dispatch({
      type: DELETE_ONBOARDING_PRODUCT_SETUP_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(
        onboardingLaraMessageSetupAPI?.deleteOnboardingProductSetupAPI(body?.id),
        { params: body }
      );
      const data = response.data;
      const successMsg = "Product Setup Deleted Successfully"
      if (response.status === 200) {
        dispatch({
          type: DELETE_ONBOARDING_PRODUCT_SETUP_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
          displayDynamicOnboardingRequest({
        query: { userId: getUserId() },
        loadingKey: "isOnboardingLaraMessageSetupListLoading",
        dataKey: "onboardingLaraMessageSetupListData",
        apiFn: onboardingLaraMessageSetupAPI.getOnboardingLaraMessageSetupsDetailsAPI,
        })
        successNotify(successMsg);
        onClose();
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DELETE_ONBOARDING_PRODUCT_SETUP_ERROR,
        payload: { ...state, errorMsg },
      });
      errorNotify(errorMsg);
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  }

  const updateNewOnboardingRequest = async(id,data)=>{
    try {
      dispatch({
        type: UPDATE_ONBOARDING_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.patch(
        onboardingApi.updateNewOnboardingAPI(id),
        data
      );
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_ONBOARDING_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });

      }
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_ONBOARDING_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(()=>{
        handleShowAlert();
      },100)
    }
    }
  }

  const onboardingProductsUATComplete = async(body,index,env)=>{
    try {
        dispatch({ 
          type: PRODUCTS_UAT_COMPLETE_BEGIN,
          payload:{uatRowId: index} 
        });
        const response = await axiosInstance.post(
          onboardingApi.onboardProductsUATSetup(),body
        );
        const data = response.data;
        dispatch({
          type: PRODUCTS_UAT_COMPLETE_SUCCESS,
          payload: {
            data,
            // parsedDate: parseMessageSetupDate(data?.updatedAt),
            env: env,
            uatRowId: index
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 10);
    }catch(error){
      const errorMessage = error.response?.data
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
        dispatch({
          type: PRODUCTS_UAT_COMPLETE_ERROR,
          payload: {
            ...state,
            errorMessage,
            uatRowId: index
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 10);
        }
    }
  }
   const getOnboardingInformationById = async (id) => {
    try {
      dispatch({ type: GET_ONBOARDING_ID_DATA_BEGIN });
      const response = await axiosInstance.get(
        onboardingApi.viewOnboardingAPI(id)
      );
      const data = response.data;
      dispatch({
        type: GET_ONBOARDING_ID_DATA_SUCCESS,
        payload: {
          data,
        },
      });
      if(response?.status === 200 && data?.requestInformation?.acknowledged === "N"){
          getAcknowledgementTemplate({requestId:id,userId:getUserId(),onClose:()=>{}});
      }
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        dispatch({ type: GET_ONBOARDING_ID_DATA_ERROR });
      }
    }
  };

  const getAPCodeDetails = async (id,env)=>{
    if(env === "PRD"){
      try {
        dispatch({ type: GET_APCODE_PRD_DATA_BEGIN });
        const response = await axiosInstance.get(
          onboardingApi.getAPCodeAPI(id,env)
        );
        const data = response.data;
        dispatch({
          type: GET_APCODE_PRD_DATA_SUCCESS,
          payload: {
            data,
          },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        dispatch({ type: GET_APCODE_PRD_DATA_ERROR });
      }
    }
  }else{
    try {
      dispatch({ type: GET_APCODE_UAT_DATA_BEGIN });
      const response = await axiosInstance.get(
        onboardingApi.getAPCodeAPI(id,env)
      );
      const data = response.data;
      dispatch({
        type: GET_APCODE_UAT_DATA_SUCCESS,
        payload: {
          data,
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        dispatch({ type: GET_APCODE_UAT_DATA_ERROR });
      }
    }
  }
  }

  const getProductsScope = async (body,index) => {
    dispatch({ 
      type: GET_REFRESH_PRODUCTS_SCOPE_BEGIN, 
      payload: { ...state,scopeRowId: index }
    });
    try {
      const groupOption = await axiosInstance.post(
        onboardingApi.getProductsScopeAPI(),body
        // { params: body, crossdomain: true,headers:{'Content-Type':'application/json'}}
      ); 
      const productScope = groupOption.data;
      const formattedDate = new Date().toLocaleDateString('en-GB').replaceAll('/', ' ');

    const scopeCompletedAtKey = body.environment === "PRD" ? 'prdscopeCompletedAt' : 'uatscopeCompletedAt';

    const updatedProductsList = state.onboardingProductsList.map((product) => {
      if (product.productId === body.productId) {
        return {
          ...product,
          [scopeCompletedAtKey]: productScope?.scopecompleted ?formattedDate: ""
        };
      }
      return product;
    });

      dispatch({
        type: GET_REFRESH_PRODUCTS_SCOPE_SUCCESS,
        payload: { 
          ...state, 
          // productScope,
          // productId: body.productId,
          scopeCompleted: productScope?.scopecompleted,
          updatedProductsList: updatedProductsList,
          scopeRowId: index
        },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_REFRESH_PRODUCTS_SCOPE_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const notifySkipOnboardProducts = async (body,onClose) => {
    try {
      dispatch({
        type: SKIP_NOTIFY_ONBOARD_PRODUCTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        onboardingApi.notifySkipOnboardProductsAPI(),
        body
      );
      const notifySuccedAtKey = body.environment === "PRD" ? 'prdNotificationSkippedAt' : 'uatNotificationSkippedAt';
      const formattedDate = new Date().toLocaleDateString('en-GB').replaceAll('/', ' ');
      const updatedProductsList = state.onboardingProductsList.map((product) => {
      if (product.productId === body.productId) {
        return {
          ...product,
          // [scopeCompletedAtKey]: productScope?.scopecompleted ?formattedDate: ""
          [notifySuccedAtKey]: formattedDate
        };
      }
      return product;
    });
      const responseData = response.data;
        dispatch({
          type: SKIP_NOTIFY_ONBOARD_PRODUCTS_SUCCESS,
          payload: {
            ...state,
            data: responseData,
            updatedProductsList: updatedProductsList?.map(product =>
              product.productId === body?.productId ? {...product,status:"Go Live",statusId:65}: product
            )
          },
        });
      if(response?.status === 200){
        successNotify("Onboard Product Notification Skipped Successfully");
        onClose();
      }
      setTimeout(() => {
        getOnboardingInformationById(body?.requestId);
        getOnboardingRequestProductId(body?.requestId,body?.environment);
        handleShowAlert();
      }, 100);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: SKIP_NOTIFY_ONBOARD_PRODUCTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      if(error.response.status > 300){
        errorNotify(errorMsg[0]);
      }
      setTimeout(()=>{
        handleShowAlert();
      },100)
    }
    }
  };



  const getNotificationTemplate = async ({productId,requestId,userId,onClose}) => {
    try {
      dispatch({ type: GET_ONBOARD_NOTIFICATION_TEMPLATE_BEGIN,payload: {...state,}});

      const response = await axiosInstance.get(
        onboardingApi.getOnboardingNotifyTemplateAPI(productId,requestId,userId),
        { crossdomain: true }
      );

      let data = response.data;

      dispatch({
        type: GET_ONBOARD_NOTIFICATION_TEMPLATE_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });

     
    } catch (error) {
   if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      const errorMsg = error.response.data;

      dispatch({
        type: GET_ONBOARD_NOTIFICATION_TEMPLATE_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      if(error.response.status === 400){
        errorNotify(errorMsg[0]);
        if(typeof onClose === "function"){
          onClose()
        }
      }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const getNotificationTemplateProducts = async ({requestId,userId},onClose) => {
    try {
      dispatch({ type: GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_BEGIN,payload: {...state,}});

      const response = await axiosInstance.get(
        onboardingApi.getOnboardingNotifyTemplateProductsAPI(requestId,userId),
        { crossdomain: true }
      );
      let data = response.data;
      const productsIds = data?.map((id)=>id.id).join()

      dispatch({
        type: GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });

       setTimeout(() => {
        getNotificationTemplate({productId: productsIds,requestId,userId: userId})
      }, 1000);
    } catch (error) {
   if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{

      const errorMsg = error.response.data;

      dispatch({
        type: GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });

      setTimeout(() => {
        errorNotify(errorMsg[0])
      }, 500);
      setTimeout(() => {
        handleShowAlert();
        onClose()
      }, 500);

    }
  }
  };


  const getCockpitClientDetails = async (id,env)=>{
    if(env === "PRD"){
      try {
        dispatch({ type: GET_COCKPITCLIENT_PRD_DATA_BEGIN });
        const response = await axiosInstance.get(
          onboardingApi.getCockpitClientAPI(id,env)
        );
        const data = response.data;
        dispatch({
          type: GET_COCKPITCLIENT_PRD_DATA_SUCCESS,
          payload: {
            data,
          },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        const errorMsg = error.response.data
        dispatch({ type: GET_COCKPITCLIENT_PRD_DATA_ERROR,
          payload:{
            ...state,
            errorMsg
          }});
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
      }
    }finally{
       setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }else{
    try {
      dispatch({ type: GET_COCKPITCLIENT_UAT_DATA_BEGIN });
      const response = await axiosInstance.get(
        onboardingApi.getCockpitClientAPI(id,env)
      );
      const data = response.data;
      dispatch({
        type: GET_COCKPITCLIENT_UAT_DATA_SUCCESS,
        payload: {
          data,
        },
      });
    } catch (error) {
       const errorMsg = error.response.data;
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        dispatch({ type: GET_COCKPITCLIENT_UAT_DATA_ERROR,payload:{...state,errorMsg} });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
      }
    } finally{
       setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  }

    const createNewAPCode = async (data) => {
    try {
      dispatch({
        type: CREATE_APCODE_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.post(
        onboardingApi.createNewAPCodeAPI(),
        data
      );
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: CREATE_APCODE_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          // displayEnrichmentComments(state.getEnrichmentIdData.id)
        }, 1000);
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_APCODE_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  const createExistingAPCode = async (data) => {
    try {
      dispatch({
        type: CREATE_EXISTING_APCODE_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.post(
        onboardingApi.createAPCodeWithExistingAPI(),
        data
      );
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: CREATE_EXISTING_APCODE_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          // displayEnrichmentComments(state.getEnrichmentIdData.id)
        }, 1000);
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_EXISTING_APCODE_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  const createNewCockpitClient = async (data) => {
    try {
      dispatch({
        type: CREATE_COCKPIT_CLIENT_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.post(
        onboardingApi.createCockpitClientAPI(),
        data
      );
      const successMsg = "Cockpit client created successfully";
        dispatch({
          type: CREATE_COCKPIT_CLIENT_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          // displayEnrichmentComments(state.getEnrichmentIdData.id)
        }, 1000);
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_COCKPIT_CLIENT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };


  const createExistingCockpitClient = async (data) => {
    try {
      dispatch({
        type: CREATE_EXISTING_COCKPIT_CLIENT_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.post(
        onboardingApi.createCockpitClientWithExistingAPI(),
        data
      );
      const successMsg = "Cockpit client created successfully";
        dispatch({
          type: CREATE_EXISTING_COCKPIT_CLIENT_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          // displayEnrichmentComments(state.getEnrichmentIdData.id)
        }, 1000);
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_EXISTING_COCKPIT_CLIENT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  const updateCockpitClientRequest = async(id,data,onClose)=>{
    try {
      dispatch({
        type: UPDATE_COCKPIT_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.patch(
        onboardingApi.updateCockpitClientAPI(id),
        data
      );
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_COCKPIT_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });
        successNotify("Cockpit details updated");
        getCockpitClientDetails(id,data?.environment)
        onClose();
      }
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_COCKPIT_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      errorNotify(errorMsg[0])
      setTimeout(()=>{
        handleShowAlert();
      },1000)
    }
    }
  }

  // const getOnboardingRequestProductId = async (id,env)=>{
  //     try {
  //       dispatch({ type: GET_REQUESTED_PRODUCTS_DATA_BEGIN });
  //       const response = await axiosInstance.get(
  //         onboardingApi.getRequestedProductsIdAPI(id,env)
  //       );
  //       const data = response.data;
  //       dispatch({
  //         type: GET_REQUESTED_PRODUCTS_DATA_SUCCESS,
  //         payload: {
  //           ...state,
  //           data,
  //         },
  //     });
  //   } catch (error) {
  //     if(!error.response){
  //       dispatch({type: ERR_NETWORK_SHOW})
  //     }else{
  //       const errorMsg = error.response.data
  //       dispatch({ type: GET_REQUESTED_PRODUCTS_DATA_ERROR,
  //         payload:{
  //           ...state,
  //           errorMsg
  //         }});
  //     setTimeout(() => {
  //       handleShowAlert();
  //     }, 1000);
  //     }
  //   }
  // }
  let onboardingRequestController = null; // Define this in a wider scope if needed

const getOnboardingRequestProductId = async (id, env) => {
  // Abort any previous request
  if (onboardingRequestController) {
    onboardingRequestController.abort();
  }

  onboardingRequestController = new AbortController();
  const { signal } = onboardingRequestController;

  try {
    dispatch({ type: GET_REQUESTED_PRODUCTS_DATA_BEGIN });

    const response = await axiosInstance.get(
      onboardingApi.getRequestedProductsIdAPI(id, env),
      { signal } // pass abort signal here
    );

    const data = response.data;
    dispatch({
      type: GET_REQUESTED_PRODUCTS_DATA_SUCCESS,
      payload: {
        ...state,
        data,
        id,
      },
    });
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log("Request cancelled:", error.message);
      // Optional: dispatch a cancel-specific action if needed
      return;
    }

    if (!error.response) {
      dispatch({ type: ERR_NETWORK_SHOW });
    } else {
      const errorMsg = error.response.data;
      dispatch({
        type: GET_REQUESTED_PRODUCTS_DATA_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
};

  const handleOnboardingMessageSetup = async(body,index,env)=>{
    try {
        dispatch({ type: GET_ONBOARD_MESSAGESETUP_BEGIN,payload:{messageRowId: index} });
        const response = await axiosInstance.post(
          onboardingApi.productsMessageSetupAPI(),body
        );
        const data = response.data;
        dispatch({
          type: GET_ONBOARD_MESSAGESETUP_SUCCESS,
          payload: {
            data,
            messageRowId: index,
            parsedDate: parseMessageSetupDate(data?.updatedAt),
            env: env
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }catch(error){
      const errorMessage = error.response.data
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
        dispatch({
          type: GET_ONBOARD_MESSAGESETUP_ERROR,
          payload: {
            ...state,
            errorMessage,
            messageRowId: index
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
        }
    }
    // finally{
    //     dispatch({
    //       type: GET_ONBOARD_MESSAGESETUP_FINAL,
    //       payload: {
    //         messageRowId: index
    //       }})
    // }
  }

  //post request 
  const onboardingPartnerGrouping = async(body,index,onClose=()=>{})=>{
    try {
        dispatch({ type: CREATE_ONBOARD_PARTNER_GROUPING_BEGIN,payload:{groupRowId: index} });
        const response = await axiosInstance.post(
          onboardingApi.createPartnersGroupingAPI(),body
        );
        const data = response.data;
        const successMsg = "Grouping Completed successfully"
        dispatch({
          type: CREATE_ONBOARD_PARTNER_GROUPING_SUCCESS,
          payload: {
            ...state,
            data,
            parsedDate: parseMessageSetupDate(data?.updatedAt),
            successMsg,
            env: body?.environment,
            groupRowId: index,
            setColor: "green",
            productId:body?.productId
          }})
        if(response.status === 200){
          successNotify(successMsg);
           getOnboardExistingPartnersList(
        {
          // should be ap code
          partnerCode: body?.environment === "PRD" ? state?.applicativeCodeDetailsPRD?.apCode : state?.applicativeCodeDetailsUAT?.apCode,
          productId: body?.productId,
          requestId: body?.requestId,
          environment: body?.environment,
          AffiliateNameContains: "",
        },"0-7"
      );
          onClose()
        }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }catch(error){
      const errorMessage = error.response.data
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
        dispatch({
          type: CREATE_ONBOARD_PARTNER_GROUPING_ERROR,
          payload: {
            ...state,
            errorMessage,
            groupRowId:index
          }})
        if(error.response.status === 400){
          errorNotify(`${errorMessage[0]}`)
        }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
        }
  }finally{
        dispatch({
          type: CREATE_ONBOARD_PARTNER_GROUPING_FINAL,
          payload: {
            loader: false
          }})
    }
  }

  const onboardingPartnerScope = async(body,index,env)=>{
    try {
        dispatch({ 
          type: ONBOARD_PARTNER_SCOPE_BEGIN,
          payload:{scopeRowId: index} 
        });
        const response = await axiosInstance.post(
          onboardingApi.productsScopeAPI(),body
        );
        const data = response.data;
//         const data = {
//     "updatedAt": "2025-02-20T11:04:18.6124486+00:00",
//     "message": "Scope Requested successfully"
// };
         const formattedDate = new Date(data.updatedAt).toLocaleDateString('en-GB').replaceAll('/', ' ');

    const scopeRequestedAtKey = env === "PRD" ? 'prdscopeRequestAt' : 'uatscopeRequestAt';

    const updatedProductsList = state.onboardingProductsList.map((product) => {
      if (product.productId === body.req.productId) {
        return {
          ...product,
          [scopeRequestedAtKey]: formattedDate
        };
      }
      return product;
    });

        dispatch({
          type: ONBOARD_PARTNER_SCOPE_SUCCESS,
          payload: {
            data,
            parsedDate: formattedDate,
            body:body.req,
            env: env,
            scopeRowId: index,
            updatedProductsList:updatedProductsList
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }catch(error){
      const errorMessage = error.response?.data
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
        dispatch({
          type: ONBOARD_PARTNER_SCOPE_ERROR,
          payload: {
            ...state,
            errorMessage,
            scopeRowId: index
          }})
      setTimeout(() => {
        handleShowAlert();
      }, 100);
        }
    }
    // finally{
    //     dispatch({
    //       type: GET_ONBOARD_MESSAGESETUP_FINAL,
    //       payload: {
    //         messageRowId: index
    //       }})
    // }
  }



  const addOnboardComments = async (data) => {
    try {
      dispatch({
        type: ADD_ONBOARDING_COMMENTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        onboardingApi.createOnboardingCommentsAPI(),
        data
      );
      const responseData = response.data;
      //    dispatch
      if (response.status === 201 || response.status === 200) {
        dispatch({
          type: ADD_ONBOARDING_COMMENTS_SUCCESS,
          payload: {
            ...state,
            // requestId: responseData,
          },
        });
        displayOnboardComments(data?.onboardingRequestId)
        setTimeout(() => {
          // dispatch({
          //   type: ADD_ENRICHMENT_COMMENTS_ERROR,
          //   payload: {
          //     ...state,
          //   },
          // });
          handleShowAlert();
        }, 2000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: ADD_ONBOARDING_COMMENTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      handleShowAlert();
    }
  }
  };

    const displayOnboardComments = async (id) => {
    dispatch({ type: GET_ONBOARDING_COMMENTS_BEGIN, payload: { ...state } });
    try {
      const commentList = await axiosInstance.get(
        onboardingApi.getOnboardingCommentsAPI(id)
      );
      const comments = commentList.data;
      dispatch({
        type: GET_ONBOARDING_COMMENTS_SUCCESS,
        payload: { ...state, comments },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARDING_COMMENTS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const editOnboardComments = async(body)=>{
    try {
      dispatch({
        type: EDIT_ONBOARDING_COMMENTS_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.patch(
        onboardingApi?.updateOnboardingCommentsAPI(body.commentId),
        body
      );
      const data = response.data;
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: EDIT_ONBOARDING_COMMENTS_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error;
      dispatch({
        type: EDIT_ONBOARDING_COMMENTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };


  const getOnboardGroupingMessageCodeList = async (query, range) => {
    dispatch({
      type: GROUPING_MESSAGE_CODE_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // onboardingApi.getGroupingMessageCodeList(),
        { params: query, crossdomain: true, headers: { range: range || '0-7' } }
      );
      const data = response.data;
        dispatch({
          type: GROUPING_MESSAGE_CODE_LIST_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GROUPING_MESSAGE_CODE_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  // existing partner list by product size
  const getOnboardExistingPartnersList = async(query={},range)=>{
    dispatch({
      type: GROUPING_PRODUCTS_EXISTING_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        onboardingApi.getExistingGroupingPartnerCodeList(),
        { params: query, crossdomain: true, headers: { range: range || '0-7' } }
      );
      const data = response.data;
        dispatch({
          type: GROUPING_PRODUCTS_EXISTING_LIST_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GROUPING_PRODUCTS_EXISTING_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  }

  const deleteOnboardExistingPartnersList = async(body,onClose)=>{
     dispatch({
      type: DELETE_EXISTING_GROUPED_PARTNERS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(
        onboardingApi.deleteExistingGroupedPartnerCodeList(),
        { params: body }
      );
      const data = response.data;
      const successMsg = "Partner Deleted Successfully"
      if (response.status === 200) {
        dispatch({
          type: DELETE_EXISTING_GROUPED_PARTNERS_SUCCESS,
          payload: {
            ...state,
            data,
            successMsg
          },
        });
        onClose();
        setTimeout(() => {
          handleShowAlert();
          getOnboardExistingPartnersList(
            {
              requestId: body.requestId,
              productId: body.productId,
              partnerCode: body.partnerCode,
              environment:body.environment
            }
          )
        }, 1000);
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DELETE_EXISTING_GROUPED_PARTNERS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  }

  const skipOnboardingExistingPartnersList = async(body)=>{
      try {
      dispatch({ type: SKIP_GROUPING_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.skipGroupingWithExistingPartnerCode(),
        body
      );
      const data = response.data;
      const successMsg = "Grouping skipped successfully";
      if (response.status === 200) {
        dispatch({
          type: SKIP_GROUPING_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: SKIP_GROUPING_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

  // lara partnerDetails
const getSearchPartnerDetails = async (query,range)=>{ 
      dispatch({ type: GET_EXISTING_PARTNER_SEARCH_BEGIN, payload: { ...state } });
    try {
      const filterResponse = await axiosInstance.get(
        onboardingApi.getLaraPartnerDetailsAPI(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      const platformFilter = filterResponse.data;
      dispatch({
        type: GET_EXISTING_PARTNER_SEARCH_SUCCESS,
        payload: { ...state, platformFilter },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_EXISTING_PARTNER_SEARCH_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

const retreiveFromProductGroupOption = async (query, type) => {
    dispatch({ type: GET_PRODUCT_GROUP_OPTION_BEGIN, payload: { ...state } });
    try {
      const groupOption = await axiosInstance.get(
        onboardingApi.optionProductGroupFilterAPI(),
        { params: query, crossdomain: true, }
      );
      const productGroupOption = groupOption.data;
      dispatch({
        type: GET_PRODUCT_GROUP_OPTION_SUCCESS,
        payload: { ...state, productGroupOption },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PRODUCT_GROUP_OPTION_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  // used in projects module too

const getAllRequestsReasonType = async(query)=>{
  dispatch({type: GET_REQUEST_REASON_OPTIONS_BEGIN})
  try {
      const filterResponse = await axiosInstance.get(
        onboardingApi.getRequestsReasonTypeOptionAPI(),
        { params: query || {}, crossdomain: true }
      );
      const optionListData = filterResponse?.data
    dispatch({type: GET_REQUEST_REASON_OPTIONS_SUCCESS,payload:{...state,optionListData}})
  } catch (error) {
      const errorMsg = error.response.data;
      dispatch({
        type: GET_REQUEST_REASON_OPTIONS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
}

const getOnboardingAuditLogs = async (query,range="0-11")=>{ 
      dispatch({ type: GET_ONBOARD_AUDIT_LOGS_BEGIN, payload: { ...state } });
    try {
      const filterResponse = await axiosInstance.get(
        onboardingApi.getOnboardingAuditLogsAPI(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      const auditData = filterResponse.data;
      
      dispatch({
        type: GET_ONBOARD_AUDIT_LOGS_SUCCESS,
        payload: {...state, auditData },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARD_AUDIT_LOGS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

const getOnboardingEmailLogs = async (query,range="0-11")=>{ 
      dispatch({ type: GET_ONBOARD_EMAIL_LOGS_BEGIN, payload: { ...state } });
    try {
      const filterResponse = await axiosInstance.get(
        onboardingApi.getOnboardingEmailLogsAPI(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      const emailData = filterResponse.data;
      dispatch({
        type: GET_ONBOARD_EMAIL_LOGS_SUCCESS,
        payload: { ...state, emailData},
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARD_EMAIL_LOGS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

const getOnboardingReports = async(query,range)=>{
    dispatch({ type: GET_ONBOARD_REPORTS_BEGIN, payload: { ...state } });
    try {
      const response = await axiosInstance.get(
        onboardingApi.getOnboardingReportsAPI(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      const reportData = response.data;
      dispatch({
        type: GET_ONBOARD_REPORTS_SUCCESS,
        payload: { ...state, reportData},
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ONBOARD_REPORTS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

const onboardingProductBlock = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_BLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardProductsBlock(),
        body
      );
      const data = response.data;
      const successMsg = "PRODUCT BLOCKED SUCCESSFULLY";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_BLOCK_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        successNotify(successMsg)
        onClose();
        setTimeout(() => {
          handleShowAlert();
          // getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
        }, 100);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_BLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    }
  } 
}

const onboardingProductUnBlock = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_UNBLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardProductsUnBlock(),
        body
      );
      const data = response.data;
      const successMsg = "PRODUCT UNBLOCKED SUCCESSFULLY";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_UNBLOCK_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        successNotify(successMsg);
        if (typeof onClose === "function") {
          onClose();
        }
        setTimeout(() => {
          handleShowAlert();
          // getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
        }, 100);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_UNBLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    }
  } 
}

const onboardingProductCancel = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_CANCEL_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardProductsCancel(),
        body
      );
      const data = response.data;
      const successMsg = "Product Cancel Successfully";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_CANCEL_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        successNotify(successMsg);
        onClose();
        setTimeout(() => {
          handleShowAlert();
          getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_CANCEL_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    }
  } 
}

const onboardingRequestBlock = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_BLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardRequestsBlock(),
        body
      );
      const data = response.data;
      const successMsg = "Request Blocked Successfully";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_BLOCK_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        successNotify(successMsg);
        setTimeout(() => {
          // handleShowAlert();
          getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
          onClose();
        }, 10);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_BLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  } 
}

const onboardingRequestUnBlock = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_UNBLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardRequestsUnBlock(),
        body
      );
      const data = response.data;
      const successMsg = "Request Unblocked Successfully";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_UNBLOCK_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        onClose();
        successNotify(successMsg);
        setTimeout(() => {
          handleShowAlert();
          getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body?.requestId, body?.environment || "PRD");
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_UNBLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  } 
}

const onboardingRequestCancel = async (body,onClose)=>{
 try {
      dispatch({ type: ONBOARD_PRODUCTS_CANCEL_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        onboardingApi.onboardRequestsCancel(),
        body
      );
      const data = response.data;
      const successMsg = "Product Cancel Successfully";
      if (response.status === 200) {
        dispatch({
          type: ONBOARD_PRODUCTS_CANCEL_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        successNotify(successMsg);
        setTimeout(() => {
          handleShowAlert();
          getOnboardingInformationById(body.requestId);
          getOnboardingRequestProductId(body.requestId, body.environment);
          onClose();
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: ONBOARD_PRODUCTS_CANCEL_ERROR,
        payload: { ...state, errorMsg },
      });
      errorNotify(errorMsg[0] || "Something went wrong, please try again");
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  } 
}

  const uploadOnboardNotifyAttachment = async (formData)=>{
    try {
      dispatch({ type: UPLOAD_ATTACHMENT_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
      onboardingApi.uploadOnboardingNotifyAttachmentAPI(),
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) =>
          dispatch({
            type: UPLOAD_ATTACHMENT_PROGRESS,
            payload: { pc: (progressEvent.loaded / progressEvent.total) * 100 },
          }),
        crossdomain: true,
      }
    );

      let data = response.data;

      dispatch({
        type: UPLOAD_ATTACHMENT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });

      // setTimeout(() => {
      //   handleShowAlert();
      // }, 1000);
    } catch (error) {
   if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      const errorMsg = error.response.data;

      dispatch({
        type: UPLOAD_ATTACHMENT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  }

const sendNotifyEmailDraft = async (query,meta,onClose)=>{
    try {
      dispatch({ type: SEND_NOTIFY_DRAFT_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
        onboardingApi.sendNotifyDraftAPI(),query,
      );
      let data = response.data;
      let message;
      if(response.status === 200){
        message = "Email sent successfully"
        successNotify("Email sent successfully");
        handleReduceElement("loadEmailTemplate","")
        getOnboardingRequestProductId(meta?.requestId,meta?.env)
        onClose();
      }
      if(response.status === 201){
        successNotify("Notification sent successfully");
        handleReduceElement("loadEmailTemplate","")
        getOnboardingRequestProductId(meta?.requestId,meta?.env)
        onClose();
      }
        dispatch({
          type: SEND_NOTIFY_DRAFT,
          payload: {
            ...state,
            data,
          },
        });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      

      const errorMsg = error.response.data;
      if(error.response.status === 400){
        errorNotify(errorMsg[0])
      }

      dispatch({
        type: SEND_NOTIFY_DRAFT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

  const getAcknowledgementTemplate = async ({requestId,userId,onClose}) => {
    try {
      dispatch({ type: GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_BEGIN,payload: {...state,}});

      const response = await axiosInstance.get(
        onboardingApi.getOnboardingAcknowledgementTemplateAPI(requestId,userId),
        { crossdomain: true }
      );

      let data = response.data;

      dispatch({
        type: GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });

     
    } catch (error) {
   if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      const errorMsg = error.response.data;

      dispatch({
        type: GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      if(error.response.status === 400){
        errorNotify(errorMsg[0]);
        if(typeof onClose === "function"){
          onClose()
        }
      }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

const notifyAcknowledgeSkipOnboard = async (body,onClose) => {
    try {
      dispatch({
        type: SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        onboardingApi.notifySkipAcknoweldgementAPI(),
        body
      );
      const responseData = response.data;
        dispatch({
          type: SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });
      if(response?.status === 200){
        successNotify("Onboard Acknowledgement Skip Successfully");
        onClose();
      }
      setTimeout(() => {
        getOnboardingInformationById(body?.requestId);
        getOnboardingRequestProductId(body?.requestId,body?.environment);
        handleShowAlert();
      }, 100);
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      if(error.response.status > 300){
        errorNotify(errorMsg[0]);
      }
      setTimeout(()=>{
        handleShowAlert();
      },100)
    }
    }
  };

    const handleReduceElement = (array,value) => {
    if(typeof value === Number){
      dispatch({ type: REDUCE_ELEMENT,payload: {...state,arrayData:value,target:array}});
    }else{
      dispatch({ type: CLEAR_VALUES,payload: {...state,arrayData:value,target:array}});
    }
  }

const sendAcknowledgeNotifyEmailDraft = async (query,meta,onClose)=>{
    try {
      dispatch({ type: SEND_ACKNOWLEDGE_NOTIFY_DRAFT_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
        onboardingApi.sendAcknowledgeNotifyDraftAPI(),query,
      );
      let data = response.data;
      if(response.status === 200){
        successNotify("Acknowledge Email sent successfully");
        handleReduceElement("loadEmailTemplate","")
        getOnboardingInformationById(meta?.requestId);
        onClose();
      }
      // if(response.status === 201){
      //   successNotify("Acknowledge Email sent successfully");
      //   handleReduceElement("loadEmailTemplate","")
      //   getOnboardingRequestProductId(meta?.requestId,meta?.env)
      //   onClose();
      // }
        dispatch({
          type: SEND_ACKNOWLEDGE_NOTIFY_DRAFT_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      

      const errorMsg = error.response.data;
      if(error.response.status === 400){
        errorNotify(errorMsg[0])
      }

      dispatch({
        type: SEND_ACKNOWLEDGE_NOTIFY_DRAFT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
}

const contextValue = useMemo(()=>({
        ...state,
        handleOnboardingQueryChange,
        displayAllOnboardingRequest,
        displayDynamicOnboardingRequest,
        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        getPartnerDetailsFromCockpit,
        getOnboardingProducts,
        getOnboardingPackageList,
        
        createNewOnboardingRequest,
        getOnboardingInformationById,
        getAPCodeDetails,

        createNewAPCode,
        createExistingAPCode,
        createNewCockpitClient,
        createExistingCockpitClient,
        updateCockpitClientRequest,
        getCockpitClientDetails,

        getOnboardingRequestProductId,
        handleOnboardingMessageSetup,
        onboardingPartnerGrouping,
        getOnboardGroupingMessageCodeList,

        getOnboardExistingPartnersList,
        deleteOnboardExistingPartnersList,
        skipOnboardingExistingPartnersList,

        onboardingPartnerScope,
        getProductsScope,

        addOnboardComments,
        displayOnboardComments,
        editOnboardComments,
        getSearchPartnerDetails,
        retreiveFromProductGroupOption,

        getAllRequestsReasonType,

        getOnboardingAuditLogs,
        getOnboardingEmailLogs,

        onboardingProductBlock,
        onboardingProductUnBlock,
        onboardingProductCancel,

        onboardingRequestBlock,
        onboardingRequestUnBlock,
        onboardingRequestCancel,

        onboardingProductsUATComplete,

        getOnboardingReports,
        updateNewOnboardingRequest,
        notifySkipOnboardProducts,
        getOnboardingPartnersFormFilterList,

        getNotificationTemplate,
        getNotificationTemplateProducts,
        uploadOnboardNotifyAttachment,
        handleReduceElement,

        sendNotifyEmailDraft,
        handleValueChange,

        getAcknowledgementTemplate,
        notifyAcknowledgeSkipOnboard,
        sendAcknowledgeNotifyEmailDraft,

        displayOnboardingListSearchFilterOption,
        handleDynamicOnboardingListQueryChange,
        createOnboardingProductsSetupAndMessageSetupRequest,
        deleteOnboardingProductsSetup,
        deleteOnboardingLaraMessageSetup,
        updateOnboardingProductsSetupAndMessageSetupRequest,
    }),[
        state,
        handleOnboardingQueryChange,
        displayAllOnboardingRequest,
        displayDynamicOnboardingRequest,
        displayOnboardingListSearchFilterOption,
        handleDynamicOnboardingListQueryChange,


        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        getPartnerDetailsFromCockpit,
        getOnboardingProducts,
        getOnboardingPackageList,

        createNewOnboardingRequest,
        getOnboardingInformationById,
        getAPCodeDetails,

        createNewAPCode,
        createExistingAPCode,
        createNewCockpitClient,
        createExistingCockpitClient,
        updateCockpitClientRequest,
        getCockpitClientDetails,
        getOnboardGroupingMessageCodeList,

        getOnboardExistingPartnersList,
        deleteOnboardExistingPartnersList,
        skipOnboardingExistingPartnersList,

        getOnboardingRequestProductId,
        handleOnboardingMessageSetup,
        onboardingPartnerGrouping,

        onboardingPartnerScope,
        getProductsScope,
        getSearchPartnerDetails,
        retreiveFromProductGroupOption,

        addOnboardComments,
        displayOnboardComments,
        editOnboardComments,

        getAllRequestsReasonType,

        getOnboardingAuditLogs,
        getOnboardingEmailLogs,

        onboardingProductBlock,
        onboardingProductUnBlock,
        onboardingProductCancel,

        onboardingRequestBlock,
        onboardingRequestUnBlock,
        onboardingRequestCancel,

        onboardingProductsUATComplete,

        getOnboardingReports,
        updateNewOnboardingRequest,
        notifySkipOnboardProducts,
        getOnboardingPartnersFormFilterList,

        getNotificationTemplate,
        getNotificationTemplateProducts,
        uploadOnboardNotifyAttachment,
        handleReduceElement,

        sendNotifyEmailDraft,
        handleValueChange,

        getAcknowledgementTemplate,
        notifyAcknowledgeSkipOnboard,
        sendAcknowledgeNotifyEmailDraft,

        createOnboardingProductsSetupAndMessageSetupRequest,
        updateOnboardingProductsSetupAndMessageSetupRequest,
        deleteOnboardingProductsSetup,

        deleteOnboardingLaraMessageSetup,
    ]);

    
    return(
        <OnBoardingContext.Provider value={contextValue}>
            {children}
        </OnBoardingContext.Provider>
    )
}

export const useBoardingContext = () => {
    return useContext(OnBoardingContext);
}

export { OnBoardingProvider };