import React, { useContext, useReducer, useMemo } from "react";
import {
    DISPLAY_ALL_PROJECT_DETAILS_BEGIN,
    DISPLAY_ALL_PROJECT_DETAILS,
    DISPLAY_ALL_PROJECT_DETAILS_ERROR,

    HANDLE_PROJECT_FILTER,
    HANDLE_PROJECT_FILTER_CLEAR,

    GET_PROJECTLIST_OPTION_BEGIN,
    GET_PROJECTLIST_OPTION,
    GET_PROJECTLIST_OPTION_ERROR,

    ERR_NETWORK,
    ERR_NETWORK_CLEAR,
    ERR_NETWORK_SHOW

} from "./projectAction";
import projectReducer from "./projectReducer";
import { projectApi } from "../../api/project";
import { projectListFilterApi } from "../../api/common/index";
import serverHost from "../globalContext/appContext";

// initial state
export const initialState = {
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
    //platform //partner
    // filter query
    projectListQuery: {},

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


  /*
    project list filters
    
  */
 
    const projectListFilterOption = async () => {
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
        // projectTypeResponse,
        // projectPriorities,
        projectProducts,
        // projectChannel,
        // projectStatus,
        roadmapStatus,
        projectMilestone,
        proTags,
        createChannelTypeOption,
        // createCountryListOption,
        // createCarrierListOption,
        createProjectListOption,
        geoScopeListOption,
        segmentListOption,
        // createProjectIntegrationTypeList,
        // projectMessageType,
        // projectWeather,
      ] = await Promise.all([
        // axios.get(roadmapProjectListApi.optionProjectType(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectPriorities(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectProducts(),{params:{IsEDI:"Y"}}),
        // axios.get(roadmapProjectListApi.optionProjectChannel(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectStatus(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectStatus()),
        axiosInstance.get(projectListFilterApi.optionProjectMilestones(),{params:{Channel: "EDI"}}),
        axiosInstance.get(projectListFilterApi.optionProjectTags()),
        // create form option
        axiosInstance.get(projectListFilterApi.optionChannelType()),
        // axios.get(roadmapProjectListApi.optionCountryList(localhost)),
        // axios.get(roadmapProjectListApi.optionCarrierList(localhost)),
        axiosInstance.get(projectListFilterApi.optionTeamsList()),
        axiosInstance.get(projectListFilterApi.optionGeoScopesList()),
        axiosInstance.get(projectListFilterApi.optionSegmentList()),
        // axios.get(roadmapProjectListApi.optionIntegrationTypeList(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectMessageType(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectWeather(localhost))
      ]);

      // const type = projectTypeResponse.data;
      // const priorities = projectPriorities.data;
      const products = projectProducts.data;
      // const channel = projectChannel.data;
      // const status = projectStatus.data;
      const roadmapStatuses = roadmapStatus.data;
      const projectMilestones = projectMilestone.data;
      const projectTags = proTags.data;
      const channelType = createChannelTypeOption.data;
      // const countryList = createCountryListOption.data;
      // const carrierList = createCarrierListOption.data;
      const teamList = createProjectListOption.data;
      const geoScopeList = geoScopeListOption.data;
      const segmentList = segmentListOption.data;
      // const integrationType = createProjectIntegrationTypeList.data;
      // const messageType = projectMessageType.data
      // const weather = projectWeather.data
      
      //  const parentIdProducts = products.filter(obj => obj.hasOwnProperty('parentId')) 
      
      // console.log("filters context", roadmapStatuses.data,"product list",products)
      dispatch({
        type: GET_PROJECTLIST_OPTION,
        payload: {
          ...state,
          // type,
          // priorities,
          products,
          // channel,
          // status,
          roadmapStatuses,
          projectMilestones,
          projectTags,
          channelType,
          // countryList,
          // carrierList,
          teamList,
          geoScopeList,
          segmentList,
          // integrationType,
          // messageType,
          // weather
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

  // get all enrichment request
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



  const contextValue = useMemo(()=>({
      ...state,
      displayAllProjectDetails,
      handleFilterQuery,
      projectListFilterOption,
  }),[
    state,
    displayAllProjectDetails,
    handleFilterQuery,
    projectListFilterOption,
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