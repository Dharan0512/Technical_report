import React, { useContext, useMemo,useReducer } from "react";
import partnerReducer from "./partnerReducer"
import axios from "axios";
import { commonfilterListApi } from "../../api/common";
import { partnerFilterApi, partnersApi } from "../../api/partners/partners";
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
    HANDLE_FILTER_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR
} from "./partnerAction"
import serverHost from "../globalContext/appContext";
export const initialState = {
   isPartnerListLoading: false, 
   partnerDetailsList: [],
   projectsFilterQuery: {},
   partnerFilterSuggestionsList: [],
   categoryFilterSuggestionsList:[],
};

const localhostEnv = process.env.REACT_APP_API_URL;
// const localhost = "http://localhost:4000";
// const axiosInstance = axios.create({ baseURL: localhostEnv });

const axiosInstance = serverHost;
const PartnerContext = React.createContext();

const PartnerProvider = ({ children }) => {
    const [state, dispatch] = useReducer(partnerReducer, initialState);

  const displayAllParntersList = async (query = {}, range = "0-19") => {
    dispatch({
      type: GET_ALL_PARTNERS_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        partnersApi.getAllPartnerList(),
        { params: query || {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      console.log("context partners List", data.data, query, range);
     if(response.status){
       dispatch({
         type: GET_ALL_PARTNERS_LIST,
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
        type: GET_ALL_PARTNERS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  };

  // handleChange
  const handlePartnersChange = (action,value)=>{
    console.log("handleDashboardChange value:",value,action)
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
    }
  }

  // filter list
  const getPartnersFilterList = async (query={})=>{
        dispatch({
      type: GET_PARTNERS_FILTER_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        partnerFilterApi.getPartnerFilterListAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data.partners;
      console.log("context partners filter List", data.partners, query);
     if(response.status){
       dispatch({
         type: GET_PARTNERS_FILTER_LIST,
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
        type: GET_PARTNERS_FILTER_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

  //categoreisFilter list
  const getCategoriesFilterList = async (query={})=>{
        dispatch({
      type: GET_CATEGORIES_FILTER_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        partnerFilterApi.getCategoryFilterListAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
      console.log("context categoreis filter List", data, query);
     if(response.status){
       dispatch({
         type: GET_CATEGORIES_FILTER_LIST,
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
        type: GET_CATEGORIES_FILTER_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
      
    } 
  }

    const contextValue = useMemo(
        () => ({
        ...state,
        displayAllParntersList,
        getPartnersFilterList,
        getCategoriesFilterList,
        handlePartnersChange,
    }),
    [
        state,
        displayAllParntersList,
        getPartnersFilterList,
        getCategoriesFilterList,
        handlePartnersChange,
    ])
    return(
        <PartnerContext.Provider value={contextValue}>
            {children}
        </PartnerContext.Provider>
    )
}

export const usePartnerContext = ()=>{
    return useContext(PartnerContext);
}

export { PartnerProvider }