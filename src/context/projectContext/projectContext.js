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
  HANDLE_FILTER_CHANGE_ALL_CLEAR,
  GET_PROJECTLIST_OPTION_BEGIN,
  GET_PROJECTLIST_OPTION,
  GET_PROJECTLIST_OPTION_SUCCESS,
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
  UPDATE_PROJECT_HIGHLIGHTS_BEGIN,
  UPDATE_PROJECT_HIGHLIGHTS_SUCCESS,
  UPDATE_PROJECT_HIGHLIGHTS_ERROR,
  UPDATE_PROJECT_ATTENTION_POINTS_BEGIN,
  UPDATE_PROJECT_ATTENTION_POINTS_SUCCESS,
  UPDATE_PROJECT_ATTENTION_POINTS_ERROR,
  DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
  DISPLAY_PROJECT_LIST_DETAILS_SUCCESS,
  DISPLAY_PROJECT_LIST_DETAILS_ERROR,
  GET_PROJECTLIST_SEARCH_OPTION_ERROR,
  GET_PROJECTLIST_SEARCH_OPTION_SUCCESS,
  GET_PROJECTLIST_SEARCH_OPTION_BEGIN,
  GET_PROJECTLIST_OPTION_LIST_SUCCESS,
  GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_BEGIN,
  GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_SUCCESS,
  GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_ERROR,
  CREATE_NEW_PROJECTS_REQUEST_BEGIN,
  CREATE_NEW_PROJECTS_REQUEST_ERROR,
  CREATE_NEW_PROJECTS_REQUEST_SUCCESS,
  GET_PROJECTFORM_FILTEROPTION_BEGIN,
  GET_PROJECTFORM_FILTEROPTION_SUCCESS,
  GET_PROJECTFORM_FILTEROPTION_ERROR,
  GET_PROJECTFORM_FILTEROPTION_CLEAR,
  DISPLAY_PROJECT_DETAILS_BEGIN,
  DISPLAY_PROJECT_DETAILS_SUCCESS,
  DISPLAY_PROJECT_DETAILS_ERROR,
  DISPLAY_PROJECT_MILESTONE_DETAILS_BEGIN,
  DISPLAY_PROJECT_MILESTONE_DETAILS_SUCCESS,
  DISPLAY_PROJECT_MILESTONE_DETAILS_ERROR,
  UPDATE_PROJECT_MILESTONE_BEGIN,
  UPDATE_PROJECT_MILESTONE_SUCCESS,
  UPDATE_PROJECT_MILESTONE_ERROR,
  UPDATE_PROJECT_REQUEST_BEGIN,
  UPDATE_PROJECT_REQUEST_SUCCESS,
  UPDATE_PROJECT_REQUEST_ERROR,
  UPDATE_PROJECT_TAGS_REQUEST_BEGIN,
  UPDATE_PROJECT_TAGS_REQUEST_SUCCESS,
  UPDATE_PROJECT_TAGS_REQUEST_ERROR,
  UPDATE_PROJECT_SKIP_MILESTONE_BEGIN,
  UPDATE_PROJECT_SKIP_MILESTONE_SUCCESS,
  UPDATE_PROJECT_SKIP_MILESTONE_ERROR,
  DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_BEGIN,
  DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_SUCCESS,
  DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_ERROR,
  ADD_PROJECT_COMMENTS_BEGIN,
  ADD_PROJECT_COMMENTS_SUCCESS,
  ADD_PROJECT_COMMENTS_ERROR,
  GET_PROJECT_COMMENTS_BEGIN,
  GET_PROJECT_COMMENTS_SUCCESS,
  GET_PROJECT_COMMENTS_ERROR,
  EDIT_PROJECT_COMMENTS_BEGIN,
  EDIT_PROJECT_COMMENTS_SUCCESS,
  EDIT_PROJECT_COMMENTS_ERROR,
  GET_PROJECT_ATTACHMENT_BEGIN,
  GET_PROJECT_ATTACHMENT_SUCCESS,
  GET_PROJECT_ATTACHMENT_ERROR,
  DELETE_PROJECT_ATTACHMENT_BEGIN,
  DELETE_PROJECT_ATTACHMENT_SUCCESS,
  DELETE_PROJECT_ATTACHMENT_ERROR,
  GET_PROJECT_ATTACHMENT_DOWNLOAD_BEGIN,
  GET_PROJECT_ATTACHMENT_DOWNLOAD_SUCCESS,
  GET_PROJECT_ATTACHMENT_DOWNLOAD_ERROR,
  UPDATE_PROJECT_CHANGE_WEATHER_BEGIN,
  UPDATE_PROJECT_CHANGE_WEATHER_SUCCESS,
  UPDATE_PROJECT_CHANGE_WEATHER_ERROR,
  UPDATE_PROJECT_MARK_AS_DELAYED_BEGIN,
  UPDATE_PROJECT_MARK_AS_DELAYED_SUCCESS,
  UPDATE_PROJECT_MARK_AS_DELAYED_ERROR,
  UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_ERROR,
  UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_BEGIN,
  UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_SUCCESS,
  UPDATE_PROJECT_SWITCH_MILESTONE_BEGIN,
  UPDATE_PROJECT_SWITCH_MILESTONE_SUCCESS,
  UPDATE_PROJECT_SWITCH_MILESTONE_ERROR,
  GET_PROJECT_MILESTONE_LIST_BEGIN,
  GET_PROJECT_MILESTONE_LIST,
  PROJECT_PRODUCTS_BLOCK_BEGIN,
  PROJECT_PRODUCTS_BLOCK_SUCCESS,
  PROJECT_PRODUCTS_BLOCK_ERROR,
  PROJECT_PRODUCTS_UNBLOCK_BEGIN,
  PROJECT_PRODUCTS_UNBLOCK_SUCCESS,
  PROJECT_PRODUCTS_UNBLOCK_ERROR,
  PROJECT_PRODUCTS_CANCEL_BEGIN,
  PROJECT_PRODUCTS_CANCEL_SUCCESS,
  PROJECT_PRODUCTS_CANCEL_ERROR,
  PROJECT_PRODUCTS_DELETE_BEGIN,
  PROJECT_PRODUCTS_DELETE_SUCCESS,
  PROJECT_PRODUCTS_DELETE_ERROR,
  PROJECT_PRODUCTS_EMAILLOGS_BEGIN,
  PROJECT_PRODUCTS_EMAILLOGS_SUCCESS,
  PROJECT_PRODUCTS_EMAILLOGS_ERROR,
  PROJECT_PRODUCTS_AUDITLOGS_BEGIN,
  PROJECT_PRODUCTS_AUDITLOGS_SUCCESS,
  PROJECT_PRODUCTS_AUDITLOGS_ERROR,
  GET_DYNAMIC_PROJECTS_SETUPS_LIST_BEGIN,
  GET_DYNAMIC_PROJECTS_SETUPS_LIST_SUCCESS,
  GET_DYNAMIC_PROJECTS_SETUPS_LIST_ERROR,
  UPDATE_PROJECTS_SETUPS_REQUEST_BEGIN,
  UPDATE_PROJECTS_SETUPS_REQUEST_SUCCESS,
  UPDATE_PROJECTS_SETUPS_REQUEST_ERROR,
  CREATE_NEW_PROJECTS_SETUPS_BEGIN,
  CREATE_NEW_PROJECTS_SETUPS_SUCCESS,
  CREATE_NEW_PROJECTS_SETUPS_ERROR,
  DELETE_PROJECTS_SETUP_BEGIN,
  DELETE_PROJECTS_SETUP_SUCCESS,
  DELETE_PROJECTS_SETUP_ERROR,
  HANDLE_DYNAMIC_FILTER_CHANGE,
  HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR,
  HANDLE_DYNAMIC_INPUT_CHANGE,
  HANDLE_DYNAMIC_FILTER_CHANGE_ALL_CLEAR,
} from "./projectAction";
import projectReducer from "./projectReducer";
import { projectApi } from "../../api/project";
import { projectListFilterApi } from "../../api/common/index";
import serverHost from "../globalContext/appContext";
import { projectFormFilterAPI, projectListApi } from "../../api/common/common";
import {
  getProjectListRole,
  getUserId,
} from "../../components/Common/utils/localStorage";
import { partnerFilterApi } from "../../api/partners/partners";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { projectSetupAPI } from "../../api/project/projects";
import { errorNotify, successNotify } from "../../helpers/notifyMessage";
import { getTodayDate } from "../../utils/formatedDates";

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifySuccess = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};



// initial state
export const initialState = {
  showAlert: false,
  alertMsg: [],
  setColor: "",
  triggerPageNotFound: false,
  isListLoading: false,
  dataList: [],
  dataListCount: 0,
  // filter list option
  teamListOptions: [],
  geoScopeListOptions: [],
  segmentListOptions: [],
  projectProductsFilterList: [],
  projectStatusFilterList: [],
  projectFilterMilestone: [],
  projectFilterTags: [],
  channelTypeOptionList: [],
  messageListOptions: [],

  projectFilterType: [],
  projetFilterPrioritesList: [],
  projectRegionFilterList: [],
  projectChannelFilterList: [],
  cateogryListOptions: [],
  weatherListOptions: [],
  integrationTypeListOptions: [],
  projectProductsNestedFilterList: [],
  projectEDIProductsNestedFilterList: [],
  projectAPIProductsNestedFilterList: [],
  //platform //partner
  // filter gant query
  projectListQuery: {},
  // project filter list query
  projectListColumnQuery: getProjectListRole() || {},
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

  TrackListOption: [],
  TrackLoading: false,

  // new form partner/platform search
  partnerOption: [],
  platformOption: [],
  ispartnerOptionLoading: false,
  isplatformOptionLoading: false,

  viewProjectsDetails: {
    highlights: "",
    attentionPoints: "",
  },
  projectHightLightMsg: "",
  projectAttentionPointsMsg: "",
  isProjectHighlighLoading: false,
  isProjectAttentionLoading: false,
  // milestone
  projectMilestoneDetails: [],
  isProjectMilestoneLoading: false,
  isProjectMilestoneProcessLoading: false,
  isProjectSkipMilestoneLoading: false,

  // comments:
  isproductCommentLoading: false,
  productCommentList: [],
  showProductCommentAlert: false,

  isProjectAttachmentLoading: false,
  projectAttachmentList: [],
  isProjectAttachmentDeleteLoading: {},
  isProjectAttachmentDownloading: false,
  //used for block,unblock,cancel,delete
  isGenericModalLoading: false,
  isProjectBlockLoading: false,
  isTagsUpdateLoading: false,

  // PROJECTIDListOption:[],TrackListOption:[],UOCODEListOption:[],PARTNERCODEListOption:[],PARTNERTYPEListOption:[],
  productAuditLogsList: { data: [], count: 0, next: false },
  productEmailLogsList: { data: [], count: 0, next: false },
  isLogsDetailsLoading: false,

  projectsSetupListQuery: {},
  projectsTagsSetupListQuery: {},
  projectsProductSetupListQuery: {},
  projectsMilestoneSetupListQuery: {},

  isProjectsSetupsListLoading: false,
  projectSetupsListData: [],
  projectSetupsListDataCount: 0,

  isProjectsSetupsCreateLoading: false,
  isProjectsSetupsEditLoading: false,
  isProjectsSetupsDeleteLoading: false,

  isProjectsSetupsByIdLoading: false,
  projectSetupsByIdData: {},

  // products setup list options inital
  IDListOption: [],
  PARENTIDListOption: [],
  NAMEListOption: [],
  HONAMEListOption: [],
  SHORTNAMEListOption: [],
  APIMESSAGEListOption: [],
  LEADListOption: [],
  ORDERListOption: [],

  IDLoading: false,
  PARENTIDLoading: false,
  NAMELoading: false,
  HONAMELoading: false,
  SHORTNAMELoading: false,
  APIMESSAGELoading: false,
  LEADLoading: false,
  ORDERLoading: false,

  PRODUCTTYPELoading: false,
  CHANNELIDLoading: false,
  HOSTATUSLoading: false,

  PRODUCTTYPEListOption: [],
  HOSTATUSListOption: [],
  CHANNELIDListOption: [],
};

// const localhost = "http://localhost:4000";
// const localhostEnv = process.env.REACT_APP_API_URL;
// const REACT_APP_API_URL = "http://10.30.99.160:4000/api";
// const axiosInstance = axios.create({ baseURL: localhostEnv });
const axiosInstance = serverHost;

const ProjectContext = React.createContext();

const ProjectProvider = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, initialState);
  const { id } = useParams();
 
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
  };

  const handleProjectListQueryChange = (action, value) => {
    if (action.action === "select-option") {
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    } else if (action.action === "clear") {
      dispatch({
        type: HANDLE_FILTER_CHANGE_CLEAR,
        payload: { [action.name]: value },
      });
    } else if (action.action === "remove-value") {
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    } else if (action.action === "deselect-option") {
      dispatch({
        type: HANDLE_FILTER_CHANGE,
        payload: { [action.name]: value },
      });
    } else if (action.action === "input-change") {
      dispatch({
        type: HANDLE_INPUT_CHANGE,
        payload: { [action.name]: value },
      });
    }
  };

  const handleProjectListAllClearChange = () => {
    dispatch({
      type: HANDLE_FILTER_CHANGE_ALL_CLEAR,
    });
  };

  const handleShowAlert = () => {
    dispatch({
      ...state,
      type: HANDLE_ALERT,
    });
  };

  /*
    project list filters
    
  */

  const projectListFilterOption = async (query = {}) => {
    dispatch({ type: GET_PROJECTLIST_OPTION_BEGIN });

    try {
      // responses
      const [
        projectType,
        projectPriorities,

        projectProducts,
        nestedproductsData,
        nestedProductsEdiData,
        nestedProductsApiData,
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
        axiosInstance.get(projectListFilterApi.optionProjectProducts()),
        axiosInstance.get(projectListFilterApi.optionProjectProductsNested(), {
          params: query,
        }),
        axiosInstance.get(projectListFilterApi.optionProjectProductsNested(), {
          params: { isEdi: "Y" },
        }),
        axiosInstance.get(projectListFilterApi.optionProjectProductsNested(), {
          params: { isApi: "Y" },
        }),
        // axios.get(roadmapProjectListApi.optionProjectChannel(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectStatus(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectStatus()),
        axiosInstance.get(projectListFilterApi.optionProjectMilestones(), {
          params: { Channel: "EDI" },
        }),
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
        axiosInstance.get(projectListFilterApi.optionMessageTypeList()),
        axiosInstance.get(projectListFilterApi.optionSegmentList()),
        // axios.get(roadmapProjectListApi.optionIntegrationTypeList(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectMessageType(localhost)),
        axiosInstance.get(projectListFilterApi.optionProjectWeather()),
        axiosInstance.get(projectListFilterApi.optionProjectIntegrationType()),
        axiosInstance.get(projectListFilterApi.optionProjectWorkLoads()),
      ]);

      const type = projectType.data || [];
      const priorities = projectPriorities.data || [];
      const products = projectProducts.data || [];
      const nestedProducts = nestedproductsData.data || [];
      const nestedEDIProducts = nestedProductsEdiData.data || [];
      const nestedAPIProducts = nestedProductsApiData.data || [];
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
      const messageTypeList = messageTypeListOption.data || [];
      const segmentList = segmentListOption.data || [];
      // const integrationType = createProjectIntegrationTypeList.data;
      // const messageType = projectMessageType.data
      const weatherList = projectWeather.data || [];
      const integrationType = projectintegrationTypeListOption.data || [];
      const workloadsList = projectWorkLoadsTypeListOption.data || [];

      dispatch({
        type: GET_PROJECTLIST_OPTION,
        payload: {
          ...state,
          type,
          priorities,
          products,
          nestedProducts,
          nestedEDIProducts,
          nestedAPIProducts,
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
          workloadsList,
        },
      });

      setTimeout(() => {
        // for loader off
        dispatch({ type: GET_PROJECTLIST_OPTION_SUCCESS });
      }, [1000]);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK_SHOW });
        setTimeout(() => {
          dispatch({ type: ERR_NETWORK_CLEAR });
        }, 5000);
      } else {
        return;
      }
    }
  };

  const projectListFilterOptionNew = async (query = {}) => {
    dispatch({ type: GET_PROJECTLIST_OPTION_BEGIN });

    try {
      const apiCalls = [
        projectListFilterApi.optionProjectType(),
        projectListFilterApi.optionProjectPriorities(),
        projectListFilterApi.optionProjectProducts(),
        projectListFilterApi.optionProjectProductsNested({ params: query }),
        projectListFilterApi.optionProjectProductsNested({
          params: { isEdi: "Y" },
        }),
        projectListFilterApi.optionProjectProductsNested({
          params: { isApi: "Y" },
        }),
        projectListFilterApi.optionProjectStatus(),
        projectListFilterApi.optionProjectMilestones({
          params: { Channel: "EDI" },
        }),
        projectListFilterApi.optionProjectTags(),
        projectListFilterApi.optionChannelType(),
        projectListFilterApi.optionProjectRegion(),
        projectListFilterApi.optionProjectChannel(),
        projectListFilterApi.optionCarrierList(),
        projectListFilterApi.optionTeamsList(),
        projectListFilterApi.optionGeoScopesList(),
        projectListFilterApi.optionCategoryList(),
        projectListFilterApi.optionMessageTypeList(),
        projectListFilterApi.optionSegmentList(),
        projectListFilterApi.optionProjectWeather(),
        projectListFilterApi.optionProjectIntegrationType(),
        projectListFilterApi.optionProjectWorkLoads(),
      ];

      const [
        projectTypeRes,
        prioritiesRes,
        productsRes,
        nestedProductsRes,
        nestedEdiProductsRes,
        nestedApiProductsRes,
        statusRes,
        milestonesRes,
        tagsRes,
        channelTypeRes,
        regionRes,
        channelRes,
        carrierRes,
        teamRes,
        geoScopeRes,
        categoryRes,
        messageTypeRes,
        segmentRes,
        weatherRes,
        integrationTypeRes,
        workloadsRes,
      ] = await Promise.all(apiCalls.map((api) => axiosInstance.get(api)));

      dispatch({
        type: GET_PROJECTLIST_OPTION,
        payload: {
          ...state,
          type: projectTypeRes.data || [],
          priorities: prioritiesRes.data || [],
          products: productsRes.data || [],
          nestedProducts: nestedProductsRes.data || [],
          nestedEDIProducts: nestedEdiProductsRes.data || [],
          nestedAPIProducts: nestedApiProductsRes.data || [],
          projectStatuses: statusRes.data || [],
          projectMilestones: milestonesRes.data || [],
          projectTags: tagsRes.data || [],
          channelType: channelTypeRes.data || [],
          projectRegionList: regionRes.data || [],
          projectChannelList: channelRes.data || [],
          carrierList: carrierRes.data || [],
          teamList: teamRes.data || [],
          geoScopeList: geoScopeRes.data || [],
          categoryList: categoryRes.data || [],
          messageTypeList: messageTypeRes.data || [],
          segmentList: segmentRes.data || [],
          weatherList: weatherRes.data || [],
          integrationType: integrationTypeRes.data || [],
          workloadsList: workloadsRes.data || [],
        },
      });
      setTimeout(() => {
        // for loader off
        dispatch({ type: GET_PROJECTLIST_OPTION_SUCCESS });
      }, [1000]);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK_SHOW });
        setTimeout(() => {
          dispatch({ type: ERR_NETWORK_CLEAR });
        }, 5000);
      } else {
        dispatch({
          type: GET_PROJECTLIST_OPTION_ERROR,
          payload: {
            errorMsg: error.response?.data || "Unexpected error occurred.",
          },
        });
      }
    }
  };

  // run the milestone alone
  const getProjectMilestonesOption = async (query = {}) => {
    dispatch({ type: GET_PROJECT_MILESTONE_LIST_BEGIN });

    try {
      const response = await axiosInstance.get(
        projectListFilterApi.optionProjectMilestones(),
        { params: { Channel: "EDI", ...query } }
      );

      const projectMilestones = response.data || [];

      dispatch({
        type: GET_PROJECT_MILESTONE_LIST,
        payload: {
          ...state,
          projectMilestones,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK_SHOW });
        setTimeout(() => {
          dispatch({ type: ERR_NETWORK_CLEAR });
        }, 5000);
      } else {
        return;
      }
    }
  };

  const projectListSearchFilterOption = async (query, isSearchable) => {
    dispatch({
      type: GET_PROJECTLIST_SEARCH_OPTION_BEGIN,
      payload: {
        ...state,
        filterKey: query?.filterKey,
      },
    });
    try {
      const response = await axiosInstance.get(
        projectListFilterApi.optionSearchFilterList(),
        { params: { userId: getUserId(), ...query } || {}, crossdomain: true }
      );
      let data = response.data;
      if (isSearchable) {
        dispatch({
          type: GET_PROJECTLIST_SEARCH_OPTION_SUCCESS,
          payload: {
            ...state,
            data,
            filterKey: query?.filterKey,
          },
        });
      } else {
        dispatch({
          type: GET_PROJECTLIST_OPTION_LIST_SUCCESS,
          payload: {
            ...state,
            data,
            filterKey: query?.filterKey,
          },
        });
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };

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
        {
          params: { channel: "EDI", ...query } || {},
          crossdomain: true,
          headers: { range: range },
        }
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
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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

  let initalLoadprojectListAbortController = null;

  // get all project list details
  const displayAllProjectListDetails = async (query = {}, range = "0-24") => {
    // console.log("displayAllProjectListDetails",query);
    if (initalLoadprojectListAbortController?.signal?.aborted === false) {
      try {
        initalLoadprojectListAbortController.abort();
      } catch (error) {
        console.warn("Abort Failed:", error);
      }
    }
    initalLoadprojectListAbortController = new AbortController();
    dispatch({
      type: DISPLAY_ALL_PROJECT_LIST_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getAllProjectDetailsListAPI(),
        {
          params: { userId: getUserId(), ...query } || {},
          crossdomain: true,
          headers: { range: range },
          signal: initalLoadprojectListAbortController.signal,
        }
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
      if (axios.isCancel?.(error) || error.name === "CanceledError") {
        console.log("Request cancelled");
        return; // Don't dispatch error actions on abort
      }
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const isCustomColumnErrorStatus = error.response.status === 400;
        const errorMsg =
          error.response.data || "The user doesn't have custom view";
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
  };
  //render tablebody
  const getProjectListDetailsWithQueryOld = async (
    query = {},
    range = "0-24"
  ) => {
    dispatch({
      type: DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getAllProjectDetailsListAPI(),
        {
          params: { userId: getUserId(), ...query } || {},
          crossdomain: true,
          headers: { range: range },
        }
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
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };
  let projectListAbortController = null;

  const getProjectListDetailsWithQuery = async (query = {}, range = "0-24") => {
    // Abort previous request if still pending
    if (projectListAbortController) {
      try {
        projectListAbortController.abort();
      } catch (e) {
        console.warn("Abort failed:", e);
      }
    }

    // Create a new AbortController instance
    projectListAbortController = new AbortController();

    dispatch({
      type: DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getAllProjectDetailsListAPI(),
        {
          params: { userId: getUserId(), ...query } || {},
          headers: { range: range },
          signal: projectListAbortController.signal, // attach signal here
          crossdomain: true,
        }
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
      if (axios.isCancel?.(error) || error.name === "CanceledError") {
        console.log("Request cancelled");
        return; // Don't dispatch error actions on abort
      }

      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };

  const getProjectListStatusOld = async (query = {}) => {
    dispatch({
      type: GET_PROJECT_STATUS_DETAILS_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.get(
        projectListApi.getProjectStatusDetailsAPI(),
        {
          params: { userId: getUserId(), ...query } || { userId: getUserId() },
          crossdomain: true,
        }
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
      // getProjectListDetailsWithQuery(query)
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };
  let projectStatusAbortController = null;

  const getProjectListStatus = async (query = {}) => {
    // Abort any ongoing request
    if (projectStatusAbortController) {
      projectStatusAbortController.abort();
    }

    // Create new controller for this request
    projectStatusAbortController = new AbortController();

    dispatch({
      type: GET_PROJECT_STATUS_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectListApi.getProjectStatusDetailsAPI(),
        {
          params: { userId: getUserId(), ...query } || { userId: getUserId() },
          signal: projectStatusAbortController.signal,
          crossdomain: true,
        }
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

      // Optional: Trigger other dependent calls
      // getProjectListDetailsWithQuery(query);
    } catch (error) {
      if (axios.isCancel?.(error) || error.name === "CanceledError") {
        console.log("Request cancelled");
        return; // Don't dispatch error for aborted request
      }

      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };

  const getCustomColumnListDetails = async (query = {}, range = "0-49") => {
    dispatch({
      type: DISPLAY_CUSTOM_COLUMNS_LIST_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getCustomColumnListAPI(),
        {
          params: { userId: getUserId(), ...query } || {},
          crossdomain: true,
          headers: { range: range },
        }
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
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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
  };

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

  const updateProjectHighLights = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_HIGHLIGHTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectHightlightsAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_HIGHLIGHTS_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          highlight: responseData?.highlight,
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
          type: UPDATE_PROJECT_HIGHLIGHTS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };
  const updateProjectAttentionPoints = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_ATTENTION_POINTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectAttentionPointsAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_ATTENTION_POINTS_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          attentionPoints: responseData?.attentionPoints,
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
          type: UPDATE_PROJECT_ATTENTION_POINTS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);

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
        { ...data, userId: getUserId() }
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
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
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

  const getPlatfromAndPartnerBPCode = async (query, type) => {
    const filterType = type.split("Id")[0];
    const capitalizedFilterType =
      filterType.charAt(0).toUpperCase() + filterType.slice(1);
    dispatch({
      type: GET_PROJECTFORM_FILTEROPTION_BEGIN,
      payload: {
        ...state,
        data: [],
        filterKey: filterType,
      },
    });
    try {
      const filterResponse = await axiosInstance.get(
        projectFormFilterAPI.optionSearchFilter(query, capitalizedFilterType)
      );
      const partnerFilter = filterResponse.data;
      dispatch({
        type: GET_PROJECTFORM_FILTEROPTION_SUCCESS,
        payload: {
          ...state,
          data: partnerFilter,
          filterKey: filterType,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        dispatch({
          type: GET_PROJECTFORM_FILTEROPTION_ERROR,
          payload: {
            ...state,
            data: [],
            filterKey: filterType,
          },
        });
        // dispatch({
        //   type: GET_PROJECTFORM_FILTEROPTION_CLEAR,
        //     data: [],
        //     filterKey: type,
        // });
      }
    }
  };

  const getViewProjectDetailsById = async (query = 0) => {
    dispatch({
      type: DISPLAY_PROJECT_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getProjectDetailsById(query),
        { params: { userId: getUserId() } || {}, crossdomain: true }
      );
      let data = response.data;

      dispatch({
        type: DISPLAY_PROJECT_DETAILS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const errorMsg = error.response.data;
        console.log("Error Msg", errorMsg);
        if (errorMsg[0] === "Request Id not Found") {
          window.location.href = "/projects";
        }
        dispatch({
          type: DISPLAY_PROJECT_DETAILS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };
  // getProjectsMilestoneDetailsById

  const getViewProjectMilestoneDetailsById = async (query = 0) => {
    dispatch({
      type: DISPLAY_PROJECT_MILESTONE_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getProjectsMilestoneDetailsById(query),
        { crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_PROJECT_MILESTONE_DETAILS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_PROJECT_MILESTONE_DETAILS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };
  // this api to get updated project milestone details without refreshing the component
  const getUpdatedViewProjectMilestoneDetailsById = async (query = 0) => {
    dispatch({
      type: DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.getProjectsMilestoneDetailsById(query),
        { crossdomain: true }
      );
      let data = response.data;
      dispatch({
        type: DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_SUCCESS,
        payload: {
          ...state,
          data,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const errorMsg = error.response.data;
        dispatch({
          type: DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };

  const updateViewProjectMilestone = async (body) => {
    
    try {
      dispatch({
        type: UPDATE_PROJECT_MILESTONE_BEGIN,
        payload: { ...state, key: body?.milestoneId },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectsMilestoneDetailsAPI(),
        { userId: getUserId(), ...body }
      );

      const actualStartDate =
      body?.milestoneId === 30 ? getTodayDate() : undefined;

      const actualEndDate = 
      body?.milestoneId === 80 ? getTodayDate() : undefined;

      const responseData = response.data;
      if (response.status === 201) {
        getUpdatedViewProjectMilestoneDetailsById(body?.projectId);
      }
      setTimeout(() => {
        dispatch({
          type: UPDATE_PROJECT_MILESTONE_SUCCESS,
          payload: {
            ...state,
            setColor: "green",
            data: responseData,
            key: body?.milestoneId,
            actualStartDate,
            actualEndDate
            // successMsg: responseData?.message,
            // attentionPoints: responseData?.attentionPoints
          },
        });
      }, [500]);

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_MILESTONE_ERROR,
          payload: {
            ...state,
            errorMsg,
            key: body?.milestoneId,
          },
        });

        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateViewProjectSkipMilestone = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_SKIP_MILESTONE_BEGIN,
        payload: { ...state, key: body?.milestoneId },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectsSkipMilestoneAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      if (response.status === 201) {
        getUpdatedViewProjectMilestoneDetailsById(body?.projectId);
      }
      setTimeout(() => {
        dispatch({
          type: UPDATE_PROJECT_SKIP_MILESTONE_SUCCESS,
          payload: {
            ...state,
            setColor: "green",
            data: responseData,
            key: body?.milestoneId,
            // successMsg: responseData?.message,
            // attentionPoints: responseData?.attentionPoints
          },
        });
      }, [1000]);

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_SKIP_MILESTONE_ERROR,
          payload: {
            ...state,
            errorMsg,
            key: body?.milestoneId,
          },
        });
        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateNewProjectRequest = async (id, data, onClose) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.patch(
        projectApi.updateNewProjectAPI(id),
        { userId: getUserId(), ...data }
      );
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_PROJECT_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
          },
        });
        getViewProjectDetailsById(id);
        notifySuccess(responseData?.message);
        onClose();
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_REQUEST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, [100]);
      }
    }
  };

  const duplicateNewProjectRequest = async (data) => {
    try {
      dispatch({
        type: CREATE_NEW_PROJECTS_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.duplicateNewProjectAPI(),
        { ...data, userId: getUserId() }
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
        notifySuccess(responseData?.message);
      }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: CREATE_NEW_PROJECTS_REQUEST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };
  const addProjectComments = async (data) => {
    try {
      dispatch({
        type: ADD_PROJECT_COMMENTS_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.createProjectCommentsAPI(),
        data
      );
      const responseData = response.data;
      //    dispatch
      if (response.status === 201 || response.status === 200) {
        dispatch({
          type: ADD_PROJECT_COMMENTS_SUCCESS,
          payload: {
            ...state,
            highlight: responseData?.highlight,
            attention: responseData?.attentionPoints || "",
            // requestId: responseData,
          },
        });
        displayProjectComments(data?.projectId);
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
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: ADD_PROJECT_COMMENTS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        handleShowAlert();
      }
    }
  };

  const displayProjectComments = async (id) => {
    dispatch({ type: GET_PROJECT_COMMENTS_BEGIN, payload: { ...state } });
    try {
      const commentList = await axiosInstance.get(
        projectApi.getOnboardingCommentsAPI(id)
      );
      const comments = commentList.data;
      dispatch({
        type: GET_PROJECT_COMMENTS_SUCCESS,
        payload: { ...state, comments },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: GET_PROJECT_COMMENTS_ERROR,
          payload: { ...state, errorMsg },
        });
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const editProjectComments = async (body) => {
    try {
      dispatch({
        type: EDIT_PROJECT_COMMENTS_BEGIN,
        payload: { ...state },
      });
      const response = await axiosInstance.patch(
        projectApi?.updateOnboardingCommentsAPI(body.commentId),
        body
      );
      const data = response.data;
      const successMsg = "AP code created successfully";
      if (response.status === 200) {
        dispatch({
          type: EDIT_PROJECT_COMMENTS_SUCCESS,
          payload: {
            ...state,
            successMsg,
          },
        });
        displayProjectComments(body?.requestId);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error;
        dispatch({
          type: EDIT_PROJECT_COMMENTS_ERROR,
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

  const getProjectsAttachment = async (formData, isDelete = false) => {
    try {
      dispatch({
        type: GET_PROJECT_ATTACHMENT_BEGIN,
        payload: { ...state, isDelete: isDelete },
      });

      const extractionList = await axiosInstance.get(
        projectApi.getProjectAttachmentAPI(),
        {
          params: formData,
          crossdomain: true,
        }
      );
      dispatch({
        type: GET_PROJECT_ATTACHMENT_SUCCESS,
        payload: {
          ...state,
          attachmentList: extractionList.data,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        console.error("report product 0:", error);

        dispatch({
          type: GET_PROJECT_ATTACHMENT_ERROR,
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

  const deleteProjectsAttachment = async (body) => {
    dispatch({
      type: DELETE_PROJECT_ATTACHMENT_BEGIN,
      payload: {
        ...state,
        key: body?.attachmentId,
      },
    });
    try {
      const response = await axiosInstance.delete(
        projectApi.deleteProjectAttachmentAPI(),
        { params: body }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: DELETE_PROJECT_ATTACHMENT_SUCCESS,
          payload: {
            ...state,
            data,
            key: body?.attachmentId,
          },
        });
        notifySuccess("File Deleted Successfully");
        setTimeout(() => {
          handleShowAlert();
          // notifySuccess("File Deleted Successfully")
          getProjectsAttachment(
            { requestId: body?.requestId, userId: getUserId() },
            true
          );
        }, 1000);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;

        if (error.response.status === 400) {
          notifyError(errorMsg?.errors[0]);
          return;
        } else {
          dispatch({
            type: DELETE_PROJECT_ATTACHMENT_ERROR,
            payload: { ...state, errorMsg, key: body?.attachmentId },
          });
          setTimeout(() => {
            handleShowAlert();
            getProjectsAttachment({
              requestId: body?.requestId,
              userId: getUserId(),
            });
          }, 1000);
        }
      }
    }
  };
  const getAttachmentDownload = async (formData) => {
    try {
      // Dispatch to indicate download process has begun
      dispatch({
        type: GET_PROJECT_ATTACHMENT_DOWNLOAD_BEGIN,
        payload: { ...state, key: formData?.attachmentId },
      });

      // Make the API call to fetch the file
      const extractionList = await axiosInstance.get(
        projectApi.getAttachmentDownloadAPI(),
        {
          params: formData,
          responseType: "arraybuffer", // IMPORTANT: Ensure the response is treated as binary data
          crossdomain: true,
        }
      );

      // Assuming the backend sends the file correctly, we proceed with file handling
      const contentDisposition = extractionList.headers["content-disposition"];
      let filename = "downloaded-file"; // Default filename
      if (contentDisposition) {
        const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
        const matches = contentDisposition.match(filenameRegex);
        if (matches && matches[1]) {
          filename = matches[1].replace(/['"]/g, "");
        }
      }

      // Trigger file download
      const blob = new Blob([extractionList.data], {
        type: extractionList.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link); // Clean up the link element

      // Dispatch success
      dispatch({
        type: GET_PROJECT_ATTACHMENT_DOWNLOAD_SUCCESS,
        payload: {
          ...state,
          extractionListData: extractionList.data, // You might want to save file data here
          key: formData?.attachmentId,
        },
      });
    } catch (error) {
      // Error handling for download process
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        console.error("Error during download:", error);
        dispatch({
          type: GET_PROJECT_ATTACHMENT_DOWNLOAD_ERROR,
          payload: {
            ...state,
            errorMsg: error.message,
            key: formData?.attachmentId,
          },
        });

        setTimeout(() => {
          handleShowAlert(); // Show alert for error handling
        }, 1000);
      }
    }
  };

  const updateProjectWeather = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_CHANGE_WEATHER_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectWeatherAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_CHANGE_WEATHER_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          weather: responseData?.weather,
        },
      });

      // if(responseData?.status === 200){

      // }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_CHANGE_WEATHER_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateProjectMarkAsDelayed = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_MARK_AS_DELAYED_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectMarkAsDelayedAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_MARK_AS_DELAYED_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          attentionPoints: responseData?.attentionPoints,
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
          type: UPDATE_PROJECT_MARK_AS_DELAYED_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateProjectRemoveMarkAsDelayed = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectRemoveMarkAsDelayedAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          attentionPoints: responseData?.attentionPoints,
        },
      });

      // if(responseData?.status === 200){

      // }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateSwitchProjectMilestone = async (body) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_SWITCH_MILESTONE_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.post(
        projectApi.updateProjectSwitchMilestonesAPI(),
        { userId: getUserId(), ...body }
      );

      const responseData = response.data;
      dispatch({
        type: UPDATE_PROJECT_SWITCH_MILESTONE_SUCCESS,
        payload: {
          ...state,
          setColor: "green",
          successMsg: responseData?.message,
          status: responseData?.status,
          attentionPoints: responseData?.attentionPoints,
        },
      });

      if (response?.status === 200) {
        getViewProjectMilestoneDetailsById(body?.requestId);
      }

      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_SWITCH_MILESTONE_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);

        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const projectRequestBlock = async (body) => {
    try {
      dispatch({ type: PROJECT_PRODUCTS_BLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        projectApi.projectRequestsBlockAPI(),
        body
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: PROJECT_PRODUCTS_BLOCK_SUCCESS,
          payload: {
            ...state,
            successMsg: data?.message,
            completed: data.status === "Completed" ? true : false,
            status: data?.status,
            hightlight: data?.highlight,
            weather: body?.weather,
          },
        });
        notifySuccess(data?.message);
        setTimeout(() => {
          handleShowAlert();
          // getOnboardingRequestProductId(body.requestId, body.environment);
        }, 1000);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        // const errorStatus = error.response.status;
        dispatch({
          type: PROJECT_PRODUCTS_BLOCK_ERROR,
          payload: { ...state, errorMsg },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const projectRequestUnBlock = async (body) => {
    try {
      dispatch({ type: PROJECT_PRODUCTS_UNBLOCK_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        projectApi.projectRequestsUnBlockAPI(),
        body
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: PROJECT_PRODUCTS_UNBLOCK_SUCCESS,
          payload: {
            ...state,
            status: data?.status,
            hightlight: data?.highlight,
          },
        });
        notifySuccess(data?.message);
        setTimeout(() => {
          handleShowAlert();
          // getOnboardingInformationById(body.requestId);
          // getOnboardingRequestProductId(body.requestId, body.environment);
        }, 1000);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        // const errorStatus = error.response.status;
        dispatch({
          type: PROJECT_PRODUCTS_UNBLOCK_ERROR,
          payload: { ...state, errorMsg },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const projectRequestCancel = async (body) => {
    try {
      dispatch({ type: PROJECT_PRODUCTS_CANCEL_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        projectApi.projectRequestsCancelAPI(),
        body
      );
      const data = response.data;
      const successMsg = "Product Cancel Successfully";
      if (response.status === 200) {
        dispatch({
          type: PROJECT_PRODUCTS_CANCEL_SUCCESS,
          payload: {
            ...state,
            successMsg,
            completed: data.status === "Completed" ? true : false,
          },
        });
        setTimeout(() => {
          handleShowAlert();
          getViewProjectDetailsById(body?.requestId);
          getViewProjectMilestoneDetailsById(body?.requestId);
          displayProjectComments(body?.requestId);
          // getOnboardingInformationById(body.requestId);
          // getOnboardingRequestProductId(body.requestId, body.environment);
        }, 1000);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        // const errorStatus = error.response.status;
        dispatch({
          type: PROJECT_PRODUCTS_CANCEL_ERROR,
          payload: { ...state, errorMsg },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const projectRequestDelete = async (body,navigate) => {
    try {
      dispatch({ type: PROJECT_PRODUCTS_DELETE_BEGIN, payload: { ...state } });
      const response = await axiosInstance.post(
        projectApi.projectRequestsDeleteAPI(),
        { ...body, userId: getUserId() }
      );
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: PROJECT_PRODUCTS_DELETE_SUCCESS,
          payload: {
            ...state,
            data: data,
          },
        });
        successNotify("Project Deleted Successfully");
        // navigate("/v2/projects");
        navigate?.onSuccess?.();
        setTimeout(() => {
          handleShowAlert();
          // getViewProjectMilestoneDetailsById(body?.requestId)
          // getOnboardingInformationById(body.requestId);
          // getOnboardingRequestProductId(body.requestId, body.environment);
        }, 100);
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        // const errorStatus = error.response.status;
        dispatch({
          type: PROJECT_PRODUCTS_DELETE_ERROR,
          payload: { ...state, errorMsg },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateProjectTags = async (id, data, updatedData) => {
    try {
      dispatch({
        type: UPDATE_PROJECT_TAGS_REQUEST_BEGIN,
        payload: { ...state },
      });

      const response = await axiosInstance.patch(
        projectApi.updateProjectTagsAPI(id),
        data
      );
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_PROJECT_TAGS_REQUEST_SUCCESS,
          payload: {
            ...state,
            data: responseData,
            updatedLabelData: updatedData,
          },
        });
        notifySuccess(responseData?.message);
      }
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECT_TAGS_REQUEST_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
        notifyError(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, [100]);
      }
    }
  };

  const displayProjectAuditLogsDetails = async (query = 0, range = "0-49") => {
    dispatch({
      type: PROJECT_PRODUCTS_AUDITLOGS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        // enrichmentApi.getAllenrichmentRequest(),{params: query || {},crossdomain: true,headers:{range: range}}
        projectApi.projectRequestAuditLogs(query),
        { crossdomain: true, headers: { range: range } }
      );
      let datas = response.data;
      dispatch({
        type: PROJECT_PRODUCTS_AUDITLOGS_SUCCESS,
        payload: {
          ...state,
          datas,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const errorMsg = error.response.data;
        dispatch({
          type: PROJECT_PRODUCTS_AUDITLOGS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };

  const displayProjectEmailLogsDetails = async (query = 0, range = "0-49") => {
    dispatch({
      type: PROJECT_PRODUCTS_EMAILLOGS_BEGIN,
      payload: { ...state },
    });

    try {
      const response = await axiosInstance.get(
        projectApi.projectRequestEmailLogs(query),
        { crossdomain: true, headers: { range: range } }
      );
      let datas = response.data;
      dispatch({
        type: PROJECT_PRODUCTS_EMAILLOGS_SUCCESS,
        payload: {
          ...state,
          datas,
        },
      });
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        // console.error("Error fetching enrichment request:", error);
        const errorMsg = error.response.data;
        dispatch({
          type: PROJECT_PRODUCTS_EMAILLOGS_ERROR,
          payload: {
            ...state,
            errorMsg,
          },
        });
      }
    }
  };

  const displayDynamicProjectSetupsListRequest = async (
    {
      query = {},
      loadingKey = "isProjectSetupsListLoading",
      dataKey = "projectSetupsListData",
      apiFn = projectSetupAPI.projectTagsList,
    },
    range
  ) => {
    // console.log("apiFun", apiFn);
    // Set loading state
    dispatch({
      type: GET_DYNAMIC_PROJECTS_SETUPS_LIST_BEGIN,
      payload: {
        ...state,
        [loadingKey]: true,
        [dataKey]: [],
      },
    });

    try {
      const response = await axiosInstance.get(apiFn, {
        params: query || {},
        crossdomain: true,
        headers: { range },
      });

      const data = response.data;
      // Success dispatch
      dispatch({
        type: GET_DYNAMIC_PROJECTS_SETUPS_LIST_SUCCESS,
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
        type: GET_DYNAMIC_PROJECTS_SETUPS_LIST_ERROR,
        payload: {
          ...state,
          [loadingKey]: false,
          errorMsg,
        },
      });
    }
  };

  const createProjectSetupsRequest = async (
    name,
    data,
    loadingKey,
    handleClose,
    apiFn
  ) => {
    try {
      dispatch({
        type: CREATE_NEW_PROJECTS_SETUPS_BEGIN,
        payload: {
          [loadingKey]: false,
        },
      });

      const response = await axiosInstance.post(apiFn(), data);
      const responseData = response.data;
      if (response.status === 201 || response.status === 200) {
        dispatch({
          type: CREATE_NEW_PROJECTS_SETUPS_SUCCESS,
          payload: {
            [loadingKey]: false,
          },
        });
        // displayOnboardingListSearchFilterOption({filterName:"APIID",filter:""},"0-24",onboardingProductSetupAPI.optionSearchFilterList())
        // displayOnboardingListSearchFilterOption({filterName:"NAME",filter:""},"0-24",onboardingProductSetupAPI.optionSearchFilterList())
        // displayDynamicOnboardingRequest({
        //   query: { userId: getUserId() },
        //   loadingKey: "isOnboardingProductSetupListLoading",
        //   dataKey: "onboardingProductSetupListData",
        //   apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
        // })
        // displayDynamicOnboardingRequest({
        // query: { userId: getUserId() },
        // loadingKey: "isOnboardingLaraMessageSetupListLoading",
        // dataKey: "onboardingLaraMessageSetupListData",
        // apiFn: onboardingLaraMessageSetupAPI.getOnboardingLaraMessageSetupsDetailsAPI,
        // })
        if (name === "tags") {
          displayDynamicProjectSetupsListRequest({
            query: { ...state.projectsTagsSetupListQuery, userId: getUserId() },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectTagsList(),
          });
        }
        if (name === "products") {
          displayDynamicProjectSetupsListRequest({
            query: {
              ...state.projectsProductSetupListQuery,
              userId: getUserId(),
            },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectProductList(),
          });
        }
        if (name === "milestones") {
          displayDynamicProjectSetupsListRequest({
            query: {
              ...state.projectsMilestoneSetupListQuery,
              userId: getUserId(),
            },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectMilestoneList(),
          });
        }

        successNotify(responseData);
        handleClose();
      }
      setTimeout(() => {
        handleShowAlert();
      }, 1000);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: CREATE_NEW_PROJECTS_SETUPS_ERROR,
          payload: {
            [loadingKey]: false,
          },
        });
        errorNotify(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const updateProjectsSetupRequest = async (
    name,
    id,
    data,
    loadingKey,
    handleClose,
    apiFn,
    metaData
  ) => {
    try {
      dispatch({
        type: UPDATE_PROJECTS_SETUPS_REQUEST_BEGIN,
        payload: { [loadingKey]: true },
      });

      const response = await axiosInstance.patch(apiFn(id), data);
      const responseData = response.data;
      if (response.status === 200) {
        dispatch({
          type: UPDATE_PROJECTS_SETUPS_REQUEST_SUCCESS,
          payload: {
            [loadingKey]: false,
          },
        });
        // console.log("responseData",responseData);
        successNotify(responseData);
        handleClose();

        if (name === "tags") {
          displayDynamicProjectSetupsListRequest({
            query: { ...state.projectsSetupListQuery, userId: getUserId() },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectTagsList(),
          });
        }
        if (name === "products") {
          displayDynamicProjectSetupsListRequest({
            query: { ...state.projectsSetupListQuery, userId: getUserId() },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectProductList(),
          });
        }
        if (name === "milestones") {
          displayDynamicProjectSetupsListRequest({
            query: { ...state.projectsSetupListQuery, userId: getUserId() },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectMilestoneList(),
          });
        }
      }
      setTimeout(() => {
        handleShowAlert();
      }, 100);
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data;
        dispatch({
          type: UPDATE_PROJECTS_SETUPS_REQUEST_ERROR,
          payload: {
            [loadingKey]: false,
          },
        });
        errorNotify(errorMsg[0]);
        setTimeout(() => {
          handleShowAlert();
        }, 100);
      }
    }
  };

  const deleteProjectsSetupRequest = async (name, body, apiFn, onClose) => {
    dispatch({
      type: DELETE_PROJECTS_SETUP_BEGIN,
      payload: { ...state },
    });
    try {
      const response = await axiosInstance.delete(apiFn(body?.id));
      const data = response.data;
      if (response.status === 200) {
        dispatch({
          type: DELETE_PROJECTS_SETUP_SUCCESS,
          payload: {
            ...state,
            data,
          },
        });
        //  displayDynamicOnboardingRequest({
        //   query: { userId: getUserId() },
        //   loadingKey: "isOnboardingProductSetupListLoading",
        //   dataKey: "onboardingProductSetupListData",
        //   apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
        // })
        if (name === "tags") {
          displayDynamicProjectSetupsListRequest({
            query: { ...state.projectsTagsSetupListQuery, userId: getUserId() },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectTagsList(),
          });
        }
        if (name === "products") {
          displayDynamicProjectSetupsListRequest({
            query: {
              ...state.projectsProductSetupListQuery,
              userId: getUserId(),
            },
            loadingKey: "isProjectsSetupsListLoading",
            dataKey: "projectSetupsListData",
            apiFn: projectSetupAPI.projectProductList(),
          });
          
        }
        if (name === "milestone") {
            displayDynamicProjectSetupsListRequest({
              query: {
                ...state.projectsMilestoneSetupListQuery,
                userId: getUserId(),
              },
              loadingKey: "isProjectsSetupsListLoading",
              dataKey: "projectSetupsListData",
              apiFn: projectSetupAPI.projectMilestoneList(),
            });
          }
        successNotify(data);
        onClose();
      }
    } catch (error) {
      if (!error.response) {
        dispatch({ type: ERR_NETWORK });
      } else {
        const errorMsg = error.response.data[0];
        dispatch({
          type: DELETE_PROJECTS_SETUP_ERROR,
        });
        errorNotify(errorMsg);
        setTimeout(() => {
          handleShowAlert();
        }, 1000);
      }
    }
  };

  const displayDynamicProjectSetupsFiltersListRequest = async (
    { query = {}, apiFn = projectSetupAPI.projectProductFilters },
    range
  ) => {
    // Set loading state
    dispatch({
      type: GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_BEGIN,
      payload: {
        ...state,
        [query?.filterName]: true,
        // [dataKey]: [],
      },
    });

    try {
      const response = await axiosInstance.get(apiFn, {
        params: query || {},
        crossdomain: true,
        headers: { range },
      });

      const data = response.data;
      // Success dispatch
      dispatch({
        type: GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_SUCCESS,
        payload: {
          ...state,
          data: data?.data ? data?.data : data,
          filterName: query?.filterName,
        },
      });
    } catch (error) {
      const errorMsg = error?.response?.data || error.message;

      // Error dispatch
      dispatch({
        type: GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_ERROR,
        payload: {
          ...state,
          [query?.filterName]: false,
        },
      });
    }
  };

  // dynamic projects list query
  const handleDynamicProjectsListQueryChange = (key, action, value) => {
    const payload = { key, name: action?.name || "", value };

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
      case "all-clear":
        dispatch({ type: HANDLE_DYNAMIC_FILTER_CHANGE_ALL_CLEAR, payload });
        break;

      default:
        break;
    }
  };

  const contextValue = useMemo(
    () => ({
      ...state,
      displayAllProjectDetails,
      handleFilterQuery,
      projectListFilterOption,
      getProjectMilestonesOption,
      projectListSearchFilterOption,

      getProjectListStatus,
      displayAllProjectListDetails,
      getProjectListDetailsWithQuery,
      getCustomColumnListDetails,
      updateCustomColumn,
      updateProjectHighLights,
      updateProjectAttentionPoints,
      createNewOnboardingRequest,

      handleProjectListQueryChange,
      handleProjectListAllClearChange,
      getPlatfromAndPartnerBPCode,

      getViewProjectDetailsById,
      getViewProjectMilestoneDetailsById,
      getUpdatedViewProjectMilestoneDetailsById,
      updateViewProjectMilestone,
      updateViewProjectSkipMilestone,
      updateNewProjectRequest,

      addProjectComments,
      displayProjectComments,
      editProjectComments,

      getProjectsAttachment,
      deleteProjectsAttachment,
      getAttachmentDownload,

      updateProjectWeather,
      updateProjectMarkAsDelayed,
      updateProjectRemoveMarkAsDelayed,

      updateSwitchProjectMilestone,
      duplicateNewProjectRequest,
      projectRequestBlock,
      projectRequestUnBlock,
      projectRequestCancel,
      projectRequestDelete,

      updateProjectTags,

      displayProjectAuditLogsDetails,
      displayProjectEmailLogsDetails,

      displayDynamicProjectSetupsListRequest,
      updateProjectsSetupRequest,
      createProjectSetupsRequest,
      deleteProjectsSetupRequest,
      handleDynamicProjectsListQueryChange,
      displayDynamicProjectSetupsFiltersListRequest,
    }),
    [
      state,
      displayAllProjectDetails,
      handleFilterQuery,
      projectListFilterOption,
      getProjectMilestonesOption,
      projectListSearchFilterOption,

      getProjectListStatus,
      displayAllProjectListDetails,
      getProjectListDetailsWithQuery,
      getCustomColumnListDetails,
      updateCustomColumn,
      updateProjectHighLights,
      updateProjectAttentionPoints,
      createNewOnboardingRequest,

      handleProjectListQueryChange,
      handleProjectListAllClearChange,
      getPlatfromAndPartnerBPCode,

      getViewProjectDetailsById,
      getViewProjectMilestoneDetailsById,
      getUpdatedViewProjectMilestoneDetailsById,
      updateViewProjectMilestone,
      updateViewProjectSkipMilestone,
      updateNewProjectRequest,

      addProjectComments,
      displayProjectComments,
      editProjectComments,

      getProjectsAttachment,
      deleteProjectsAttachment,
      getAttachmentDownload,

      updateProjectWeather,
      updateProjectMarkAsDelayed,
      updateProjectRemoveMarkAsDelayed,

      updateSwitchProjectMilestone,

      duplicateNewProjectRequest,
      projectRequestBlock,
      projectRequestUnBlock,
      projectRequestCancel,
      projectRequestDelete,

      updateProjectTags,

      displayProjectAuditLogsDetails,
      displayProjectEmailLogsDetails,

      displayDynamicProjectSetupsListRequest,
      updateProjectsSetupRequest,
      createProjectSetupsRequest,
      deleteProjectsSetupRequest,
      handleDynamicProjectsListQueryChange,
      displayDynamicProjectSetupsFiltersListRequest,
    ]
  );

  return (
    <ProjectContext.Provider value={contextValue}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjectContext = () => {
  return useContext(ProjectContext);
};
export { ProjectProvider };
