import React, { useContext, useReducer, useMemo } from "react";
import {
    DISPLAY_ALL_PROJECT_DETAILS_BEGIN,
    DISPLAY_ALL_PROJECT_DETAILS,
    DISPLAY_ALL_PROJECT_DETAILS_ERROR,

    HANDLE_PROJECT_FILTER,
    HANDLE_PROJECT_FILTER_CLEAR,

    HANDLE_FILTER_CHANGE,
    HANDLE_INPUT_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR,

    GET_PROJECTLIST_OPTION_BEGIN,
    GET_PROJECTLIST_OPTION,
    GET_PROJECTLIST_OPTION_ERROR,
    

    ERR_NETWORK,
    ERR_NETWORK_CLEAR,
    ERR_NETWORK_SHOW,

    HANDLE_ALERT,

    GET_PROJECT_STATUS_DETAILS_BEGIN,
    GET_PROJECT_STATUS_DETAILS_SUCCESS,
    GET_PROJECT_STATUS_DETAILS_ERROR,
  
    DISPLAY_ALL_PROJECT_LIST_DETAILS_SUCCESS,
    DISPLAY_ALL_PROJECT_LIST_DETAILS_BEGIN,
    DISPLAY_ALL_PROJECT_LIST_DETAILS_ERROR,

    DISPLAY_CUSTOM_COLUMNS_LIST_BEGIN,
    DISPLAY_CUSTOM_COLUMNS_LIST_SUCCESS,
    DISPLAY_CUSTOM_COLUMNS_LIST_ERROR,

    UPDATE_CUSTOM_COLUMNS_LIST_BEGIN,
    UPDATE_CUSTOM_COLUMNS_LIST_SUCCESS,
    UPDATE_CUSTOM_COLUMNS_LIST_ERROR,

    DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
    DISPLAY_PROJECT_LIST_DETAILS_SUCCESS,
    DISPLAY_PROJECT_LIST_DETAILS_ERROR,

    GET_PROJECTLIST_SEARCH_OPTION_ERROR,
    GET_PROJECTLIST_SEARCH_OPTION_SUCCESS,
    GET_PROJECTLIST_SEARCH_OPTION_BEGIN,

    CREATE_NEW_PROJECTS_REQUEST_BEGIN,
CREATE_NEW_PROJECTS_REQUEST_ERROR,
CREATE_NEW_PROJECTS_REQUEST_SUCCESS,

} from "./projectAction";
import projectReducer from "./projectReducer";
import { projectApi } from "../../api/project";
import { projectListFilterApi } from "../../api/common/index";
import serverHost from "../globalContext/appContext";
import { projectListApi } from "../../api/common/common";
import { getProjectListRole, getUserId } from "../../components/Common/utils/localStorage";

// initial state
export const initialState = {
    showAlert: false,
    alertMsg: [],
    setColor: "",
    triggerPageNotFound:false,
    isListLoading: false,
    dataList: [],
    dataListCount: 0,
    isProjectListLoading: false,
    // filter list option
    teamListOptions: [],
    geoScopeListOptions:[],
    segmentListOptions: [],
    projectProductsFilterList:[],
    projectStatusFilterList:[],
    projectFilterMilestone:[],
    projectFilterTags:[],
    channelTypeOptionList:[],
    messageListOptions: [],

    projectFilterType: [],
    projetFilterPrioritesList: [],
    projectStatusFilterList: [],
    projectRegionFilterList: [],
    projectChannelFilterList: [],
    cateogryListOptions:[],
    weatherListOptions:[],
    integrationTypeListOptions:[],
    //platform //partner
    // filter gant query
    projectListQuery: {},
    // project filter list query
    projectListColumnQuery:getProjectListRole() || {},
    // status details
    isProjectStatusLoading: false,
    productStatusDetails: [], 
    // list details
    projectsViewSelection: "",
    projectsColumnList: [],
    projectsTableDataList: [],
    isProjectListLoading: false,

    // custom column
    isCustomColumnLoading: false,
    customColumnListDetails: [],
    projectsCount: 0,
    isCustomColumnOpen: false,
    totalProjectsCount: 0,

    TrackListOption:[],
    TrackLoading:false,



    // PROJECTIDListOption:[],projectProductsNestedFilterList:[],TrackListOption:[],UOCODEListOption:[],PARTNERCODEListOption:[],PARTNERTYPEListOption:[],
}

// const localhost = "http://localhost:4000";
// const localhostEnv = process.env.REACT_APP_API_URL;
// const REACT_APP_API_URL = "http://10.30.99.160:4000/api";
// const axiosInstance = axios.create({ baseURL: localhostEnv });
const axiosInstance = serverHost;

const ProjectContext = React.createContext();

const ProjectProvider = ({children})=>{
    const [state, dispatch] = useReducer(projectReducer, initialState);

    // handle filter request change 
    const handleFilterQuery = ({ value, type }) => {
        if (value !== "" && value !== "-") {
          dispatch({
            type: HANDLE_PROJECT_FILTER,
            payload: { ...state, type, value },
          });
        } else {
          dispatch({
            type: HANDLE_PROJECT_FILTER_CLEAR,
            payload: { ...state, type, value },
          });
    }
  }

  const handleProjectListQueryChange = (action,value)=>{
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
    }else if(action.action === "deselect-option"){
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    }
    else if(action.action === "input-change"){
      dispatch({
        type: HANDLE_INPUT_CHANGE,
        payload: { [action.name]: value },
      });
    }
  }

     const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };


  /*
    project list filters
    
  */
 
  const projectListFilterOption = async (query={}) => {
    dispatch({ type: GET_PROJECTLIST_OPTION_BEGIN });

    try {
      // const projectType = await axios.get(roadmapProjectListApi.optionProjectType(localhost));
      // const projectPriorities = await axios.get(roadmapProjectListApi.optionProjectPriorities(localhost))
      // const projectProducts = await axios.get(roadmapProjectListApi.optionProjectProducts(localhost))
      // const projectChannel = await axios.get(roadmapProjectListApi.optionProjectChannel(localhost))
      // const projectStatus = await axios.get(roadmapProjectListApi.optionProjectStatus(localhost))
      // const projectMilestone = await axios.get(roadmapProjectListApi.optionProjectMilestones(localhost))

      // responses
      const [
        projectType,
        projectPriorities,

        projectProducts,
        nestedproductsData,
        // projectChannel,
        // projectStatus,
        projectStatus,
        projectMilestone,
        proTags,
        createChannelTypeOption,
        projectRegion,
        projectChannel,
        // createCountryListOption,
        projectCarrierListOption,
        createProjectListOption,
        geoScopeListOption,
        cateogryListOption,
        messageTypeListOption,
        segmentListOption,
        // createProjectIntegrationTypeList,
        // projectMessageType,
        projectWeather,
        projectintegrationTypeListOption,
        projectWorkLoadsTypeListOption,
      ] = await Promise.all([
        axiosInstance.get(projectListFilterApi.optionProjectType()),
        axiosInstance.get(projectListFilterApi.optionProjectPriorities()),
        axiosInstance.get(projectListFilterApi.optionProjectProducts(),{params:{IsEDI:"Y"}}),
        axiosInstance.get(projectListFilterApi.optionProjectProductsNested(),{params:query}),
        // axios.get(roadmapProjectListApi.optionProjectChannel(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectStatus(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectStatus()),
        axiosInstance.get(projectListFilterApi.optionProjectMilestones(),{params:{Channel: "EDI"}}),
        axiosInstance.get(projectListFilterApi.optionProjectTags()),
        // create form option
        axiosInstance.get(projectListFilterApi.optionChannelType()),
        axiosInstance.get(projectListFilterApi.optionProjectRegion()),
        axiosInstance.get(projectListFilterApi.optionProjectChannel()),
        // axios.get(roadmapProjectListApi.optionCountryList(localhost)),
        axiosInstance.get(projectListFilterApi.optionCarrierList()),
        axiosInstance.get(projectListFilterApi.optionTeamsList()),
        axiosInstance.get(projectListFilterApi.optionGeoScopesList()),
        axiosInstance.get(projectListFilterApi.optionCategoryList()),
        axiosInstance.get(projectListFilterApi.
        optionMessageTypeList()),
        axiosInstance.get(projectListFilterApi.optionSegmentList()),
        // axios.get(roadmapProjectListApi.optionIntegrationTypeList(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectMessageType(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectWeather()),
        axiosInstance.get(projectListFilterApi.optionProjectIntegrationType()),
        axiosInstance.get(projectListFilterApi.optionProjectWorkLoads())
      ]);

      const type = projectType.data || [];
      const priorities = projectPriorities.data || [];
      const products = projectProducts.data || [];
      const nestedProducts = nestedproductsData.data || [];
      // const channel = projectChannel.data;
      // const status = projectStatus.data;
      const projectStatuses = projectStatus.data || [];
      const projectMilestones = projectMilestone.data || [];
      const projectTags = proTags.data || [];
      const channelType = createChannelTypeOption.data || [];
      const projectRegionList = projectRegion.data || [];
      const projectChannelList = projectChannel.data || [];
      // const countryList = createCountryListOption.data;
      const carrierList = projectCarrierListOption.data || [];
      const teamList = createProjectListOption.data || [];
      const geoScopeList = geoScopeListOption.data || [];
      const categoryList = cateogryListOption.data || [];
      const messageTypeList = messageTypeListOption.data || []
      const segmentList = segmentListOption.data || [];
      // const integrationType = createProjectIntegrationTypeList.data;
      // const messageType = projectMessageType.data
      const weatherList = projectWeather.data || [];
      const integrationType = projectintegrationTypeListOption.data || [];
      const workloadsList = projectWorkLoadsTypeListOption.data || []; 
      //  const parentIdProducts = products.filter(obj => obj.hasOwnProperty('parentId')) 
      
      dispatch({
        type: GET_PROJECTLIST_OPTION,
        payload: {
          ...state,
          type,
          priorities,
          products,
          nestedProducts,
          // channel,
          // status,
          projectStatuses,
          projectMilestones,
          projectTags,
          channelType,
          projectRegionList,
          projectChannelList,
          // countryList,
          carrierList,
          teamList,
          geoScopeList,
          categoryList,
          messageTypeList,
          segmentList,
          // integrationType,
          // messageType,
          weatherList,
          integrationType,
          workloadsList
        },
      });
      
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK_SHOW})
        setTimeout(()=>{
          dispatch({type: ERR_NETWORK_CLEAR})
        },5000)
      }else{  
        return
      }
    }
  };

const projectListSearchFilterOption = async(query,range="0-49")=>{
    dispatch({ type: GET_PROJECTLIST_SEARCH_OPTION_BEGIN,payload:{
      ...state,
      filterKey: query?.filterKey,
    } });
     try {
      const response = await axiosInstance.get(
        projectListFilterApi.optionSearchFilterList(),
        { params: {userId: getUserId(),...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: GET_PROJECTLIST_SEARCH_OPTION_SUCCESS,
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
        type: GET_PROJECTLIST_SEARCH_OPTION_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
}

  // get all gant chart list details
const displayAllProjectDetails = async (query = {}, range = "0-49") => {
    dispatch({
      type: DISPLAY_ALL_PROJECT_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        projectApi.getAllProjectListAPI(),
        { params: {channel: "EDI",...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_ALL_PROJECT_DETAILS,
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
        type: DISPLAY_ALL_PROJECT_DETAILS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
  };

  // get all project list details
  const displayAllProjectListDetails = async (query = {}, range = "0-24") => {
    dispatch({
      type: DISPLAY_ALL_PROJECT_LIST_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getAllProjectDetailsListAPI(),
        { params: {userId: getUserId(),...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_ALL_PROJECT_LIST_DETAILS_SUCCESS,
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
      const isCustomColumnErrorStatus = error.response.status === 400;
      const errorMsg = error.response.data || "The Users doesn't have custom column";
      dispatch({
        type: DISPLAY_ALL_PROJECT_LIST_DETAILS_ERROR,
        payload: {
          ...state,
          errorMsg,
          isCustomColumnErrorStatus: isCustomColumnErrorStatus,
        },
      });
      setTimeout(() => {
        handleShowAlert();
      }, 5000);
    }
  }
  }
//render tablebody
   const getProjectListDetailsWithQuery = async (query = {}, range = "0-24") => {
    dispatch({
      type: DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getAllProjectDetailsListAPI(),
        { params: {userId: getUserId(),...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_PROJECT_LIST_DETAILS_SUCCESS,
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
        type: DISPLAY_PROJECT_LIST_DETAILS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
  }

  const getProjectListStatus = async (query = {}) => {
    dispatch({
      type: GET_PROJECT_STATUS_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectListApi.getProjectStatusDetailsAPI(),
        { params: {userId: getUserId(),...query} || {userId: getUserId()}, crossdomain: true }
      );
      let data = response.data?.data;
      let count = response.data?.count;
      dispatch({
        type: GET_PROJECT_STATUS_DETAILS_SUCCESS,
        payload: {
          ...state,
          data,
          count,
        },
      });
    } catch (error) {
      if(!error.response){
        dispatch({type: ERR_NETWORK})
      }else{
      // console.error("Error fetching enrichment request:", error);
      const errorMsg = error.response.data;
      dispatch({
        type: GET_PROJECT_STATUS_DETAILS_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
  }

  const getCustomColumnListDetails = async (query = {}, range = "0-49") => {
    dispatch({
      type: DISPLAY_CUSTOM_COLUMNS_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getCustomColumnListAPI(),
        { params: {userId: getUserId(),...query}|| {}, crossdomain: true, headers: { range: range } }
      );
      let data = response.data;
      dispatch({
        // type: DISPLAY_ALL_PROJECT_LIST_DETAILS_SUCCESS,
        type: DISPLAY_CUSTOM_COLUMNS_LIST_SUCCESS,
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
        type: DISPLAY_CUSTOM_COLUMNS_LIST_ERROR,
        payload: {
          ...state,
          errorMsg,
        },
      });
    }
  }
  }


const updateCustomColumn = async (columns) => {
  try {
    dispatch({
      type: UPDATE_CUSTOM_COLUMNS_LIST_BEGIN,
      payload: { ...state },
    });

    const response = await axiosInstance.post(
      projectApi.updateCustomColumnListAPI(),
      { userId: getUserId(), Columns: [...columns] }
    );

    const responseData = response.data;
      dispatch({
        type: UPDATE_CUSTOM_COLUMNS_LIST_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
        },
      });

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
  } catch (error) {
    if (!error.response) {
      dispatch({ type: ERR_NETWORK });
    } else {
      const errorMsg = error.response.data;
      dispatch({
        type: UPDATE_CUSTOM_COLUMNS_LIST_ERROR,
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

const createNewOnboardingRequest = async (data) => {
    try {
      dispatch({
        type: CREATE_NEW_PROJECTS_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.createNewProjectsAPI(),
        {...data,userId: getUserId()}
      );
      const responseData = response.data;
      if (response.status === 201) {
        dispatch({
          type: CREATE_NEW_PROJECTS_REQUEST_SUCCESS,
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
        type: CREATE_NEW_PROJECTS_REQUEST_ERROR,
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



  const contextValue = useMemo(()=>({
      ...state,
      displayAllProjectDetails,
      handleFilterQuery,
      projectListFilterOption,
      projectListSearchFilterOption,

      getProjectListStatus,
      displayAllProjectListDetails,
      getProjectListDetailsWithQuery,
      getCustomColumnListDetails,
      updateCustomColumn,
      createNewOnboardingRequest,

      handleProjectListQueryChange,
  }),[
    state,
    displayAllProjectDetails,
    handleFilterQuery,
    projectListFilterOption,
    projectListSearchFilterOption,

    getProjectListStatus,
    displayAllProjectListDetails,
    getProjectListDetailsWithQuery,
    getCustomColumnListDetails,
    updateCustomColumn,
    createNewOnboardingRequest,

    handleProjectListQueryChange,
])

return(
    <ProjectContext.Provider value={contextValue}>
        {children}
    </ProjectContext.Provider>
)
}

export const useProjectContext = ()=>{
    return useContext(ProjectContext);
}
export {ProjectProvider}