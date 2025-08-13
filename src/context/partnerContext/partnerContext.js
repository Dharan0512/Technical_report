import React, { useContext, useMemo,useReducer } from "react";
import partnerReducer from "./partnerReducer"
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
    HANDLE_INPUT_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR,
    GET_SEGMENT_FILTER_BEGIN,
    GET_SEGMENT_FILTER_LIST,
    GET_SEGMENT_FILTER_ERROR,
    CREATE_NEW_PARTNER_BEGIN,
    CREATE_NEW_PARTNER_SUCCESS,
    CREATE_NEW_PARTNER_ERROR,
    CREATE_NEW_PARTNER_MANUAL_BEGIN,
    CREATE_NEW_PARTNER_MANUAL_SUCCESS,
    CREATE_NEW_PARTNER_MANUAL_ERROR,
    GET_PARTNER_FILTER_OPTIONS_BEGIN,
    GET_PARTNER_FILTER_OPTIONS_ERROR,
    GET_PARTNER_FILTER_OPTIONS_SUCCESS,
    CLEAR_PARTNERS_LIST,
    HANDLE_ALERT,
    ERR_NETWORK,
    ERR_NETWORK_CLEAR,
    ERR_NETWORK_SHOW,

    GET_LOI_FILTER_BEGIN,
    GET_LOI_FILTER_ERROR,
    GET_LOI_FILTER_SUCCESS,
} from "./partnerAction"
import serverHost from "../globalContext/appContext";
import { getUserId } from "../../components/Common/utils/localStorage";
import { useProjectContext } from "../projectContext/projectContext";
import { errorNotify, successNotify } from "../../helpers/notifyMessage";
export const initialState = {
  triggerPageNotFound: false,
   isPartnerListLoading: false, 
   isSuggestionListLoading: false,
   partnerDetailsList: [],
   projectsFilterQuery: {},
   partnerFilterSuggestionsList: [],
   partnerAutoSuggestionList: {},
   categoryFilterSuggestionsList:[],
   segmentFilterSuggestionsList:[],
   levelOfInfluenceSuggestionsList:[],
   partnerCreationForm:{},
  //  error handling
    showAlert: false,
    alertMsg: [],
    setColor: "",
};

// const localhostEnv = process.env.REACT_APP_API_URL;
// const localhost = "http://localhost:4000";
// const axiosInstance = axios.create({ baseURL: localhostEnv });
const axiosInstance = serverHost;

const PartnerContext = React.createContext();

const PartnerProvider = ({ children }) => {
  const [state, dispatch] = useReducer(partnerReducer, initialState);

  const {projectListSearchFilterOption} = useProjectContext();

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
      if(!error.response){
        dispatch({type: ERR_NETWORK})
        setTimeout(()=>{
          dispatch({type: ERR_NETWORK_CLEAR})
        },5000)
      }else{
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
    } 
  };


  const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };

  // handleChange for filter
  const handlePartnersChange = (action,value)=>{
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

  // filter list
  const getPartnersFilterList = async (query={})=>{
        dispatch({
      type: GET_PARTNERS_FILTER_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        partnerFilterApi.getPartnerFilterListAPI(),
        { params: {"WithPartnerCode":"N",...query} || {"WithPartnerCode":"N"}, crossdomain: true,range:"0-99"}
      );
      let data = response.data.partners;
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
            if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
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
            if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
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
  }

    //segmentFilter list
  const getSegmentFilterList = async (query={})=>{
        dispatch({
      type: GET_SEGMENT_FILTER_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        partnerFilterApi.getSegmentFilterListAPI(),
        { params: query || {}, crossdomain: true}
      );
      let data = response.data;
     if(response.status){
       dispatch({
         type: GET_SEGMENT_FILTER_LIST,
         payload:{
           ...state,
           data
          }
        })
      } 
    } catch (error) {
           if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{ // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_SEGMENT_FILTER_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    } 
    } 
  }

  const getLevelOfInfluenceFilterList = async(query,range="0-49")=>{
    dispatch({ type: GET_LOI_FILTER_BEGIN,payload:{
      ...state,
      filterKey: query?.filterKey,
    } });
     try {
      const response = await axiosInstance.get(
        partnerFilterApi.getLOIFilterListAPI(),
        { params: {userId: getUserId(),filterKey:"LEVELOFINFLUENCE",inputValue:""} || {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: GET_LOI_FILTER_SUCCESS,
        payload: {
          ...state,
          data,
          filterKey: query?.filterKey
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_LOI_FILTER_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
}

  //create new Partner

  const createNewPartner = async(body,onClose)=>{
    dispatch({
      type: CREATE_NEW_PARTNER_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.post(
        partnersApi.createNewPartnerAPI(),
        body 
      );
      let data = response.data;
     if(response.status === 201 || response.status === 206){
       dispatch({
         type: CREATE_NEW_PARTNER_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
        projectListSearchFilterOption({ inputValue: "", filterKey: "partnerId" });
        onClose()
        successNotify(data?.message)
        setTimeout(()=>{
          handleShowAlert()
        },2000)
      }
  }catch(error){
          if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
    const errorMsg = error.response.data;
    dispatch({
      type: CREATE_NEW_PARTNER_ERROR,
      payload: {
        ...state,
        errorMsg,
      },
    });
    errorNotify(errorMsg[0])
    setTimeout(()=>{
      handleShowAlert()
    },2000)
  }
}
}

const createNewPartnerManual = async(body,onClose)=>{
    dispatch({
      type: CREATE_NEW_PARTNER_MANUAL_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.post(
        partnersApi.createNewPartnerManualAPI(),
        body 
      );
      let data = response.data;
     if(response.status === 201 || response.status === 206){
       dispatch({
         type: CREATE_NEW_PARTNER_MANUAL_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
        successNotify(data?.message)
        projectListSearchFilterOption({ inputValue: "", filterKey: "partnerId" });
        onClose()
        setTimeout(()=>{
          handleShowAlert()
        },2000)
      }
  }catch(error){
          if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
    const errorMsg = error.response.data;
    dispatch({
      type: CREATE_NEW_PARTNER_MANUAL_ERROR,
      payload: {
        ...state,
        errorMsg,
      },
    });
    errorNotify(errorMsg[0])
    setTimeout(()=>{
      handleShowAlert()
    },2000)
  }
}
}
  const getParterSuggestionCreateForm = async(query={})=>{
      dispatch({
      type: GET_PARTNER_FILTER_OPTIONS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        partnersApi.getParterSuggestionCreateFormAPI(),{params:query}
      );
      let data = response.data.partners;
       dispatch({
         type: GET_PARTNER_FILTER_OPTIONS_SUCCESS,
         payload:{
           ...state,
           data
          }
        })
    setTimeout(()=>{
      handleShowAlert()
    },2000)
  }catch(error){
          if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
    const errorMsg = error.response.data;
    dispatch({
      type: GET_PARTNER_FILTER_OPTIONS_ERROR,
      payload: {
        ...state,
        errorMsg,
      },
    });
    setTimeout(()=>{
      handleShowAlert()
    },2000)
  }
}
}

  const clearPartnerList = (action,value)=>{
    dispatch({
    type: CLEAR_PARTNERS_LIST,
    payload: {key: action,value: value},
    })
}


const contextValue = useMemo(
        () => ({
        ...state,
        displayAllParntersList,
        getPartnersFilterList,
        getCategoriesFilterList,
        handlePartnersChange,
        getSegmentFilterList,
        createNewPartner,
        createNewPartnerManual,
        getParterSuggestionCreateForm,
        clearPartnerList,

        getLevelOfInfluenceFilterList,
    }),
    [
        state,
        displayAllParntersList,
        getPartnersFilterList,
        getCategoriesFilterList,
        handlePartnersChange,
        getSegmentFilterList,
        createNewPartner,
        createNewPartnerManual,
        getParterSuggestionCreateForm,
        clearPartnerList,

        getLevelOfInfluenceFilterList,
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