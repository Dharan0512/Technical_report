import React, { useContext, useMemo,useReducer } from "react";
import partnerReducer from "./partnerReducer"
import axios from "axios";
import { commonfilterListApi } from "../../api/common";
import { partnersApi } from "../../api/partners/partners";
import {
    GET_ALL_PARTNERS_LIST_BEGIN,
    GET_ALL_PARTNERS_LIST,
    GET_ALL_PARTNERS_LIST_ERROR
} from "./partnerAction"
export const initialState = {
   isPartnerListLoading: false, 
   partnerDetailsList: [],
};

// const localhostEnv = process.env.REACT_APP_API_URL;
const localhost = "http://localhost:4000";
const axiosInstance = axios.create({ baseURL: localhost });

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

    const contextValue = useMemo(
        () => ({
        ...state,
        displayAllParntersList,
    }),
    [
        state,
        displayAllParntersList,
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