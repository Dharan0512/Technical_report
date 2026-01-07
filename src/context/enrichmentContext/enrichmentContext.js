import React, { useContext, useReducer, useMemo } from "react";

import {
  HANDLE_COLUMN_CHANGE,
  HANDLE_COLUMN_CHANGE_DEFAULT,
  HANDLE_COLUMN_DRAG_CHANGE,
  DISPLAY_ALL_ENRICHMENT_REQUEST_BEGIN,
  DISPLAY_ALL_ENRICHMENT_REQUEST,
  DISPLAY_ALL_ENRICHMENT_REQUEST_ERROR,
  DISPLAY_ALL_ENRICHMENT_REQUEST_CLEAR,
  HANDLE_LOADER,
  HANDLE_ENRICHMENT_FILTER,
  HANDLE_ENRICHMENT_FILTER_CLEAR,
  GET_PROJECTLIST_FILTEROPTION_BEGIN,
  GET_PROJECTLIST_FILTEROPTION,
  GET_PROJECTLIST_FILTEROPTION_ERROR,
  GET_PROJECTLIST_BPCODE_FILTEROPTION,
  GET_ENRICHMENT_FILTER_OPTION_BEGIN,
  GET_ENRICHMENT_FILTER_OPTION,
  GET_ENRICHMENT_FILTER_OPTION_ERROR,
  HANDLE_ENRICHMENT_FORM_CLEAR,
  HANDLE_ENRICHMENT_FORM,
  GET_PLATFORMLIST_DETAILS_FILL_BEGIN,
  GET_PLATFORMLIST_DETAILS_FILL,
  GET_PLATFORMLIST_DETAILS_FILL_CLEAR,
  GET_PLATFORMLIST_DETAILS_FILL_ERROR,
  GET_PLATFORM_DETAILS_USING_ID_BEGIN,
  GET_PLATFORM_DETAILS_USING_ID,
  GET_PLATFORM_DETAILS_USING_ID_DONE,
  GET_PLATFORM_DETAILS_USING_ID_CLEAR,
  GET_PLATFORM_DETAILS_USING_ID_ERROR,
  CREATE_NEW_ENRICHMENT_REQ_BEGIN,
  CREATE_NEW_ENRICHMENT_REQ,
  CREATE_NEW_ENRICHMENT_REQ_ERROR,
  HANDLE_ALERT,
  HANDLE_PAGE_LOAD,
  GET_ENRICHMENT_ID_DATA_BEGIN,
  GET_ENRICHMENT_ID_DATA,
  GET_ENRICHMENT_ID_DATA_ERROR,
  GET_ENRICHMENT_ID_DATA_CLEAR,
  CREATE_NEW_ENRICHMENT_REQ_DONE,
  EXISTING_AP_CODE_BEGIN,
  EXISTING_AP_CODE,
  EXISTING_AP_CODE_ERROR,
  DISPLAY_AP_CODE,
  DISPLAY_AP_CODE_ERROR,
  DISPLAY_AP_CODE_CLEAR,
  CREATE_NEW_AP_CODE_BEGIN,
  CREATE_NEW_AP_CODE,
  CREATE_NEW_AP_CODE_ERROR,
  CLEAR_ENRICHMENT_DATA,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_BEGIN,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_ERROR,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_CLEAR,
  ACTIVATE_MESSAGE_SETUP_BEGIN,
  ACTIVATE_MESSAGE_SETUP,
  ACTIVATE_MESSAGE_SETUP_SUCCESS,
  ACTIVATE_MESSAGE_SETUP_ERROR,
  DISPLAY_AP_CODE_BEGIN,
  GROUPL1_PRODUCTS_EXISTING_LIST_BEGIN,
  GROUPL1_PRODUCTS_EXISTING_LIST,
  GROUPL1_PRODUCTS_EXISTING_LIST_ERROR,
  DELETE_PRODUCTS_EXSITING_LIST_BEGIN,
  DELETE_PRODUCTS_EXSITING_LIST,
  DELETE_PRODUCTS_EXSITING_LIST_ERROR,
  ENRICHMENT_PRODUCTS_BLOCK_BEGIN,
  ENRICHMENT_PRODUCTS_BLOCK,
  ENRICHMENT_PRODUCTS_BLOCK_ERROR,
  ENRICHMENT_PRODUCTS_UNBLOCK_BEGIN,
  ENRICHMENT_PRODUCTS_UNBLOCK,
  ENRICHMENT_PRODUCTS_UNBLOCK_ERROR,
  ENRICHMENT_PRODUCTS_CANCEL_BEGIN,
  ENRICHMENT_PRODUCTS_CANCEL,
  ENRICHMENT_PRODUCTS_CANCEL_ERROR,
  CUSTOMER_GROUPING_BEGIN,
  CUSTOMER_GROUPING,
  CUSTOMER_GROUPING_ERROR,
  CUSTOMER_SKIP_GROUPING_BEGIN,
  CUSTOMER_SKIP_GROUPING,
  CUSTOMER_SKIP_GROUPING_ERROR,
  PLATFORM_GROUPING_BEGIN,
  PLATFORM_GROUPING,
  PLATFORM_GROUPING_ERROR,
  GET_LARA_PLATFORM_OPTION_BEGIN,
  GET_LARA_PLATFORM_OPTION,
  GET_LARA_PLATFORM_OPTION_ERROR,
  GET_LARA_PLATFORM_OPTION_CLEAR,
  HANDLE_PROGRESS,
  HANDLE_FALSE_PROGRESS,
  GET_PRODUCT_GROUP_OPTION_BEGIN,
  GET_PRODUCT_GROUP_OPTION,
  GET_PRODUCT_GROUP_OPTION_ERROR,
  GET_PRODUCT_GROUP_LIST_BEGIN,
  GET_PRODUCT_GROUP_LIST,
  GET_PRODUCT_GROUP_LIST_ERROR,
  GET_ENRICHMENT_COMMENTS_BEGIN,
  GET_ENRICHMENT_COMMENTS,
  GET_ENRICHMENT_COMMENTS_ERROR,
  ADD_ENRICHMENT_COMMENTS_BEGIN,
  ADD_ENRICHMENT_COMMENTS,
  ADD_ENRICHMENT_COMMENTS_ERROR,
  UPDATE_ENRICHMENT_COMMENTS_BEGIN,
  UPDATE_ENRICHMENT_COMMENTS,
  UPDATE_ENRICHMENT_COMMENTS_ERROR,
  EXTRACT_BP_CODES_BEGIN,
  EXTRACT_BP_CODES,
  EXTRACT_BP_CODES_ERROR,
  ONHOLD_ENRICHMENT_REQUEST_BEGIN,
  ONHOLD_ENRICHMENT_REQUEST,
  ONHOLD_ENRICHMENT_REQUEST_ERROR,
  GET_AUDIT_ENRICHMENT_REQUEST_BEGIN,
  GET_AUDIT_ENRICHMENT_REQUEST,
  GET_AUDIT_ENRICHMENT_REQUEST_ERROR,
  GET_EMAIL_LOG_ENRICHMENT_REQUEST_BEGIN,
  GET_EMAIL_LOG_ENRICHMENT_REQUEST,
  GET_EMAIL_LOG_ENRICHMENT_REQUEST_ERROR,
  UNBLOCK_ENRICHMENT_REQUEST_BEGIN,
  UNBLOCK_ENRICHMENT_REQUEST,
  UNBLOCK_ENRICHMENT_REQUEST_ERROR,
  ENRICHMENT_REQUEST_CANCEL_BEGIN,
  ENRICHMENT_REQUEST_CANCEL,
  ENRICHMENT_REQUEST_CANCEL_ERROR,
  UPDATE_ENRICHMENT_REQUEST_BEGIN,
  UPDATE_ENRICHMENT_REQUEST,
  UPDATE_ENRICHMENT_REQUEST_ERROR,
  GET_ENRICHMENT_REPORT_PRODUCT_BEGIN,
  GET_ENRICHMENT_REPORT_PRODUCT,
  GET_ENRICHMENT_REPORT_PRODUCT_ERROR,
  GET_ENRICHMENT_TEAMS_BEGIN,
  GET_ENRICHMENT_TEAMS,
  GET_ENRICHMENT_TEAMS_ERROR,
  GET_PROJECTLIST_FILTEROPTION_CLEAR,
  SEND_NOTIFICATION_BEGIN,
  SEND_NOTIFICATION_SUCCESS,
  SEND_NOTIFICATION_ERROR,
  HANDLE_VALUE_CHANGE,
  HANDLE_VALUE_CHANGE_CLEAR,
  HANDLE_VALUE_CHANGE_REMOVE,
  UPLOAD_ATTACHMENT_BEGIN,
  UPLOAD_ATTACHMENT_PROGRESS,
  UPLOAD_ATTACHMENT_SUCCESS,
  UPLOAD_ATTACHMENT_ERROR,
  GET_NOTIFY_ATTACHMENT_BEGIN,
  GET_NOTIFY_ATTACHMENT,
  GET_NOTIFY_ATTACHMENT_ERROR,
  REDUCE_ELEMENT,
  CLEAR_VALUES,
  GET_NOTIFY_ATTACHMENT_WITHOUTFMC_BEGIN,
  GET_NOTIFY_ATTACHMENT_WITHOUTFMC,
  GET_NOTIFY_ATTACHMENT_WITHOUTFMC_ERROR,
  SEND_NOTIFY_DRAFT_BEGIN,
  SEND_NOTIFY_DRAFT,
  SEND_NOTIFY_DRAFT_ERROR,
  DELETE_ENRICHMENT_REQUEST_BEGIN,
  DELETE_ENRICHMENT_REQUEST,
  DELETE_ENRICHMENT_REQUEST_ERROR,

  HANDLE_ENRICHMENT_FILTER2,
  HANDLE_ENRICHMENT_FILTER2_CLEAR,
  UPDATE_PRODUCTS_GROUPING_LEVEL_BEGIN,
  UPDATE_PRODUCTS_GROUPING_LEVEL_1_SUCCESS,
  UPDATE_PRODUCTS_GROUPING_LEVEL_SUCCESS,
  UPDATE_PRODUCTS_GROUPING_LEVEL_ERROR,
  HANDLE_LOADER_FALSE,
  HANDLE_LOADER_INDEX_APPEND,
  HANDLE_LOADER_INDEX_REMOVE,
  HANDLE_COMPLETED_STATUS,
  HANDLE_COMPLETED_FALSE_STATUS,

  ERR_NETWORK,
  ERR_NETWORK_SHOW,
  ERR_NETWORK_CLEAR,
  GET_NOTIFY_DOMAIN_LIST_BEGIN,
  GET_NOTIFY_DOMAIN_LIST,
  GET_NOTIFY_DOMAIN_LIST_ERROR,

  SKIP_NOTIFICATION_BEGIN,
  SKIP_NOTIFICATION_SUCCESS,
  SKIP_NOTIFICATION_ERROR

} from "./enrichmentAction";

import enrichmentReducer from "./enrichmentReducer";
import axios from "axios";
import {
  enrichmentApi,
  enrichmentFilterListApi,
  enrichmentReportsApi,
} from "../../api/enrichment";
import { commonfilterListApi } from "../../api/common";
import serverHost from "../globalContext/appContext";
import { errorNotify, successNotify } from "../../helpers/notifyMessage";
import { useParams } from "react-router-dom";

export const initialState = {
  // main usage for headers,filter columns, edited context reducer
  triggerPageNotFounds: false,
  isSkipLoading: false,
  viewEnrichmentColumn: {
    id: true,
    projectLeads: true,
    // projectteams: true,
    customerName: true,
    platformName: true,
    loaScope: true,
    status: true,
    loaSignedDate: true,
    updatedAt: true,
    notifiedFlag:true,
    view: true,
  },
  DragDropEnrichmentColumn: [
    "Id",
    "customerName",
    "platformName",
    "loaScope",
    "status",
    "requestedDate",
    "updatedAt",
  ],
  isLogLoading: false,
  getAllEnrichmentData: [],
  getAllEnrichmentDataCount: 0,
  enrichmentTableLoading: true,
  isEnrichmentTableLoading: false,
  enrichmentListQuery: {SortBy:"D",sort:"desc"},
  isProjectFilterLoading: false,
  projectFilterPartner: [],
  projectFilterPartnerCode: [],
  // lara array data
  laraPartnerData: [],
  laraPartnerIsNext: false,
  // projectFilterPlaform: [],
  teamFilterOption:[],
  loaScopeFilterOption: [],
  statusFilterOption: [],
  setter: {},
  newEnrichmentForm: { customerDetails: {}, platform: {} },
  platformDetailsFill: [],
  platformDetailsList: [],
  showAlert: false,
  showApCodeAlert: false,
  setColor: "",
  setterLoader: false,
  isPlatformListLoading: false,
  isPlatformProductsLoading: false,
  alertMsg: [],
  platformInformationById: [],
  platformDetailsCount: null,
  isProductDetailLoading: false,
  isPlatformGroupLoading: false,
  isAddPartnerLoading: false,
  isEnrichmentRequestLoading: false,
  isDeleteEnrichmentRequestLoading: false,
  isPageLoad: false,
  getEnrichmentIdData: [],
  displayCustomerAPCodeDetails: {},
  displayEnrichmentProductsList: [],
  displayEnrichmentProductsListCount: 0,
  newEnrichmentRequestId: null,
  existingProductListInEnrichProduct: [],
  isInprogress: false,
  isCompleted: false,
  // TODO set in a code
  isEnrichmentProductsListLoading: false,
  isProductCancelLoading: false,
  isEnrichmentInfoLoading: false,
  productGroupOptionList: [],
  commentList: [],
  isCommentLoading: false,
  showCommentAlert: false,
  isPolPodEnable: false,
  enrichmentAuditLogList: [],
  enrichmentEmailLogList: {data:[]} ,
  reportProductList: [],
  reportProductListCount: 0,
  teamsList: [],
  loadEmailTemplate: "",
  progress: { started: false, pc: 0 },
  isAttachmentProgressLoading:false,
  attachmentedFileCollectionData:[],
  emailNotifyQuery:{},
  emailNotifyQueryOption:{To:[],Cc:[],Bcc:[]},
  isExtractionWithoutLoading: false,
  isExtractionLoading: false,
  isSendNotifyLoading:false,
  notifyEmailDomainsList:[],
  //used for message loader secquence
  selectedRowsIndex: [],
  loadingMessageSetupRows: {},
  loadingPlatformGroupingRows:{},
};

const localhostEnv = process.env.REACT_APP_API_URL;
const REACT_APP_API_URL = "http://10.30.99.160:4000/api";
// const axiosInstance = axios.create({ baseURL: localhostEnv});
// const localhost = "http://localhost:4000";

// const localhostEnv = process.env.REACT_APP_API_URL;
// const REACT_APP_API_URL = "http://10.30.99.160:4000/api";
// const axiosInstance = axios.create({ baseURL: localhostEnv });

const axiosInstance = serverHost;
const EnrichmentContext = React.createContext();

const EnrichmentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(enrichmentReducer, initialState);
  /* 
        get all enrichment request
    */

  const {id} = useParams();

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



  const displayAllEnrichmentRequest = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_ALL_ENRICHMENT_REQUEST_BEGIN,
      payload: { ...state },
    });
    let latestFilterRequest = null;

    if (latestFilterRequest) {
      latestFilterRequest.cancel();
    }

    // Create a new cancelable promise
    const controller = new AbortController();
    const signal = controller.signal;
    latestFilterRequest = controller;
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        enrichmentApi.getAllenrichmentRequest(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      //("response enrichment", data.data, query, range);
      dispatch({
        type: DISPLAY_ALL_ENRICHMENT_REQUEST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
        setTimeout(()=>{
          dispatch({type: ERR_NETWORK_CLEAR})
        },5000)
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_ALL_ENRICHMENT_REQUEST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    } finally {
      // Clear the latest request reference
      if (controller === latestFilterRequest) {
        latestFilterRequest = null;
      }
    }
  };

  const handleClearAllEnrichmentRequest = () => {
    dispatch({
      type: DISPLAY_ALL_ENRICHMENT_REQUEST_CLEAR,
      payload: {
        ...state,
      },
    });
  };

  const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };

  const handlePageLoad = () => {
    dispatch({
      ...state,
      type: HANDLE_PAGE_LOAD,
    });
  };

  const handleInProgress = (str) => {
    if (str) {
      dispatch({
        ...state,
        type: HANDLE_PROGRESS,
      });
    } else {
      dispatch({
        ...state,
        type: HANDLE_FALSE_PROGRESS,
      });
    }
  };

  const handleCompletedTempStatus = (str) => {
    if (str) {
      dispatch({
        ...state,
        type: HANDLE_COMPLETED_STATUS,
      });
    } else {
      dispatch({
        ...state,
        type: HANDLE_COMPLETED_FALSE_STATUS,
      });
    }
  };

  const displayEnrichmentDataSuccess = () => {
    dispatch({
      ...state,
      type: HANDLE_LOADER,
    });
  };

  /*
   * enrichment filter
   */
  const handleChangeFilter = ({ value, type }) => {
    //("handle change filter context", "value:", value, "type", type);
    if (value !== "" && value !== "-") {
      dispatch({
        type: HANDLE_ENRICHMENT_FILTER,
        payload: { ...state, type, value },
      });
    } else {
      dispatch({
        type: HANDLE_ENRICHMENT_FILTER_CLEAR,
        payload: { ...state, type, value },
      });
    }
  };

    const handleEnrichmentFilterChange = (value,action)=>{
    if(action.action === "select-option"){
      dispatch({
        type: HANDLE_ENRICHMENT_FILTER2,
        payload: { [action.name]: value },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_ENRICHMENT_FILTER2_CLEAR,
        payload: { [action.name]: value },
      });
    }
  }

  const handleChangeNewFormInput = async ({ value, type }) => {
    if (value !== "" && value !== "-") {
      dispatch({
        type: HANDLE_ENRICHMENT_FORM,
        payload: { ...state, type, value },
      });
    } else {
      dispatch({
        type: HANDLE_ENRICHMENT_FORM_CLEAR,
        payload: { ...state, type, value },
      });
    }
  };

  /** custom column start */
  const handleColumnChange = ({ name }) => {
    dispatch({
      ...state,
      type: HANDLE_COLUMN_CHANGE,
      value: name,
    });
  };

  const handleColumnDragChange = ({ name }) => {
    dispatch({
      ...state,
      type: HANDLE_COLUMN_DRAG_CHANGE,
      value: name,
    });
  };

  const handleColumnChangeDefault = () => {
    dispatch({
      ...state,
      type: HANDLE_COLUMN_CHANGE_DEFAULT,
    });
  };

  /** custom column end*/
  /*  Filters */
  const ProjectSearchFilter = async (query, type) => {
    dispatch({ type: GET_PROJECTLIST_FILTEROPTION_BEGIN });
    try {
      if (type === "Platform") {
        const filterResponse = await axiosInstance.get(
          commonfilterListApi.optionPartnerSearchFilter(query, type)
        );
        const partnerFilter = filterResponse.data;
        dispatch({
          type: GET_PROJECTLIST_FILTEROPTION,
          payload: {
            ...state,
            partnerFilter,
          },
        });
      }else if(type === "PlatformWithOutCode"){
        const filterResponse = await axiosInstance.get(
          commonfilterListApi.optionPlatformSearchFilterWithOutPlatformCode(query, type)
        );
        const partnerFilter = filterResponse.data;
        dispatch({
          type: GET_PROJECTLIST_FILTEROPTION,
          payload: {
            ...state,
            partnerFilter,
          },
        });
      } else {
        if (type === "PartnerWithOutCode") {
          const filterResponse = await axiosInstance.get(
            commonfilterListApi.optionSearchFilterWithoutPartnerCode(
              query,
              "Partner"
            )
          );
          const partnerFilter = filterResponse.data;

          dispatch({
            type: GET_PROJECTLIST_FILTEROPTION,
            payload: {
              ...state,
              partnerFilter,
            },
          });
        } else {
          const filterResponse = await axiosInstance.get(
            commonfilterListApi.optionSearchFilter(query, type)
          );
          const partnerFilter = filterResponse.data;

          dispatch({
            type: GET_PROJECTLIST_FILTEROPTION,
            payload: {
              ...state,
              partnerFilter,
            },
          });
        }
      }
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      dispatch({
        type: GET_PROJECTLIST_FILTEROPTION_ERROR,
        payload: {
          ...state,
        },
      });

      dispatch({
        type: GET_PROJECTLIST_FILTEROPTION_CLEAR,
      });
    }
    }
  };

  const handleSuggestionsClear = () => {
    dispatch({
      type: GET_PROJECTLIST_FILTEROPTION_CLEAR,
    });
  };

  const ProjectSearchFilterBpCode = async (query, type) => {
    dispatch({ type: GET_PROJECTLIST_FILTEROPTION_BEGIN });
    try {
          const filterResponse = await axiosInstance.get(
      commonfilterListApi.optionPartnerSearchFilterForBPcode(query, type)
    );
    const partnerFilter = filterResponse.data;

    dispatch({
      type: GET_PROJECTLIST_BPCODE_FILTEROPTION,
      payload: {
        ...state,
        partnerFilter,
      },
    });
    } catch (error) {
      console.error("enrichment fetch searchFilter Bp error. ref: 616",);
    }
  };

  const enrichmentFilterListOption = async () => {
    // dispatch({type: GET_ENRICHMENT_FILTER_OPTION_BEGIN});
    try {
      const [TeamOption,LoaScopeOption, StatusOption] = await Promise.all([
        axiosInstance.get(enrichmentFilterListApi.optionTeamStatusFilter()),
        axiosInstance.get(enrichmentFilterListApi.optionLoaScopeFilter()),
        axiosInstance.get(enrichmentFilterListApi.optionStatusFilter()),
      ]);
      const teamFilterOption = TeamOption.data;
      const loaScopeOption = LoaScopeOption.data.data;
      const statusOption = StatusOption.data.data;

      dispatch({
        type: GET_ENRICHMENT_FILTER_OPTION,
        payload: {
          ...state,
          teamFilterOption,
          loaScopeOption,
          statusOption,
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      dispatch({
        type: GET_ENRICHMENT_FILTER_OPTION_ERROR
      })
    }
  }
  };

  const getPlatformDetails = async (query) => {

    try {
      dispatch({ type: GET_PLATFORMLIST_DETAILS_FILL_BEGIN });
      const queryValue = query.value[0] === "0";
      const queryLabel = query.label[0] === "0";
      // bpcode
      const getPlatformDetails = await axiosInstance.get(
        enrichmentFilterListApi.optionPlatformDetailsList(
          queryValue ? query.value : query.label,
          "bpcode"
        )
      );
      const platformDetailsList = getPlatformDetails.data.platformDetails;
      const platformDetailsCount = getPlatformDetails.data.count;
      if (
        getPlatformDetails.data.count > 0 &&
        getPlatformDetails.status === 200
      ) {
        // result with bpcode context
        dispatch({
          type: GET_PLATFORMLIST_DETAILS_FILL,
          payload: {
            ...state,
            platformDetailsList,
            platformDetailsCount,
          },
        });
        // throw the msg as create a partnercode in niya.
      } else if (getPlatformDetails.data.count === 0) {
        // search with name contains
        const getPlatformDetails = await axiosInstance.get(
          enrichmentFilterListApi.optionPlatformDetailsList(
            queryLabel ? query.value : query.label,
            "name"
          )
        );

        const platformDetailsList = getPlatformDetails.data.platformDetails;
        const platformDetailsCount = getPlatformDetails.data.count;

        if (
          getPlatformDetails.data.count > 0 &&
          getPlatformDetails.status === 200
        ) {
          dispatch({
            type: GET_PLATFORMLIST_DETAILS_FILL,
            payload: {
              ...state,
              platformDetailsList,
              platformDetailsCount,
            },
          });
        } else if (getPlatformDetails.data.count === 0) {
          dispatch({
            type: GET_PLATFORMLIST_DETAILS_FILL,
            payload: {
              ...state,
              platformDetailsCount,
              platformDetailsList,
            },
          });
        }
      } else if (
        getPlatformDetails.data.count === 0 &&
        platformDetailsList.length > 0
      ) {
        // if the nameContains & bpcode data not found.

        dispatch({
          type: GET_PLATFORMLIST_DETAILS_FILL,
          payload: {
            ...state,
            platformDetailsCount,
            platformDetailsList,
            alertMsg: "Create partner code in niya",
          },
        });
       
      }
    } catch (error) {
    }
  };

  const getPlaformDetailsByName = async (query) => {
    try {
      dispatch({ type: GET_PLATFORMLIST_DETAILS_FILL_BEGIN });
      const getPlatformDetails = await axiosInstance.get(
        enrichmentFilterListApi.optionPlatformDetailsList(query.value, "name")
      );
     
      const platformDetailsList = getPlatformDetails.data.platformDetails;
      const platformDetailsCount = getPlatformDetails.data.count;
      dispatch({
        type: GET_PLATFORMLIST_DETAILS_FILL,
        payload: {
          ...state,
          platformDetailsList,
          platformDetailsCount,
        },
      });
    } catch (error) {
      // console.log("error", error);
    }
  };

  // BUG
  const getPlatformProductDetailsByBPCode = async (query) => {
    try {
      dispatch({ type: GET_PLATFORMLIST_DETAILS_FILL_BEGIN });
      const getPlatformDetails = await axiosInstance.get(
        enrichmentFilterListApi.optionPlatformDetailsList(query.value, "bpcode")
      );
      
      const platformDetailsList = getPlatformDetails.data.platformDetails;
      const platformDetailsCount = getPlatformDetails.data.count;
      dispatch({
        type: GET_PLATFORMLIST_DETAILS_FILL,
        payload: {
          ...state,
          platformDetailsList,
          platformDetailsCount,
        },
      });
    } catch (error) {
      // console.log("error", error);
    }
  };

  const getPlatformDetailsClear = () => {
    const count = 0;
    dispatch({
      type: GET_PLATFORMLIST_DETAILS_FILL_CLEAR,
      payload: {
        ...state,
        count,
      },
    });
  };

  const getPlatformDetailsWithName = async (query) => {
    const getPlatformDetails = await axiosInstance.get(
      enrichmentFilterListApi.optionPlatformDetailsList(query.label, "name")
    );

    const platformDetailsList = getPlatformDetails.data.platformDetails;
    const platformDetailsCount = getPlatformDetails.data.count;
    dispatch({
      type: GET_PLATFORMLIST_DETAILS_FILL,
      payload: {
        ...state,
        platformDetailsList,
        platformDetailsCount,
      },
    });
  };

  const displayPlatformDetailsById = async (id) => {
    try {
      dispatch({ type: GET_PLATFORM_DETAILS_USING_ID_BEGIN });
      const response = await axiosInstance.get(
        enrichmentApi.getPlaformDetailsByCID(id)
      );
      const platformInformation = response.data;
      dispatch({
        type: GET_PLATFORM_DETAILS_USING_ID,
        payload: {
          ...state,
          platformInformation,
        },
      });
      // dispatch({ type: GET_PLATFORM_DETAILS_USING_ID_DONE });
    } catch (error) {
      dispatch({ 
        type: GET_PLATFORM_DETAILS_USING_ID_ERROR,
        payload:{
          ...state
        } 
      });
      errorNotify(error?.response?.error || "Error fetching platform details");
      setTimeout(()=>{
        handleShowAlert() //clear all the loaders
      },1000)
      // console.log("error", error);
    }finally{
      dispatch({ type: GET_PLATFORM_DETAILS_USING_ID_DONE });
    }
  };

  const clearPlatformDetailsById = () => {
    const obj = {
      id: "",
      name: "",
      status: "",
      applicativePartnerCode: "",
      businessPartnerCode: "",
      contacts: [],
      authorizedApis: [],
    };
    dispatch({
      type: GET_PLATFORM_DETAILS_USING_ID_CLEAR,
      payload: { ...state, platformInformation: obj },
    });
  };

  const createNewEnrichmentRequest = async (data) => {
    try {
      dispatch({
        type: CREATE_NEW_ENRICHMENT_REQ_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        enrichmentApi.createNewEnrichment(),
        data
      );
      const responseData = response.data;
      //    dispatch
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_ENRICHMENT_REQ,
          payload: {
            ...state,
            requestId: responseData,
          },
        });

        setTimeout(() => {
          dispatch({
            type: CREATE_NEW_ENRICHMENT_REQ_DONE,
            payload: {
              ...state,
            },
          });
          handleShowAlert();
        }, 2000);
      }
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_NEW_ENRICHMENT_REQ_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      handleShowAlert();
    }
    }
  };


  const duplicateEnrichmentRequest = async (data) => {
    try {
      dispatch({
        type: CREATE_NEW_ENRICHMENT_REQ_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        enrichmentApi.duplicateEnrichmentAPI(),
        data
      );
      const responseData = response.data;
      //    dispatch
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_ENRICHMENT_REQ,
          payload: {
            ...state,
            requestId: responseData,
          },
        });

        setTimeout(() => {
          dispatch({
            type: CREATE_NEW_ENRICHMENT_REQ_DONE,
            payload: {
              ...state,
            },
          });
          handleShowAlert();
        }, 2000);
      }
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: CREATE_NEW_ENRICHMENT_REQ_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      handleShowAlert();
    }
    }
  };

  const getEnrichmentRequestById = async (id) => {
    try {
      dispatch({ type: GET_ENRICHMENT_ID_DATA_BEGIN });
      const response = await axiosInstance.get(
        enrichmentApi.getEnrichmentById(id)
      );
      const data = response.data;
      if(response.status === 200){
        dispatch({
          type: GET_ENRICHMENT_ID_DATA,
          payload: {
            data,
          },
        });
        if(data?.customerApCode){
          displayAPDetails(data?.customerApCode)
        }
      }
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
        dispatch({ type: GET_ENRICHMENT_ID_DATA_ERROR });
      }
    }
  };

  // create AP code
  const createNewAPCode = async (data) => {

    try {
      dispatch({
        type: CREATE_NEW_AP_CODE_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.post(
        enrichmentApi.createNewAPCodeAPI(),
        data
      );
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: CREATE_NEW_AP_CODE,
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
        type: CREATE_NEW_AP_CODE_ERROR,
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

  // exisiting ap code
  const createExistingAPCode = async (datas) => {
    try {
      dispatch({
        type: EXISTING_AP_CODE_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.createExistingAPCodeAPI(),
        datas
      );
      const data = response.data;
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: EXISTING_AP_CODE,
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
        type: EXISTING_AP_CODE_ERROR,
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

  // get AP code
  const displayAPDetails = async (apcode) => {
    if(!apcode){
      return;
    }
    try {
      dispatch({
        type: DISPLAY_AP_CODE_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(
        enrichmentApi.getAPCodeAPI(apcode)
      );
      const data = response.data;
        dispatch({
          type: DISPLAY_AP_CODE,
          payload: {
            ...state,
            data,
          },
        });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_AP_CODE_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      errorNotify(errorMsg)
    }
    }
  };
  // clear APcode
  const handleAPCodeClear = async () => {
    dispatch({
      type: DISPLAY_AP_CODE_CLEAR,
      payload: {
        ...state,
      },
    });
  };
  const handleEnrichmentRequestIDDataClear = async () => {
    dispatch({
      type: GET_ENRICHMENT_ID_DATA_CLEAR,
      payload: {
        ...state,
      },
    });
  };
  const displayEnrichmentProducts = async (id = {}) => {
    const range = "0-49";
    // const id = 3
    try {
      dispatch({
        type: DISPLAY_ENRICHMENT_PRODUCTS_LIST_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.get(
        enrichmentApi.getAPIEnrichmentProducts(),
        { params: { id }, headers: { range: range } }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: DISPLAY_ENRICHMENT_PRODUCTS_LIST,
          payload: {
            ...state,
            data,
          },
        });
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response
        ? error.response.data
        : "server is unable to connect";
      // const errorMsg = "error"
      dispatch({
        type: DISPLAY_ENRICHMENT_PRODUCTS_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
    }
  }
  };

  // clear Enrichment products
  const handleEnrichmentProductsClear = async () => {
    dispatch({
      type: DISPLAY_ENRICHMENT_PRODUCTS_LIST_CLEAR,
      payload: {
        ...state,
      },
    });
  };

  // message setup api
  const messageSetupAPI = async (body) => {
    try {
      // handleLoaderIndexAppend("selectedRowsIndex",body.index)
      dispatch({
        type: ACTIVATE_MESSAGE_SETUP_BEGIN,
        payload: {
          ...state,
          index:body.index
        },
      });
      const response = await axiosInstance.post(
        enrichmentApi.activateMessageSetup(),
        body
      );
      const data = response.data;
      if (response.status === 200) {
          dispatch({
            type: ACTIVATE_MESSAGE_SETUP,
            payload: {
              ...state,
              data,
              index:body.index
            },
          });
        setTimeout(() => {
          handleShowAlert();
          handleLoaderFalse();
          dispatch({
            type: ACTIVATE_MESSAGE_SETUP_SUCCESS,
            payload: {
              ...state,
              index:body.index
            },
          });
        }, 1000);
        // handleLoaderIndexRemove("selectedRowsIndex",body.index)
        handleInProgress(true);
      }

    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: ACTIVATE_MESSAGE_SETUP_ERROR,
        payload: { ...state, 
          errorMsg,
          index:body.index
         },
      });
       handleLoaderIndexRemove("selectedRowsIndex",body.index)
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const getGroupingLevelExisitingList = async (query, range) => {
    dispatch({
      type: GROUPL1_PRODUCTS_EXISTING_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        enrichmentApi.getGroupingLevelExisitingList(),
        { params: query, crossdomain: true, headers: { range: range || '0-7' } }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: GROUPL1_PRODUCTS_EXISTING_LIST,
          payload: {
            ...state,
            data,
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
      const errorMsg = error.response.data;
      dispatch({
        type: GROUPL1_PRODUCTS_EXISTING_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  };

  const deleteGroupLevelExistingList = async (body, apCode) => {
    dispatch({
      type: DELETE_PRODUCTS_EXSITING_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(
        enrichmentApi.getGroupingLevelExisitingList(),
        { params: body }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: DELETE_PRODUCTS_EXSITING_LIST,
          payload: {
            ...state,
            data,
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
      const errorMsg = error.response.data;
      dispatch({
        type: DELETE_PRODUCTS_EXSITING_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const deleteEnrichmentRequest = async (body,id)=>{
    dispatch({
      type: DELETE_ENRICHMENT_REQUEST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(
        enrichmentApi.deleteEnrichmentRequestAPI(id),{data:body}
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: DELETE_ENRICHMENT_REQUEST,
          payload: {
            ...state,
            data,
          },
        });
        // 
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DELETE_ENRICHMENT_REQUEST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
    }
  }

  const ClearEnrichmentData = () => {
    dispatch({ type: CLEAR_ENRICHMENT_DATA, payload: { ...state } });
  };

  const blockEnrichmentProduct = async (body) => {
    try {
      dispatch({
        type: ENRICHMENT_PRODUCTS_BLOCK_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.post(
        enrichmentApi.blockEnrichmentProductAPI(body.requestId),
        body
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: ENRICHMENT_PRODUCTS_BLOCK,
          payload: {
            ...state,
            data,
          },
        });
        setTimeout(() => {
          handleShowAlert();
        }, 2000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: ENRICHMENT_PRODUCTS_BLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 2000);
    }
  }
  };

  const unblockEnrichProduct = async (body) => {
    try {
      dispatch({
        type: ENRICHMENT_PRODUCTS_UNBLOCK_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.post(
        enrichmentApi.unblockEnrichmentProductAPI(body.requestId),
        body
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: ENRICHMENT_PRODUCTS_UNBLOCK,
          payload: {
            ...state,
            data,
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
      const errorMsg = error.response.data;
      dispatch({
        type: ENRICHMENT_PRODUCTS_UNBLOCK_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const cancelEnrichmentProduct = async (body) => {
    try {
      dispatch({
        type: ENRICHMENT_PRODUCTS_CANCEL_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.delete(
        enrichmentApi.cancelEnrichmentProductAPI(),
        { data: body }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: ENRICHMENT_PRODUCTS_CANCEL,
          payload: {
            ...state,
            data,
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
      const errorMsg = error.response.data;
      dispatch({
        type: ENRICHMENT_PRODUCTS_CANCEL_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const partnerCodesGroupingforCustomer = async (body) => {
    try {
      dispatch({ type: CUSTOMER_GROUPING_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        enrichmentApi.customerGroupingCode(),
        body
      );
      const data = response.data;
      const successMsg = "Grouping Completed successfully";
      if (response.status === 200) {
        dispatch({
          type: CUSTOMER_GROUPING,
          payload: {
            ...state,
            successMsg,
          },
        });
      }
      // test enrichment context
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      const errorStatus = error.response.status;
      dispatch({
        type: CUSTOMER_GROUPING_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const skipPartnerCodesGroupingforCustomer = async (body) => {
    try {
      dispatch({ type: CUSTOMER_SKIP_GROUPING_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        enrichmentApi.customerSkipGroupingCode(),
        body
      );
      const data = response.data;
      const successMsg = "Grouping skipped successfully";
      if (response.status === 200) {
        dispatch({
          type: CUSTOMER_SKIP_GROUPING,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          getEnrichmentRequestById(body.requestId);
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      // const errorStatus = error.response.status;
      dispatch({
        type: CUSTOMER_SKIP_GROUPING_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const partnerCodesGroupingforPlatform = async (body) => {
    handleLoaderIndexAppend("selectedRowsIndex",body)
    try {
      dispatch({ type: PLATFORM_GROUPING_BEGIN, payload: { ...state,index:body.index } });
      const response = await axiosInstance.post(
        enrichmentApi.platformGroupingCode(),
        body
      );
      const data = response.data;
      const successMsg = "";
      if (response.status === 200) {
        dispatch({
          type: PLATFORM_GROUPING,
          payload: {
            ...state,
            successMsg: data.message,
            data: data,
            //used for completing status
            completed: data.status === "Completed"? true: false,
            index:body.index
          },
        });
        setTimeout(() => {handleLoaderIndexRemove("selectedRowsIndex",body.index)}, 1000);
        setImmediate(() => {
          // handlePageLoad();
          handleShowAlert();
          handleLoaderFalse();
          if(data.status === "Completed"){
            getEnrichmentRequestById(body.requestId);
          }
        }, 0);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: PLATFORM_GROUPING_ERROR,
        payload: { ...state, errorMsg,index:body.index },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const GetPlatformDataLara = async (query, range) => {
    dispatch({ type: GET_LARA_PLATFORM_OPTION_BEGIN, payload: { ...state } });
    try {
      const filterResponse = await axiosInstance.get(
        enrichmentApi.GetLaraPartnerDetails(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      const platformFilter = filterResponse.data;
      dispatch({
        type: GET_LARA_PLATFORM_OPTION,
        payload: { ...state, platformFilter },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_LARA_PLATFORM_OPTION_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const handleClearLaraPlatform = () => {
    dispatch({ type: GET_LARA_PLATFORM_OPTION_CLEAR, payload: { ...state } });
  };

  const retreiveFromProductGroupOption = async (query, type) => {
    dispatch({ type: GET_PRODUCT_GROUP_OPTION_BEGIN, payload: { ...state } });
    try {
      const groupOption = await axiosInstance.get(
        enrichmentFilterListApi.optionProductGroupFilter(),
        { params: query }
      );
      const productGroupOption = groupOption.data;
      dispatch({
        type: GET_PRODUCT_GROUP_OPTION,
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

  const retreiveFromProductGroupList = async (query, range = "0-7") => {
    dispatch({ type: GET_PRODUCT_GROUP_LIST_BEGIN, payload: { ...state } });
    try {
      const groupOption = await axiosInstance.get(
        enrichmentApi.getRetrieveProductGroupList(query.partnerCode),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      const productGroupList = groupOption.data;
      dispatch({
        type: GET_PRODUCT_GROUP_LIST,
        payload: { ...state, productGroupList },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PRODUCT_GROUP_LIST_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const displayComments = async (id) => {
    dispatch({ type: GET_ENRICHMENT_COMMENTS_BEGIN, payload: { ...state } });
    try {
      const commentList = await axiosInstance.get(
        enrichmentApi.getEnrichmentCommentsAPI(id)
      );
      const comments = commentList.data;
      dispatch({
        type: GET_ENRICHMENT_COMMENTS,
        payload: { ...state, comments },
      });
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ENRICHMENT_COMMENTS_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };

  const addComments = async (data) => {
    try {
      dispatch({
        type: ADD_ENRICHMENT_COMMENTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        enrichmentApi.createEnrichmentCommentsAPI(),
        data
      );
      const responseData = response.data;
      //    dispatch
      if (response.status === 201 || response.status === 200) {
        dispatch({
          type: ADD_ENRICHMENT_COMMENTS,
          payload: {
            ...state,
            // requestId: responseData,
          },
        });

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
        type: ADD_ENRICHMENT_COMMENTS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      handleShowAlert();
    }
  }
  };

  const editEnrichmentComments = async (body) => {
    try {
      dispatch({
        type: UPDATE_ENRICHMENT_COMMENTS_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.updateEnrichmentCommentsAPI(body.commentId),
        body
      );
      const data = response.data;
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: UPDATE_ENRICHMENT_COMMENTS,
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
        type: UPDATE_ENRICHMENT_COMMENTS_ERROR,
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

  const enrichmentExtractBpCodes = async (query) => {
    try {
      dispatch({
        type: EXTRACT_BP_CODES_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(
        enrichmentApi.enrichmentExtractBpCodesAPI(),
        { params: query || {}, crossdomain: true, responseType: "blob" }
      );
      let data = response.data;
      dispatch({
        type: EXTRACT_BP_CODES,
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
      console.error("Error fetching in extract:", error.response);
      const errorMsg = error.response.data;
      dispatch({
        type: EXTRACT_BP_CODES_ERROR,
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

  const onHoldEnrichmentRequest = async (body) => {
    const { requestId, ...bodyData } = body;
    try {
      dispatch({
        type: ONHOLD_ENRICHMENT_REQUEST_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.onHoldEnrichmentRequestAPI(requestId),
        bodyData
      );
      const data = response.data;
      const successMsg = "Enrichment Request is Blocked successfully";
      if (response.status === 200) {
        dispatch({
          type: ONHOLD_ENRICHMENT_REQUEST,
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
      const errorMsg = error.response.data;
      dispatch({
        type: ONHOLD_ENRICHMENT_REQUEST_ERROR,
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

  const unBlockEnrichmentRequest = async (body) => {
    const { requestId, ...bodyData } = body;
    try {
      dispatch({
        type: UNBLOCK_ENRICHMENT_REQUEST_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.unBlockEnrichmentRequestAPI(requestId),
        bodyData
      );
      const data = response.data;
      const successMsg = "Enrichment Request is unblocked successfully";
      if (response.status === 200) {
        dispatch({
          type: UNBLOCK_ENRICHMENT_REQUEST,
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
        type: UNBLOCK_ENRICHMENT_REQUEST_ERROR,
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

  const cancelEnrichmentRequest = async (body) => {
    try {
      dispatch({
        type: ENRICHMENT_REQUEST_CANCEL_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.delete(
        enrichmentApi.cancelEnrichmentRequestAPI(body.requestId),
        { data: body }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: ENRICHMENT_REQUEST_CANCEL,
          payload: {
            ...state,
            data,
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
      const errorMsg = error.response.data;
      dispatch({
        type: ENRICHMENT_REQUEST_CANCEL_ERROR,
        payload: { ...state, errorMsg },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    }
  }
  };
  const getAuditLogsEnrichmentRequest = async (id, range) => {
    try {
      dispatch({
        type: GET_AUDIT_ENRICHMENT_REQUEST_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(
        enrichmentApi.enrichmentAuditLogAPI(id),
        { params: { id }, crossdomain: true, headers: { range } }
      );
      let data = response.data;
      dispatch({
        type: GET_AUDIT_ENRICHMENT_REQUEST,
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
      console.error("Error fetching in extract:", error.response);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_AUDIT_ENRICHMENT_REQUEST_ERROR,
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
  const getEmailLogsEnrichmentRequest = async ({ id, range }) => {
    const query = { mappedId: id, module: "API_ENRICHMENT" };
    const cancelTokenSource = axios.CancelToken.source();
    
    try {
      dispatch({
        type: GET_EMAIL_LOG_ENRICHMENT_REQUEST_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(
        enrichmentApi.getEnrichmentEmailLogsAPI(),
        { cancelToken: cancelTokenSource.token,crossdomain: true, headers: { range: range }, params: query }
      );
      let data = response.data;
      dispatch({
        type: GET_EMAIL_LOG_ENRICHMENT_REQUEST,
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
      console.error("Error fetching in extract:", error);
      let errorMsg;
      if(error.response.data){
        errorMsg = error.response.data;
      }else{
        errorMsg = "Email Logs: Internal Server Error"
      }
      
      dispatch({
        type: GET_EMAIL_LOG_ENRICHMENT_REQUEST_ERROR,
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

  const updateEnrichmentRequest = async (id, datas) => {
    try {
      dispatch({
        type: UPDATE_ENRICHMENT_REQUEST_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.updateEnrichmentRequestAPI(id),
        datas
      );
      const data = response.data;
      const successMsg = "Enrichment Request is updated successfully";
      if (response.status === 204) {
        dispatch({
          type: UPDATE_ENRICHMENT_REQUEST,
          payload: {
            ...state,
            successMsg,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          getEnrichmentRequestById(id);
        }, 1000);
      }
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_ENRICHMENT_REQUEST_ERROR,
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

  const getEnrichmentReportProduct = async ({ range }) => {
    try {
      dispatch({
        type: GET_ENRICHMENT_REPORT_PRODUCT_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(
        enrichmentReportsApi.getProductsList(),
        { crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: GET_ENRICHMENT_REPORT_PRODUCT,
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
      const errorMsg = error.response.data;
      dispatch({
        type: GET_ENRICHMENT_REPORT_PRODUCT_ERROR,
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

  const getEnrichmentTeams = async () => {
    try {
      dispatch({
        type: GET_ENRICHMENT_TEAMS_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.get(enrichmentApi.teamsListAPI(), {
        crossdomain: true,
      });
      let data = response.data;
      dispatch({
        type: GET_ENRICHMENT_TEAMS,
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
      dispatch({
        type: GET_ENRICHMENT_TEAMS_ERROR,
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

  const sendNotification = async ({id}) => {
    try {
      dispatch({ type: SEND_NOTIFICATION_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
        enrichmentApi.sendTemplateRequestAPI(id),
        { crossdomain: true }
      );

      let data = response.data;

      dispatch({
        type: SEND_NOTIFICATION_SUCCESS,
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
        type: SEND_NOTIFICATION_ERROR,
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

  const uploadNotifyAttachment = async (formData)=>{
    try {
      dispatch({ type: UPLOAD_ATTACHMENT_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
      enrichmentApi.uploadNotifyAttachmentAPI(),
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

  const getPolPodNotifyAttachment = async (formData) => {
  try {
    dispatch({ type: GET_NOTIFY_ATTACHMENT_BEGIN, payload: { ...state } });
   
    const extractionList = await axiosInstance.get(enrichmentApi.getNotifyAttachmentAPI(), {
      params: formData,
      crossdomain: true,
    });
      dispatch({
        type: GET_NOTIFY_ATTACHMENT,
        payload: {
          ...state,
          extractionListData: extractionList.data,
        },
      });
    
  } catch (error) {
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
    console.error("report product 0:", error);

    dispatch({
      type: GET_NOTIFY_ATTACHMENT_ERROR,
      payload: {
        ...state,
        errorMsg: error.message,
      },
    });

    setTimeout(() => {
      handleShowAlert();
    }, 1000);
  }
}
};

  const getPolPodNotifyAttachmentWithOutFMC = async (formData) => {
  try {
    dispatch({ type: GET_NOTIFY_ATTACHMENT_WITHOUTFMC_BEGIN, payload: { ...state } });
    
    const extractionList = await axiosInstance.get(enrichmentApi.getNotifyAttachmentAPI(), {
      params: formData,
      crossdomain: true,
    });
      dispatch({
        type: GET_NOTIFY_ATTACHMENT_WITHOUTFMC,
        payload: {
          ...state,
          extractionListData: extractionList.data,
        },
      });
    
  } catch (error) {
    console.error("report product 0:", error);

    dispatch({
      type: GET_NOTIFY_ATTACHMENT_WITHOUTFMC_ERROR,
      payload: {
        ...state,
        errorMsg: error.message,
      },
    });

    setTimeout(() => {
      handleShowAlert();
    }, 1000);
  }
};


const sendNotifyEmailDraft = async (query)=>{
    try {
      dispatch({ type: SEND_NOTIFY_DRAFT_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
        enrichmentApi.sendNotifyDraftAPI(),query,
      );
      let data = response.data;
      let message;
      if(response.status === 200){
        message = "Email sent successfully"
      }
      if(response.status === 201){
        message = "Notification sent successfully."
      }
        dispatch({
          type: SEND_NOTIFY_DRAFT,
          payload: {
            ...state,
            data,
            message,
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

const skipNotifyEmail = async (query,onClose)=>{
    try {
      dispatch({ type: SKIP_NOTIFICATION_BEGIN,payload: {...state,}});

      const response = await axiosInstance.post(
        enrichmentApi.skipNotifyEmailAPI(),query,
      );
      let data = response.data;
        dispatch({
          type: SKIP_NOTIFICATION_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
      if(response?.status === 200){
        // successNotify(data);
        // displayEnrichmentProducts(id);
        onClose();
      }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
    if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      console.error("report product 0:", error);

      const errorMsg = error.response.data;
      errorNotify(errorMsg);

      dispatch({
        type: SKIP_NOTIFICATION_ERROR,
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

const getNotifyDomainList = async () => {
  try {
    dispatch({ type: GET_NOTIFY_DOMAIN_LIST_BEGIN,payload: {...state,}});

    const response = await axiosInstance.get(
      enrichmentApi.getNotifyDomainListAPI(),
    );
    let data = response.data;
      dispatch({
        type: GET_NOTIFY_DOMAIN_LIST,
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
        type: GET_NOTIFY_DOMAIN_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
}



  const handleReduceElement = (array,value) => {
    if(Array.isArray(array)){
      dispatch({ type: REDUCE_ELEMENT,payload: {...state,arrayData:value,target:array}});
    }else{
      dispatch({ type: CLEAR_VALUES,payload: {...state,arrayData:value,target:array}});
    }
  }

  const updateEnrichmentProductsLayer = async (requestId,payload)=>{
       try {
      dispatch({
        type: UPDATE_PRODUCTS_GROUPING_LEVEL_BEGIN,
        payload: {
          ...state,
        },
      });
      const response = await axiosInstance.patch(
        enrichmentApi.updateEnrichmentProductLayerAPI(requestId),
        payload
      );

      const data = ["Layer updated successfully"];
      if(payload.layer === "1"){
        dispatch({
          type: UPDATE_PRODUCTS_GROUPING_LEVEL_1_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
      }else{
        dispatch({
          type: UPDATE_PRODUCTS_GROUPING_LEVEL_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
      }
        setTimeout(() => {
          handleShowAlert();
          handleLoaderFalse();
        }, 1000);
    } catch (error) {
         if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_PRODUCTS_GROUPING_LEVEL_ERROR,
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

  const handleLoaderFalse = ()=>{
    dispatch({type: HANDLE_LOADER_FALSE})
  }

  const handleLoaderIndexAppend = (indexState,value)=>{
    dispatch({type: HANDLE_LOADER_INDEX_APPEND,payload:{[indexState]:value}})
    
  }
  const handleLoaderIndexRemove = (indexState,value)=>{
    dispatch({type: HANDLE_LOADER_INDEX_REMOVE,payload:{[indexState]:value}})
    
  }

 const contextValue = useMemo(
    () => ({
      ...state,
      handleColumnChange,
      handleColumnChangeDefault,
      handleColumnDragChange,
      displayAllEnrichmentRequest,
      handleClearAllEnrichmentRequest,
      displayEnrichmentDataSuccess,
      handleChangeFilter,
      handleChangeNewFormInput,
      ProjectSearchFilter,
      ProjectSearchFilterBpCode,
      // enrichmentrequest clear
      handleEnrichmentRequestIDDataClear,
      // enrichment products clear
      handleEnrichmentProductsClear,
      // filter
      enrichmentFilterListOption,
      getPlatformDetails,
      getPlatformProductDetailsByBPCode,
      getPlatformDetailsClear,
      // view products
      displayPlatformDetailsById,
      clearPlatformDetailsById,
      getPlatformDetailsWithName,
      // create enrichment req
      createNewEnrichmentRequest,
      handleShowAlert,
      getEnrichmentRequestById,
      createExistingAPCode,
      createNewAPCode,
      displayAPDetails,
      handleAPCodeClear,
      displayEnrichmentProducts,
      ClearEnrichmentData,
      messageSetupAPI,
      getGroupingLevelExisitingList,
      // add partner code for platform
      blockEnrichmentProduct,
      unblockEnrichProduct,
      cancelEnrichmentProduct,
      partnerCodesGroupingforPlatform,
      partnerCodesGroupingforCustomer,
      deleteGroupLevelExistingList,
      handleInProgress,
      GetPlatformDataLara,
      handleClearLaraPlatform,
      skipPartnerCodesGroupingforCustomer,
      retreiveFromProductGroupOption,
      retreiveFromProductGroupList,
      // comments
      displayComments,
      addComments,
      editEnrichmentComments,
      enrichmentExtractBpCodes,
      onHoldEnrichmentRequest,
      unBlockEnrichmentRequest,
      getAuditLogsEnrichmentRequest,
      cancelEnrichmentRequest,
      getEmailLogsEnrichmentRequest,
      updateEnrichmentRequest,
      getEnrichmentReportProduct,
      getEnrichmentTeams,
      handleSuggestionsClear,
      sendNotification,
      // handle change
      handleValueChange,
      uploadNotifyAttachment,
      getPolPodNotifyAttachment,
      handleReduceElement,
      sendNotifyEmailDraft,
      skipNotifyEmail,
      getNotifyDomainList,
      deleteEnrichmentRequest,
      handleEnrichmentFilterChange,
      updateEnrichmentProductsLayer,
      handleLoaderIndexAppend,
      handleCompletedTempStatus,
      duplicateEnrichmentRequest
    }),
    [
      state,
      handleColumnChange,
      handleColumnChangeDefault,
      handleColumnDragChange,
      displayAllEnrichmentRequest,
      handleClearAllEnrichmentRequest,
      displayEnrichmentDataSuccess,
      handleChangeFilter,
      handleChangeNewFormInput,
      ProjectSearchFilter,
      ProjectSearchFilterBpCode,
      // enrichmentrequest clear
      handleEnrichmentRequestIDDataClear,
      // enrichment products clear
      handleEnrichmentProductsClear,
      // filter
      enrichmentFilterListOption,
      getPlatformDetails,
      getPlatformProductDetailsByBPCode,
      getPlatformDetailsClear,
      // view products
      displayPlatformDetailsById,
      clearPlatformDetailsById,
      getPlatformDetailsWithName,
      // create enrichment req
      createNewEnrichmentRequest,
      handleShowAlert,
      getEnrichmentRequestById,
      createExistingAPCode,
      createNewAPCode,
      displayAPDetails,
      handleAPCodeClear,
      displayEnrichmentProducts,
      ClearEnrichmentData,
      messageSetupAPI,
      getGroupingLevelExisitingList,
      blockEnrichmentProduct,
      unblockEnrichProduct,
      cancelEnrichmentProduct,
      partnerCodesGroupingforPlatform,
      partnerCodesGroupingforCustomer,
      deleteGroupLevelExistingList,
      handleInProgress,
      GetPlatformDataLara,
      handleClearLaraPlatform,
      skipPartnerCodesGroupingforCustomer,
      retreiveFromProductGroupOption,
      retreiveFromProductGroupList,
      displayComments,
      addComments,
      editEnrichmentComments,
      enrichmentExtractBpCodes,
      onHoldEnrichmentRequest,
      unBlockEnrichmentRequest,
      getAuditLogsEnrichmentRequest,
      cancelEnrichmentRequest,
      getEmailLogsEnrichmentRequest,
      updateEnrichmentRequest,
      getEnrichmentReportProduct,
      getEnrichmentTeams,
      handleSuggestionsClear,
      sendNotification,
      // handle change
      handleValueChange,
      uploadNotifyAttachment,
      getPolPodNotifyAttachment,
      handleReduceElement,
      sendNotifyEmailDraft,
      skipNotifyEmail,
      getNotifyDomainList,
      deleteEnrichmentRequest,
      handleEnrichmentFilterChange,
      updateEnrichmentProductsLayer,
      handleLoaderIndexAppend,
      handleCompletedTempStatus,
      duplicateEnrichmentRequest
    ]
  );
  return (
    <EnrichmentContext.Provider value={contextValue}>
      {children}
    </EnrichmentContext.Provider>
  );
};

export const useEnrichmentContext = () => {
  return useContext(EnrichmentContext);
};

export { EnrichmentProvider };
