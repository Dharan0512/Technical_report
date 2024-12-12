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

   ERR_NETWORK,
   ERR_NETWORK_CLEAR,
   ERR_NETWORK_SHOW,

   HANDLE_ALERT,
} from "./onBoardingAction"

import serverHost from "../globalContext/appContext";
import onBoardingReducer from "./onBoardingReducer";
import { onboardingApi,onboardingFilterApi } from "../../api/onboarding";
import { commonfilterListApi } from "../../api/common";
export const initialState = {
    showAlert: false,
    alertMsg: [],
    setColor: "",

    onboardingFilterQuery: {},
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

    // equivallents cockpit data
    cockpitPartnerDetailsLoading: false,
    cockpitPartnerDetailsPRODList:[],
    cockpitPartnerDetailsUATList:[],
    cockpitPartnerDetailsListCount: 0,

    isOnboardingProductsListLoading: false,
    onboardingProductsList: [],

    isOnboardingProductsPackageListLoading: true,
    onboardingPackageList: [], 

    isNewOnboardingRequestLoading: false,
    newOnboardingRequestId: null,

};

const axiosInstance = serverHost;

const OnBoardingContext = React.createContext();

const OnBoardingProvider = ({ children }) => {

    const [state, dispatch] = useReducer(onBoardingReducer, initialState);

   const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };

    const handleOnboardingQueryChange = (action,value)=>{
    console.log("handlePartnerChange value:",value,action)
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
        console.log("onboarding viewer", query, range);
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
            console.log("response enrichment", data.data, query, range);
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
      console.log("context categoreis filter List", data, query);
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
      console.log("context categoreis filter List", data, query);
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
      console.log("context onboarding package List", data, query);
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
      console.log("context onboarding products List", data, query);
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
      console.log("context categoreis filter List", data, query);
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
      console.log("context categoreis filter List", data, query);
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
    console.log("getPartnerDetailsFromCockpit",query,range)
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
      console.log("context categoreis filter List", data, query);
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
      //    dispatch
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });

        // setTimeout(() => {
        //   dispatch({
        //     type: CREATE_NEW_ENRICHMENT_REQ_DONE,
        //     payload: {
        //       ...state,
        //     },
        //   });
        //   handleShowAlert();
        // }, 2000);
      }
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
      handleShowAlert();
    }
    }
  };

    
    const contextValue = useMemo(()=>({
        ...state,
        handleOnboardingQueryChange,
        displayAllOnboardingRequest,
        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        getPartnerDetailsFromCockpit,
        getOnboardingProducts,
        getOnboardingPackageList,
        
        createNewOnboardingRequest,
    }),[
        state,
        handleOnboardingQueryChange,
        displayAllOnboardingRequest,
        getCountryFilterList,
        getEcomROFilterList,
        getOnboardingStatusFilterList,
        getOnboardingPartnersFilterList,
        getOnboardingPartnersTypeFilterList,

        getPartnerDetailsFromCockpit,
        getOnboardingProducts,
        getOnboardingPackageList,

        createNewOnboardingRequest,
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