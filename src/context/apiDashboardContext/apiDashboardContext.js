import React, { useContext, useReducer, useMemo } from "react";

import {
    DISPLAY_NEWREQUEST_COUNT_BEGIN,
    DISPLAY_NEWREQUEST_COUNT_SUCCESS,
    DISPLAY_NEWREQUEST_COUNT_ERROR,
    ERR_NETWORK,
    DISPLAY_NEWREQUEST_LIST_BEGIN,
    DISPLAY_NEWREQUEST_LIST_SUCCESS,
    DISPLAY_NEWREQUEST_LIST_ERROR,

    DISPLAY_COMPLETED_COUNT_BEGIN,
    DISPLAY_COMPLETED_COUNT_SUCCESS,
    DISPLAY_COMPLETED_COUNT_ERROR,

    DISPLAY_COMPLETED_LIST_BEGIN,
    DISPLAY_COMPLETED_LIST_SUCCESS,
    DISPLAY_COMPLETED_LIST_ERROR,

    DISPLAY_TAT_COUNT_BEGIN,
    DISPLAY_TAT_COUNT_SUCCESS,
    DISPLAY_TAT_COUNT_ERROR,

    DISPLAY_BACKLOG_REQUEST_COUNT_BEGIN,
    DISPLAY_BACKLOG_REQUEST_COUNT_SUCCESS,
    DISPLAY_BACKLOG_REQUEST_COUNT_ERROR,

    DISPLAY_TOBE_STARTED_COUNT_BEGIN,
    DISPLAY_TOBE_STARTED_COUNT_SUCCESS,
    DISPLAY_TOBE_STARTED_COUNT_ERROR,

    DISPLAY_IN_PROGRESS_COUNT_BEGIN,
    DISPLAY_IN_PROGRESS_COUNT_SUCCESS,
    DISPLAY_IN_PROGRESS_COUNT_ERROR,

    DISPLAY_BLOCKED_COUNT_BEGIN,
    DISPLAY_BLOCKED_COUNT_SUCCESS,
    DISPLAY_BLOCKED_COUNT_ERROR,

    DISPLAY_CANCELLED_COUNT_BEGIN,
    DISPLAY_CANCELLED_COUNT_SUCCESS,
    DISPLAY_CANCELLED_COUNT_ERROR,

    DISPLAY_TOTAL_DOCUMENT_COUNT_BEGIN,
    DISPLAY_TOTAL_DOCUMENT_COUNT_SUCCESS,
    DISPLAY_TOTAL_DOCUMENT_COUNT_ERROR,

    DISPLAY_TOTAL_CUSTOMER_COUNT_BEGIN,
    DISPLAY_TOTAL_CUSTOMER_COUNT_SUCCESS,
    DISPLAY_TOTAL_CUSTOMER_COUNT_ERROR,

    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_BEGIN,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_SUCCESS,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_ERROR,

    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_BEGIN,
    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_SUCCESS,
    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_ERROR,

    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_BEGIN,
    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_SUCCESS,
    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_ERROR,

    DISPLAY_LOA_BY_SCOPE_PIE_BEGIN,
    DISPLAY_LOA_BY_SCOPE_PIE_SUCCESS,
    DISPLAY_LOA_BY_SCOPE_PIE_ERROR,

    DISPLAY_ENRICHMENT_BY_LAYER_PIE_BEGIN,
    DISPLAY_ENRICHMENT_BY_LAYER_PIE_SUCCESS,
    DISPLAY_ENRICHMENT_BY_LAYER_PIE_ERROR,

    DISPLAY_ENRICHMENT_BY_TEAM_PIE_BEGIN,
    DISPLAY_ENRICHMENT_BY_TEAM_PIE_SUCCESS,
    DISPLAY_ENRICHMENT_BY_TEAM_PIE_ERROR,

    DISPLAY_BACKLOG_BY_PRODUCTS_BEGIN,
    DISPLAY_BACKLOG_BY_PRODUCTS_SUCCESS,
    DISPLAY_BACKLOG_BY_PRODUCTS_ERROR,

    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_BEGIN,
    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_SUCCESS,
    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_ERROR,

    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_BEGIN,
    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_SUCCESS,
    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_ERROR,

    HANDLE_FILTER_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR,
    HANDLE_FILTER_ALL,
    HANDLE_FILTER_ALL_CLEAR,

    DISPLAY_BACKLOG_REQUEST_LIST_BEGIN,
    DISPLAY_BACKLOG_REQUEST_LIST_SUCCESS,
    DISPLAY_BACKLOG_REQUEST_LIST_ERROR,
    
    DISPLAY_TOBESTARTETD_REQUEST_LIST_BEGIN,
    DISPLAY_TOBESTARTETD_REQUEST_LIST_SUCCESS,
    DISPLAY_TOBESTARTETD_REQUEST_LIST_ERROR,

    HANDLE_CHART_CONTROL,
    HANDLE_CHART_CONTROL_CLEAR,

    DISPLAY_INPROGRESS_REQUEST_LIST_BEGIN,
    DISPLAY_INPROGRESS_REQUEST_LIST_SUCCESS,
    DISPLAY_INPROGRESS_REQUEST_LIST_ERROR,

    DISPLAY_BLOCKED_REQUEST_LIST_BEGIN,
    DISPLAY_BLOCKED_REQUEST_LIST_SUCCESS,
    DISPLAY_BLOCKED_REQUEST_LIST_ERROR,

    DISPLAY_CANCELLED_REQUEST_LIST_BEGIN,
    DISPLAY_CANCELLED_REQUEST_LIST_SUCCESS,
    DISPLAY_CANCELLED_REQUEST_LIST_ERROR,

    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_BEGIN,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_SUCCESS,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_ERROR,

    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_BEGIN,
    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_SUCCESS,
    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_ERROR,

    HANDLE_LIST_FILTER_CHANGE,
    HANDLE_LIST_FILTER_CHANGE_CLEAR,

    DISPLAY_PRODUCTSFILTER_BEGIN,
    DISPLAY_PRODUCTS_FILTER,
    DISPLAY_PRODUCTSFILTER_ERROR,

} from "./apiDashboardAction.js";

import apiDashboardReducer from "./apiDashboardReducer.js";
import serverHost from "../globalContext/appContext.js";
import { apiDashboardKPIApi, apiDashboardListAPI,apiDashboardChartApi } from "../../api/apiDashboard/index.js";
import { apiDashboardFilterAPI } from "../../api/apiDashboard/apiDashboard.js";

export const initialState = {
    chartIsVisable: false,
    apiDashboardFilterQuery: {},
    apiDashboardListFilterQuery:{},
    getApiDashboardListData: [],
    getApiDashboardListDataCount: 0,
    // filter
    productsFilter: [],
    newRequestCountLoading: false,
    newRequestCountData:{},

    completedCountLoading: false,
    completedCountData:{},
    completedListLoading: false,
    completedListData: [],
    TATCountLoading: false,
    TATCountData:{},
    backlogRequestCountLoading: false,
    backlogRequestCountData: {},
    toBeStartedCountLoading: false,
    toBeStartedCountData:{},

    inProgressCountLoading: false,
    inProgressCountData:{},
    blockedCountLoading: false,
    blockedCountData:{},
    cancelledCountLoading: false,
    cancelledCountData:{},

    totalDocumentCountLoading:false,
    totalDocumentCountData: {},
    totalCustomerCountLoading:false,
    totalCustomerCountData:{},
    totalEnrichmentPlatformLoading: false,
    totalEnrichmentPlatformCountData:{},

    newRequestMonthlyWiseLoading: false,
    newRequestMonthlyWiseYaxis: [],
    newRequestMonthlyWiseXaxis:[],

    completedMonthlyWiseLoading:false,
    completedMonthlyWiseXaxis:[],
    completedMonthlyWiseYaxis:[],

    loaByScopeLoading: false,
    loaByScopeXaxisData: [],
    loaByScopeYaxisData: [],

    enrichmentByLayer:false,
    enrichmentByLayerXaxisData: [],
    enrichmentByLayerYaxisData: [],

    enrichmentByTeam:false,
    enrichmentByTeamXaxisData: [],
    enrichmentByTeamYaxisData: [],

    backLogByProductsLoading: false,
    backLogByProductsXaxisData: [],
    backLogByProductsYaxisData: [],

    backLogOnboardingByProductsLoading: false,
    backLogOnboardingByProductsXaxisData: [],
    backLogOnboardingByProductsYaxisData: [],

    backLogEnrichmentPlatformLoading: false,
    backLogEnrichmentPlatformXaxisData: [],
    backLogEnrichmentPlatformYaxisData: [],

};

const axiosInstance = serverHost;

const ApiDashboardContext = React.createContext();

const ApiDashboardProvider = ({ children }) => {
  const [state, dispatch] = useReducer(apiDashboardReducer, initialState);

  const handleApiDashboardFilterChange = (value,action)=>{
    if(action.action === "select-option"){
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "remove-value"){
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_FILTER_CHANGE_CLEAR,
        payload: { [action.name]: value },
      });
    }

  }

  const handleAPIDashboardListChange = (value,action)=>{
    if(action.action === "select-option"){
      dispatch({
        type: HANDLE_LIST_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "remove-value"){
      dispatch({
        type: HANDLE_LIST_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }else if(action.action === "clear"){
      dispatch({
        type: HANDLE_LIST_FILTER_CHANGE_CLEAR,
        payload: { [action.name]: value },
      });
    }
  }


  const handleDashboardListQueryFiller = (query)=>{
    dispatch({
      type: HANDLE_FILTER_ALL,
      payload: query
    });
  }

  // const handleAPIDashboardQueryClear = ()=>{
  //    dispatch({
  //       type: HANDLE_FILTER_ALL_CLEAR
  //     });
  // }

  const handleChartVisible = (value)=>{
    dispatch({
      type: HANDLE_CHART_CONTROL,
      payload: { chartIsVisable: value }
    });
  }

  const handleChartVisibleClear = ()=>{
    dispatch({
      type: HANDLE_CHART_CONTROL_CLEAR,
      payload: { chartIsVisable: false }
    });

  }

  const handleApiDashboardQueryClear = ()=>{
     dispatch({
        type: HANDLE_FILTER_ALL_CLEAR
      });
  }
  const getProductsFilter = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_PRODUCTSFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        apiDashboardFilterAPI.getProductsFilter(), //change here from ediDashboard file
        { params: {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_PRODUCTS_FILTER,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {

      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response;

      dispatch({
        type: DISPLAY_PRODUCTSFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };
  const getAllNewRequestAPICount = async (query = {}) => {
    dispatch({
      type: DISPLAY_NEWREQUEST_COUNT_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getAllNewRequestCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWREQUEST_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_NEWREQUEST_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };

const getAllNewRequestAPIList = async (query={},range)=>{
  if (!query.Module) return;
    dispatch({
      type: DISPLAY_NEWREQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getAllNewRequestList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWREQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_NEWREQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllCompletedCount = async(query={})=>{
    dispatch({
      type: DISPLAY_COMPLETED_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getAllCompletedCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_COMPLETED_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_COMPLETED_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllCompletedList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_COMPLETED_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getAllCompletedList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_COMPLETED_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_COMPLETED_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllTATCount = async(query={})=>{
    dispatch({
      type: DISPLAY_TAT_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getAllTATCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TAT_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TAT_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllBackLogRequestCount = async(query={})=>{
    dispatch({
      type: DISPLAY_BACKLOG_REQUEST_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getAllBackLogRequestCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_REQUEST_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BACKLOG_REQUEST_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllBacklogAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_BACKLOG_REQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getAllBackLogList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_REQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BACKLOG_REQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getToBeStartedCount = async(query={})=>{
    dispatch({
      type: DISPLAY_TOBE_STARTED_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getToBeStartedCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOBE_STARTED_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOBE_STARTED_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllToBeStartedAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_TOBESTARTETD_REQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getAllToBeStartedList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOBESTARTETD_REQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOBESTARTETD_REQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getInProgressCount = async(query={})=>{
    dispatch({
      type: DISPLAY_IN_PROGRESS_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getInProgressCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_IN_PROGRESS_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_IN_PROGRESS_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllInProgressAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_INPROGRESS_REQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getInProgressList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_INPROGRESS_REQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_INPROGRESS_REQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getBlockedCount = async(query={})=>{
    dispatch({
      type: DISPLAY_BLOCKED_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getBlockedCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BLOCKED_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BLOCKED_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllBlockedAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_BLOCKED_REQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getBlockedList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BLOCKED_REQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BLOCKED_REQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }
  
    const getCancelledCount = async(query={})=>{
    dispatch({
      type: DISPLAY_CANCELLED_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getCancelledCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_CANCELLED_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_CANCELLED_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllCancelledAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_CANCELLED_REQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getCancelledList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_CANCELLED_REQUEST_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_CANCELLED_REQUEST_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }
  
  //TODO - end
  const getTotalDocumentCount = async(query={})=>{
    dispatch({
      type: DISPLAY_TOTAL_DOCUMENT_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getTotalDocumentCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOTAL_DOCUMENT_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOTAL_DOCUMENT_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getTotalCustomerCount = async(query={})=>{
        dispatch({
      type: DISPLAY_TOTAL_CUSTOMER_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getTotalCustomerCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOTAL_CUSTOMER_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOTAL_CUSTOMER_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllTotalCustomerAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getTotalCustomerLists(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getTotalEnrichmentPlatformCount = async(query={})=>{
        dispatch({
      type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardKPIApi.getTotalEnrichmentPlatformCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllTotalEnrichmentAPIList = async(query={},range)=>{
    if (!query.Module) return;
    dispatch({
      type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardListAPI.getTotalEnrichmentPlatformList(),
        { params: query || {}, crossdomain: true,headers:{range:range}}
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getAllNewRequestMonthlyWiseRequestCount = async(query={})=>{
    dispatch({
      type: DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllNewRequestMonthlyWiseRequestCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

   const getAllCompletedMonthlyWiseRequestCount = async(query={})=>{
    dispatch({
      type: DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllCompletedMonthlyWiseRequestCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getLoaByScopePIEChart = async(query={})=>{
    dispatch({
      type: DISPLAY_LOA_BY_SCOPE_PIE_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllLoaByScopeChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_LOA_BY_SCOPE_PIE_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_LOA_BY_SCOPE_PIE_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }
  const getEnrichmentByLayerPIEChart = async(query={})=>{
    dispatch({
      type: DISPLAY_ENRICHMENT_BY_LAYER_PIE_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllEnrichmentByLayerChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_ENRICHMENT_BY_LAYER_PIE_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_ENRICHMENT_BY_LAYER_PIE_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

     const getEnrichmentByTeamPIEChart = async(query={})=>{
    dispatch({
      type: DISPLAY_ENRICHMENT_BY_TEAM_PIE_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllEnrichmentByTeamChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_ENRICHMENT_BY_TEAM_PIE_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_ENRICHMENT_BY_TEAM_PIE_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getBackLogByProducts = async(query={})=>{
        dispatch({
      type: DISPLAY_BACKLOG_BY_PRODUCTS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllBackLogByProductsChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_BY_PRODUCTS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BACKLOG_BY_PRODUCTS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getBackLogOnboardingByProducts = async(query={})=>{
        dispatch({
      type: DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllBackLogOnboardingByProductStatusChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }

  const getBackLogEnrichmentPlatformChart = async(query={})=>{
        dispatch({
      type: DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        apiDashboardChartApi.getAllBacklogEnrichmentPlatformChart(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  }


  const contextValue = useMemo(()=>({
    ...state,
        getProductsFilter,
        getAllNewRequestAPICount,
        getAllNewRequestAPIList,
        getAllCompletedCount,
        getAllCompletedList,
        getAllTATCount,

        getAllBackLogRequestCount,
        getAllBacklogAPIList,
        getToBeStartedCount,
        getAllToBeStartedAPIList,
        getInProgressCount,
        getAllInProgressAPIList,
        getBlockedCount,
        getAllBlockedAPIList,
        getCancelledCount,
        getAllCancelledAPIList,
        getTotalDocumentCount,
        getTotalCustomerCount,
        getTotalEnrichmentPlatformCount,
        getAllTotalCustomerAPIList,
        getAllTotalEnrichmentAPIList,

        getAllNewRequestMonthlyWiseRequestCount,
        getAllCompletedMonthlyWiseRequestCount,

        handleApiDashboardFilterChange,
        handleApiDashboardQueryClear,

        getLoaByScopePIEChart,
        getEnrichmentByLayerPIEChart,
        getEnrichmentByTeamPIEChart,

        getBackLogByProducts,
        getBackLogOnboardingByProducts,
        getBackLogEnrichmentPlatformChart,
        handleChartVisible,
        handleChartVisibleClear,
        handleAPIDashboardListChange,
        handleDashboardListQueryFiller,
    }),[
        state,
        getProductsFilter,
        getAllNewRequestAPICount,
        getAllNewRequestAPIList,
        getAllCompletedCount,
        getAllCompletedList,
        getAllTATCount,
                
        getAllBackLogRequestCount,
        getAllBacklogAPIList,
        getToBeStartedCount,
        getAllToBeStartedAPIList,
        getInProgressCount,
        getAllInProgressAPIList,
        getBlockedCount,
        getAllBlockedAPIList,
        getCancelledCount,
        getAllCancelledAPIList,
        getTotalDocumentCount,
        getTotalCustomerCount,
        getTotalEnrichmentPlatformCount,
        getAllTotalCustomerAPIList,
        getAllTotalEnrichmentAPIList,

        getAllNewRequestMonthlyWiseRequestCount,
        getAllCompletedMonthlyWiseRequestCount,

        handleApiDashboardFilterChange,
        handleApiDashboardQueryClear,

        getLoaByScopePIEChart,
        getEnrichmentByLayerPIEChart,
        getEnrichmentByTeamPIEChart,

        getBackLogByProducts,
        getBackLogOnboardingByProducts,
        getBackLogEnrichmentPlatformChart,
        handleChartVisible,
        handleChartVisibleClear,
        handleAPIDashboardListChange,
        handleDashboardListQueryFiller,
    ])

  return (
    <ApiDashboardContext.Provider value={contextValue}>
      {children}
    </ApiDashboardContext.Provider>
  );
};

export const useApiDashboardContext = () => {
  return useContext(ApiDashboardContext);
};

export { ApiDashboardProvider };
