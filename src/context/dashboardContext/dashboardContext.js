//dashboardContext.js

import React, { useContext, useReducer, useMemo } from "react";
import axios from "axios";
// DASHBOARD API endpoints
import {
  DISPLAY_BACKLOG_LIST_BEGIN,
  DISPLAY_BACKLOG_LIST,
  DISPLAY_BACKLOG_LIST_ERROR,

  DISPLAY_TOBESTARTED_LIST_BEGIN,
  DISPLAY_TOBESTARTED_LIST,
  DISPLAY_TOBESTARTED_LIST_ERROR,

  DISPLAY_INPROGRESS_LIST_BEGIN,
  DISPLAY_INPROGRESS_LIST,
  DISPLAY_INPROGRESS_LIST_ERROR,
  
  DISPLAY_BACKLOG_COUNT,
  DISPLAY_BACKLOG_COUNT_BEGIN,
  DISPLAY_BACKLOG_COUNT_ERROR,

  DISPLAY_TOBESTARTED_COUNT,
  DISPLAY_TOBESTARTED_BEGIN,
  DISPLAY_TOBESTARTED_ERROR,

  DISPLAY_INPROGRESS_COUNT,
  DISPLAY_INPROGRESS_BEGIN,
  DISPLAY_INPROGRESS_ERROR,

  DISPLAY_BLOCKED_COUNT,
  DISPLAY_BLOCKED_BEGIN,
  DISPLAY_BLOCKED_ERROR,

  DISPLAY_CANCELLED_COUNT,
  DISPLAY_CANCELLED_BEGIN,
  DISPLAY_CANCELLED_ERROR,

  DISPLAY_NOUPDATE_BEGIN,
  DISPLAY_NOUPDATE_COUNT,
  DISPLAY_NOUPDATE_ERROR,

  DISPLAY_NEWREQUESTS_BEGIN,
  DISPLAY_NEWREQUESTS_COUNT,
  DISPLAY_NEWREQUESTS_ERROR,

  DISPLAY_UPCOMINGDELIVERIES_BEGIN,
  DISPLAY_UPCOMINGDELIVERIES_COUNT,
  DISPLAY_UPCOMINGDELIVERIES_ERROR,

  DISPLAY_DEPLOYEDPROJECTS_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_COUNT,
  DISPLAY_DEPLOYEDPROJECTS_ERROR,

  DISPLAY_BYPRODUCT_BEGIN,
  DISPLAY_BYPRODUCT_CHART,
  DISPLAY_BYPRODUCT_ERROR,

  DISPLAY_BYMILESTONE_BEGIN,
  DISPLAY_BYMILESTONE_CHART,
  DISPLAY_BYMILESTONE_ERROR,

  DISPLAY_NEWPROJECTS_BEGIN,
  DISPLAY_NEWPROJECTS_CHART,
  DISPLAY_NEWPROJECTS_ERROR,

  DISPLAY_DEPLOYEDCHART_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_CHART,
  DISPLAY_DEPLOYEDCHART_ERROR,

  DISPLAY_DEPLOYEDLIST_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_LIST,
  DISPLAY_DEPLOYEDLIST_ERROR,

  DISPLAY_UPCOMINGLIST_BEGIN,
  DISPLAY_UPCOMINGDELIVERY_LIST,
  DISPLAY_UPCOMINGLIST_ERROR,

  DISPLAY_PRODUCTSFILTER_BEGIN,
  DISPLAY_PRODUCTS_FILTER,
  DISPLAY_PRODUCTSFILTER_ERROR,

  DISPLAY_TEAMSFILTER_BEGIN,
  DISPLAY_TEAMS_FILTER,
  DISPLAY_TEAMSFILTER_ERROR,

  DISPLAY_TYPEFILTER_BEGIN,
  DISPLAY_TYPE_FILTER,
  DISPLAY_TYPEFILTER_ERROR,

  DISPLAY_CHANNELFILTER_BEGIN,
  DISPLAY_CHANNEL_FILTER,
  DISPLAY_CHANNELFILTER_ERROR,
  
  DISPLAY_SEGMENTFILTER_BEGIN,
  DISPLAY_SEGMENT_FILTER,
  DISPLAY_SEGMENTFILTER_ERROR,

  DISPLAY_CATEGORYFILTER_BEGIN,
  DISPLAY_CATEGORY_FILTER,
  DISPLAY_CATEGORYFILTER_ERROR,
  
  HANDLE_FILTER_CHANGE,
  HANDLE_FILTER_CHANGE_CLEAR,
  HANDLE_FILTER_ALL_CLEAR,

  HANDLE_LIST_FILTER_CHANGE,
  HANDLE_LIST_FILTER_CHANGE_CLEAR,
  HANDLE_LIST_FILTER_ALL_CLEAR,
  HANDLE_FILTER_ALL,
  

  DISPLAY_INUAT_BEGIN,
  DISPLAY_INUAT_SUCCESS,
  DISPLAY_INUAT_ERROR,

  DISPLAY_BLOCKED_LIST_BEGIN,
  DISPLAY_BLOCKED_LIST,
  DISPLAY_BLOCKED_LIST_ERROR,

  DISPLAY_INUAT_LIST_BEGIN,
  DISPLAY_INUAT_LIST,
  DISPLAY_INUAT_LIST_ERROR,

  DISPLAY_CANCELLED_LIST_BEGIN,
  DISPLAY_CANCELLED_LIST,
  DISPLAY_CANCELLED_LIST_ERROR,
  DISPLAY_NEWREQUEST_LIST_BEGIN,
  DISPLAY_NEWREQUEST_LIST,
  DISPLAY_NEWREQUEST_LIST_ERROR,

  DISPLAY_UPCOMINGDELIVERIES_LIST_BEGIN,
  DISPLAY_UPCOMINGDELIVERIES_LIST,
  DISPLAY_UPCOMINGDELIVERIES_LIST_ERROR,

  DISPLAY_DEPLOYEDPROJECTS_LIST_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_LIST_SUCCESS,
  DISPLAY_DEPLOYEDPROJECTS_LIST_ERROR,
  ERR_NETWORK,
  ERR_NETWORK_SHOW,
} from "./dashboardAction.js"

import dashboardReducer from "./dashboardReducer.js";
import { ediDashboardColumnChartApi, ediDashboardKPIApi, ediDashboardLineChartApi, ediDashboardListApi, ediDashboardFilterApi, ediDashboardProjectListApi } from "../../api/ediDashboard/index.js";

import { dashboardServerHost } from "../globalContext/appContext.js";

export const initialState = {
  // main usage for headers,filter columns, edited context reducer
  //keep adding variables for each api
  triggerPageNotFound: false,
  backLogCount: {},
  toBeStartedCount: {},
  inProgressCount: {},
  blockedCount: {},
  cancelledCount: {},
  noUpdateCount: {},
  newRequestCount: {},
  upcomingDeliveryCount: {},
  deployedProjectsCount: {},
  byProductChartX: [],
  byProductChartY: [],
  byMilestoneChartX: [],
  byMilestoneChartY: [],
  newProjectsChartX: [],
  newProjectsChartY: [],
  deployedChartX: [],
  deployedChartY: [],
  deployedDashboardList:[],
  deployedDashboardListCount: 0,
  upcommingDeliveriesList:[],
  upcommingDeliveriesListCount: 0,
  upCommingListLoading: false,
  deployedListLoading: false,
  D_PROJECTID: {},
  D_TYPE: {},
  D_PRODUCT: {},
  D_PARTNER: {},
  D_PLATFORM: {},
  D_MILESTONE: {},
  D_STATUS:{},
  D_GOLIVEDATE: {},
  U_PROJECTID: {},
  U_TYPE: {},
  U_PRODUCT: {},
  U_PARTNER: {},
  U_PLATFORM: {},
  U_MILESTONE: {},
  U_STATUS:{},
  U_GOLIVEDATE: {},
  productsFilterEDI: [],
  teamsFilter: [],
  typeFilter: [],
  channelFilter: [],
  segmentFilter: [],
  categoryFilter: [],
  KPIBoxLoding: false,
  // error
  showAlert: false,
  setColor: "",
  // query
  dashboardFilterQuery: {},
  // loader list
  KPIBoxBackLogLoading: false,
  toBeStartedLoader: false,
  inProgressLoader: false,
  blockedLoader: false,
  cancelledLoader: false,
  noUpdateLoader: false,
  newRequestLoader: false,
  upcomingDeliveryLoader: false,
  deployedProjectsLoader: false,
  deployedChartLoading: false,
  newProjectsChartLoading: false,
  inUATLoader: false,
  inUATCount: {},
  // dashboard project list loader & array data
  // backlog project list
  isDashboardListLoading: false,
  getDashboardListData:[],
  getDashboardListDataCount: 0,
  //dashboard tobe started loading
  isDashboardToBeStartedListLoading: false,
  getDashboadToBeStartedListData: [],
  getDashboardToBeStartedListDataCount: 0,
  dashboardListFilterQuery:{}
};

const localhost = "http://localhost:4000";
const localhostEnv = process.env.REACT_APP_API_URL;
const REACT_APP_API_URL = "http://10.30.99.160:4000/api";
// const axiosInstance = axios.create({ baseURL: localhostEnv});
const axiosInstance = dashboardServerHost;

const DashboardContext = React.createContext();

const DashboardProvider = ({ children }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

//  handleChange filter
  const handleDashboardChange = (value,action)=>{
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
  const handleDashboardListChange = (value,action)=>{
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

  const handleDashboardQueryFiller = (query)=>{
    dispatch({
      type: HANDLE_FILTER_ALL,
      payload: query
    });
  }

  const handleDashboardQueryClear = ()=>{
     dispatch({
        type: HANDLE_FILTER_ALL_CLEAR
      });
  }

  // const handleDashboardChangeClear = (action)=>{
  //   dispatch({
  //     type: DISPLAY_TOBESTARTED_BEGIN,
  //     payload: { ...state },
  //   });
  // }





  //replicate this bit as required
  const getAllBacklogCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_BACKLOG_COUNT_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardKPIApi.getAllBacklogCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_COUNT,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_BACKLOG_COUNT_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllToBeStartedCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_TOBESTARTED_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardKPIApi.getAllToBeStartedCount(),
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOBESTARTED_COUNT,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_TOBESTARTED_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllInProgressCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_INPROGRESS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllInProgressCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_INPROGRESS_COUNT,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_INPROGRESS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllBlockedCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_BLOCKED_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllBlockedCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BLOCKED_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_BLOCKED_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllCancelledCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_CANCELLED_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllCancelledCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_CANCELLED_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_CANCELLED_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllNoUpdateCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_NOUPDATE_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllNoUpdateCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NOUPDATE_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_NOUPDATE_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  
  const getAllNewRequestCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_NEWREQUESTS_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllNewRequestCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWREQUESTS_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_NEWREQUESTS_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllInUATCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_INUAT_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllUATCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      ).catch(err => {
        if(axios.isCancel(err)){
          console.log("Request cancelled:", err.message);
        }else{
          console.log("other error:", err);
        }
      });
      let data = response.data;
      dispatch({
        type: DISPLAY_INUAT_SUCCESS,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_INUAT_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllUpcomingDeliveriesCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_UPCOMINGDELIVERIES_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllUpcomingDeliveriesCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_UPCOMINGDELIVERIES_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_UPCOMINGDELIVERIES_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllDeployedCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_DEPLOYEDPROJECTS_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardKPIApi.getAllDeployedCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_COUNT,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };
// charts
  const getBacklogProductWiseCount = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_BYPRODUCT_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardColumnChartApi.getBacklogProductWiseCount(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BYPRODUCT_CHART,//change here 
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
        type: DISPLAY_BYPRODUCT_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getBacklogMilestoneWise = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_BYMILESTONE_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardColumnChartApi.getBacklogMilestoneWise(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BYMILESTONE_CHART,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_BYMILESTONE_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getNewProjectsMonthWise = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_NEWPROJECTS_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardLineChartApi.getNewProjectsMonthWise(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWPROJECTS_CHART,//change here 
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
          type: DISPLAY_NEWPROJECTS_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };


  const getDeployedProjectsMonthWise = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_DEPLOYEDCHART_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardLineChartApi.getDeployedProjectsMonthWise(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_CHART,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDCHART_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getDeployedProjectsList = async (query = {}, range = "0-49") => {
    dispatch({
      type: DISPLAY_DEPLOYEDLIST_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardListApi.getDeployedProjectsList(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_LIST,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDLIST_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getUpcomingDeliveriesList = async (query = {}, range = "0-49") => {
    dispatch({
      type: DISPLAY_UPCOMINGLIST_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardListApi.getUpcomingDeliveriesList(), //change here from ediDashboard file
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_UPCOMINGDELIVERY_LIST,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
       if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_UPCOMINGLIST_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }


  };

  const getProductsFilterEDI = async (query = {}, range = "0-19") => {
    dispatch({
      type: DISPLAY_PRODUCTSFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getProductsFilter(), //change here from ediDashboard file
        { params: {IsEDI:"Y"}, crossdomain: true }
      );
      let products = response.data;
      const data = products.filter(obj => obj.hasOwnProperty('parentId')) 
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

const getTeamsFilter = async () => {
    
    dispatch({
      type: DISPLAY_TEAMSFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getTeamsFilter(), //change here from ediDashboard file
      );
      let data = response.data;
      
      dispatch({
        type: DISPLAY_TEAMS_FILTER,//change here 
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
      }else{
      const errorMsg = error.response;

      dispatch({
        type: DISPLAY_TEAMSFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

const getTypeFilter = async () => {
    
    dispatch({
      type: DISPLAY_TYPEFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getTypeFilter(), //change here from ediDashboard file
      );
      let data = response.data;
      
      dispatch({
        type: DISPLAY_TYPE_FILTER,//change here 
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
        type: DISPLAY_TYPEFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

const getChannelFilter = async () => {
    
    dispatch({
      type: DISPLAY_CHANNELFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getChannelFilter(), //change here from ediDashboard file
      );
      let data = response.data;
      
      dispatch({
        type: DISPLAY_CHANNEL_FILTER,//change here 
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
        type: DISPLAY_CHANNELFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

const getSegmentFilter = async () => {
    
    dispatch({
      type: DISPLAY_SEGMENTFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getSegmentFilter(), //change here from ediDashboard file
      );
      let data = response.data;
      
      dispatch({
        type: DISPLAY_SEGMENT_FILTER,//change here 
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
        type: DISPLAY_SEGMENTFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getCategoryFilter = async () => {
    
    dispatch({
      type: DISPLAY_CATEGORYFILTER_BEGIN,//change here 
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        ediDashboardFilterApi.getCategoryFilter(), //change here from ediDashboard file
      );
      let data = response.data;
      
      dispatch({
        type: DISPLAY_CATEGORY_FILTER,//change here 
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
        type: DISPLAY_CATEGORYFILTER_ERROR,//change here 
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllBacklogList = async (query = {}, range = "0-24") => {
    dispatch({
      type: DISPLAY_BACKLOG_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllBacklogList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BACKLOG_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_BACKLOG_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  };

  const getAllToBeStartedList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_TOBESTARTED_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllToBeStartedList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_TOBESTARTED_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_TOBESTARTED_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllInProgressList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_INPROGRESS_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllInProgressList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_INPROGRESS_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_INPROGRESS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllBlockedList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_BLOCKED_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllBlockedList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_BLOCKED_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_BLOCKED_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllInUATList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_INUAT_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllUATList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_INUAT_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_INUAT_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllCancelledList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_CANCELLED_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllCancelledList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_CANCELLED_LIST,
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
        type: DISPLAY_CANCELLED_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllNoUpdateList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_CANCELLED_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllNoUpdateList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_CANCELLED_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_CANCELLED_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const getAllNewRequestList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_NEWREQUEST_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllNewRequestList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_NEWREQUEST_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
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

  const getAllUpComingDeliveriesList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_UPCOMINGDELIVERIES_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        ediDashboardProjectListApi.getAllUpcomingDeliveriesList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_UPCOMINGDELIVERIES_LIST,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_UPCOMINGDELIVERIES_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }
  const getAllDeployedProjectsList = async(query = {}, range = "0-25") => {
    dispatch({
      type: DISPLAY_DEPLOYEDPROJECTS_LIST_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        ediDashboardProjectListApi.getAllDeployedProjectsList(),
        { params: query || {}, crossdomain: true, headers:{range:range} }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_LIST_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      // console.error("Error fetching enrichment request:", error);
        if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      const errorMsg = error.response.data;
      dispatch({
        type: DISPLAY_DEPLOYEDPROJECTS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
    }
  }

  const contextValue = useMemo(
    () => ({
      ...state,
      getAllBacklogList,
      getAllInProgressList,
      getAllToBeStartedList,
      getAllBlockedList,
      getAllInUATList,
      getAllCancelledList,
      getAllNoUpdateList,
      getAllNewRequestList,
      getAllUpComingDeliveriesList,
      getAllDeployedProjectsList,
      //update here
      getAllBacklogCount,
      getAllToBeStartedCount,
      getAllInProgressCount,
      getAllBlockedCount,
      getAllCancelledCount,
      getAllNoUpdateCount,
      getAllNewRequestCount,
      getAllInUATCount,
      getAllUpcomingDeliveriesCount,
      getAllDeployedCount,
      getBacklogProductWiseCount,
      getBacklogMilestoneWise,
      getNewProjectsMonthWise,
      getDeployedProjectsMonthWise,
      getDeployedProjectsList,
      getUpcomingDeliveriesList,
      getProductsFilterEDI,
      getTeamsFilter,
      getTypeFilter,
      getChannelFilter,
      getSegmentFilter,
      getCategoryFilter,
      handleDashboardChange,
      handleDashboardQueryClear,
      handleDashboardListChange,
      handleDashboardQueryFiller
    }),
    [
      state,
      getAllBacklogList,
      getAllToBeStartedList,
      getAllInProgressList,
      getAllBlockedList,
      getAllInUATList,
      getAllCancelledList,
      getAllNoUpdateList,
      getAllNewRequestList,
      getAllUpComingDeliveriesList,
      getAllDeployedProjectsList,
      //update here
      getAllBacklogCount,
      getAllToBeStartedCount,
      getAllInProgressCount,
      getAllBlockedCount,
      getAllCancelledCount,
      getAllNoUpdateCount,
      getAllNewRequestCount,
      getAllInUATCount,
      getAllUpcomingDeliveriesCount,
      getAllDeployedCount,
      getBacklogProductWiseCount,
      getBacklogMilestoneWise,
      getNewProjectsMonthWise,
      getDeployedProjectsMonthWise,

      getDeployedProjectsList,
      getUpcomingDeliveriesList,

      getProductsFilterEDI,
      getTeamsFilter,
      getTypeFilter,
      getChannelFilter,
      getSegmentFilter,
      getCategoryFilter,
      handleDashboardChange,
      handleDashboardQueryClear,
      handleDashboardListChange,
      handleDashboardQueryFiller,
    ]
  );
  return (

    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  return useContext(DashboardContext);
};

export { DashboardProvider };