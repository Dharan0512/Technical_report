import {
  DISPLAY_ALL_PROJECT_DETAILS_BEGIN,
  DISPLAY_ALL_PROJECT_DETAILS,
  DISPLAY_ALL_PROJECT_DETAILS_ERROR,
  HANDLE_PROJECT_FILTER,
  HANDLE_PROJECT_FILTER_CLEAR,
  GET_PROJECTLIST_OPTION_BEGIN,
  GET_PROJECTLIST_OPTION,
  GET_PROJECTLIST_OPTION_ERROR,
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
  ERR_NETWORK,
  ERR_NETWORK_CLEAR,
  ERR_NETWORK_SHOW,
  HANDLE_ALERT,
  HANDLE_FILTER_CHANGE,
  HANDLE_FILTER_CHANGE_CLEAR,
  HANDLE_FILTER_CHANGE_ALL_CLEAR,
  HANDLE_INPUT_CHANGE,
  DISPLAY_PROJECT_LIST_DETAILS_BEGIN,
  DISPLAY_PROJECT_LIST_DETAILS_SUCCESS,
  DISPLAY_PROJECT_LIST_DETAILS_ERROR,
  GET_PROJECTLIST_SEARCH_OPTION_BEGIN,
  GET_PROJECTLIST_SEARCH_OPTION_SUCCESS,
  GET_PROJECTLIST_SEARCH_OPTION_ERROR,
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
  UPDATE_PROJECT_HIGHLIGHTS_BEGIN,
  UPDATE_PROJECT_HIGHLIGHTS_SUCCESS,
  UPDATE_PROJECT_HIGHLIGHTS_ERROR,
  UPDATE_PROJECT_ATTENTION_POINTS_BEGIN,
  UPDATE_PROJECT_ATTENTION_POINTS_SUCCESS,
  UPDATE_PROJECT_ATTENTION_POINTS_ERROR,
  DISPLAY_PROJECT_MILESTONE_DETAILS_BEGIN,
  DISPLAY_PROJECT_MILESTONE_DETAILS_SUCCESS,
  DISPLAY_PROJECT_MILESTONE_DETAILS_ERROR,
  UPDATE_PROJECT_MILESTONE_BEGIN,
  UPDATE_PROJECT_MILESTONE_SUCCESS,
  UPDATE_PROJECT_MILESTONE_ERROR,
  UPDATE_PROJECT_SKIP_MILESTONE_BEGIN,
  UPDATE_PROJECT_SKIP_MILESTONE_SUCCESS,
  UPDATE_PROJECT_SKIP_MILESTONE_ERROR,
  UPDATE_PROJECT_REQUEST_BEGIN,
  UPDATE_PROJECT_REQUEST_SUCCESS,
  UPDATE_PROJECT_REQUEST_ERROR,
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
DELETE_PROJECT_ATTACHMENT_BEGIN,DELETE_PROJECT_ATTACHMENT_SUCCESS,DELETE_PROJECT_ATTACHMENT_ERROR,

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
GET_PROJECT_MILESTONE_LIST_ERROR,

PROJECT_PRODUCTS_BLOCK_BEGIN,
PROJECT_PRODUCTS_BLOCK_SUCCESS,
PROJECT_PRODUCTS_BLOCK_ERROR,

PROJECT_PRODUCTS_UNBLOCK_BEGIN,
PROJECT_PRODUCTS_UNBLOCK_SUCCESS,
PROJECT_PRODUCTS_UNBLOCK_ERROR,

PROJECT_PRODUCTS_CANCEL_BEGIN,
PROJECT_PRODUCTS_CANCEL_SUCCESS,
PROJECT_PRODUCTS_CANCEL_ERROR,

UPDATE_PROJECT_TAGS_REQUEST_BEGIN,
UPDATE_PROJECT_TAGS_REQUEST_SUCCESS,
UPDATE_PROJECT_TAGS_REQUEST_ERROR,

PROJECT_PRODUCTS_EMAILLOGS_BEGIN,
PROJECT_PRODUCTS_EMAILLOGS_SUCCESS,
PROJECT_PRODUCTS_EMAILLOGS_ERROR,

PROJECT_PRODUCTS_AUDITLOGS_BEGIN,
PROJECT_PRODUCTS_AUDITLOGS_SUCCESS,
PROJECT_PRODUCTS_AUDITLOGS_ERROR,

PROJECT_PRODUCTS_DELETE_BEGIN,
PROJECT_PRODUCTS_DELETE_SUCCESS,
PROJECT_PRODUCTS_DELETE_ERROR,
GET_PROJECTLIST_OPTION_SUCCESS,
GET_PROJECTLIST_OPTION_LIST_SUCCESS,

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


    GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_BEGIN,
    GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_SUCCESS,
    GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_ERROR,
} from "./projectAction";

const projectReducer = (state, action) => {
  if (action.type === HANDLE_ALERT) {
    return {
      ...state,
      showAlert: false,
      alertMsg: [],
      setColor: "",

      newProjectRequestId: false,
      projectHightLightMsg: "",
      projectAttentionPointsMsg: "",
      isProjectHighlighLoading: false,
      isProjectAttentionLoading: false,
    };
  }

  if (action.type === DISPLAY_ALL_PROJECT_DETAILS_BEGIN) {
    return {
      ...state,
      isProjectListLoading: true,
    };
  }

  if (action.type === DISPLAY_ALL_PROJECT_DETAILS) {
    return {
      ...state,
      isListLoading: false,
      dataList: action.payload.data.data,
      dataListCount: action.payload.data.count,
    };
  }

  if (action.type === DISPLAY_ALL_PROJECT_DETAILS_ERROR) {
    return {
      ...state,
      isProjectListLoading: false,
    };
  }

  if (action.type === DISPLAY_PROJECT_LIST_DETAILS_BEGIN) {
    return {
      ...state,
      isProjectTableListLoading: true,
      // projectsViewSelection: "",
      // projectsColumnList: [],
      projectsTableDataList: [],
      // totalProjectsCount: 0,
      projectsCount: 0,
    };
  }

  if (action.type === DISPLAY_PROJECT_LIST_DETAILS_SUCCESS) {
    const { view, columns, data, count } = action.payload.data;

    return {
      ...state,
      // projectsViewSelection: view,
      // projectsColumnList: updatedColumns,
      projectsTableDataList: data,
      // totalProjectsCount: count,
      projectsCount: count,
      isProjectTableListLoading: false,
    };
  }

  if (action.type === DISPLAY_PROJECT_LIST_DETAILS_ERROR) {
    return {
      ...state,
      isProjectTableListLoading: false,
      projectsTableDataList: [],
      projectsCount: 0,
      // totalProjectsCount: 0,
    };
  }

  if (action.type === HANDLE_PROJECT_FILTER) {
    return {
      ...state,
      projectListQuery: {
        ...state.projectListQuery,
        [action.payload.type]: action.payload.value,
      },
      // getAllEnrichmentData: [],
      // getAllEnrichmentDataCount: 0
    };
  }

  if (action.type === HANDLE_PROJECT_FILTER_CLEAR) {
    let queryList = { ...state.projectListQuery };
    if (action.payload.type in queryList) {
      queryList = Object.keys(queryList).reduce((acc, key) => {
        if (key !== action.payload.type) {
          acc[key] = queryList[key];
        }
        return acc;
      }, {});
    }
    return {
      ...state,
      projectListQuery: queryList,
      // getAllEnrichmentData: [],
      // getAllEnrichmentDataCount: 0
    };
  }

  if (action.type === GET_PROJECTLIST_OPTION_BEGIN) {
    return {
      ...state,
      isProjectFilterLoading: true,
    };
  }

  if (action.type === GET_PROJECTLIST_OPTION) {
    return {
      ...state,
      isProjectFilterLoading: true,
      // isProjectListLoading: true,
      projectFilterTypeList: action.payload.type,
      projectFilterPrioritesList: action.payload.priorities,
      projectProductsFilterList: action.payload.products,
      projectProductsNestedFilterList: action.payload.nestedProducts,
      projectAPIProductsNestedFilterList: action.payload.nestedAPIProducts,
      projectEDIProductsNestedFilterList: action.payload.nestedEDIProducts,
      projectStatusFilterList: action.payload.projectStatuses,
      projectFilterMilestone: action.payload.projectMilestones,
      projectFilterTags: action.payload.projectTags?.map(t => ({label: t.name, value: t.id})),
      channelTypeOptionList: action.payload.channelType,
      projectRegionFilterList: action.payload.projectRegionList,
      projectChannelFilterList: action.payload.projectChannelList,
      projectWeatherFilterList: action.payload.weather,

      teamListOptions: action.payload.teamList,
      geoScopeListOptions: action.payload.geoScopeList,
      cateogryListOptions: action.payload.categoryList,
      messageListOptions: action.payload.messageTypeList,
      segmentListOptions: action.payload.segmentList,
      carrierListOptions: action.payload.carrierList,
      weatherListOptions: action.payload.weatherList,
      integrationTypeListOptions: action.payload.integrationType,
      workloadsListOptions: action.payload.workloadsList,
     
    };
  }

  if(action.type === GET_PROJECTLIST_OPTION_SUCCESS){
    return{
      ...state,
       isProjectFilterLoading: false,
      isProjectListLoading: false,
    }
  }
  if(action.type === GET_PROJECTLIST_OPTION_ERROR){
    return{
      ...state,
       isProjectFilterLoading: false,
      isProjectListLoading: false,
    }
  }

  if (action.type === GET_PROJECT_MILESTONE_LIST_BEGIN) {
    return {
      ...state,
      isProjectFilterLoading: true,
      projectFilterMilestone:[]
    };
  }

  if (action.type === GET_PROJECT_MILESTONE_LIST) {
    return {
      ...state,
      projectFilterMilestone: action.payload.projectMilestones,
    };
  }
  if (action.type === GET_PROJECT_MILESTONE_LIST_ERROR) {
    return {
      ...state,
      projectFilterMilestone: [],
    };
  }
  if (action.type === GET_PROJECTLIST_OPTION_ERROR) {
    return {
      ...state,
      isProjectFilterLoading: false,
    };
  }

  if (action.type === GET_PROJECT_STATUS_DETAILS_BEGIN) {
    return {
      ...state,
      isProjectStatusLoading: true,
      productStatusDetails: [],
      totalProjectsCount: 0,
    };
  }
  if (action.type === GET_PROJECT_STATUS_DETAILS_SUCCESS) {
    return {
      ...state,
      productStatusDetails: action.payload.data,
      totalProjectsCount: action.payload.count,
      isProjectStatusLoading: false,
    };
  }
  if (action.type === GET_PROJECT_STATUS_DETAILS_ERROR) {
    return {
      ...state,
      productStatusDetails: [],
      totalProjectsCount: 0,
      isProjectStatusLoading: false,
    };
  }

  if (action.type === ERR_NETWORK) {
    return {
      ...state,
      triggerPageNotFound: true,
    };
  }
  if (action.type === ERR_NETWORK_SHOW) {
    return {
      ...state,
      triggerPageNotFound: true,
    };
  }
  if (action.type === ERR_NETWORK_CLEAR) {
    return {
      ...state,
      triggerPageNotFound: false,
    };
  }
  if (action.type === DISPLAY_ALL_PROJECT_LIST_DETAILS_BEGIN) {
    return {
      ...state,
      isProjectListLoading: true,
      projectsViewSelection: "",
      projectsColumnList: [],
      projectsTableDataList: [],
      // totalProjectsCount: 0,
    };
  }
  if (action.type === DISPLAY_ALL_PROJECT_LIST_DETAILS_SUCCESS) {
    const { view, columns, data, count } = action.payload.data;
    const [firstCol, ...restColumns] = columns;
    let updatedColumns = [];

    updatedColumns = [...columns, "VIEW"];
    return {
      ...state,
      projectsViewSelection: view,
      // projectsColumnList: [...restColumns,"VIEW"],
      projectsColumnList: updatedColumns,
      // totalProjectsCount: count,
      projectsTableDataList: data,
      isProjectListLoading: false,
    };
  }

  if (action.type === DISPLAY_ALL_PROJECT_LIST_DETAILS_ERROR) {
    return {
      ...state,
      projectsViewSelection: "",
      projectsColumnList: [],
      projectsTableDataList: [],
      projectsCount: 0,
      alertMsg: [action.payload.errorMsg],
      setColor: "red",
      showAlert: true,
      isProjectListLoading: false,
      isCustomColumnOpen: action.payload.isCustomColumnErrorStatus,
      // totalProjectsCount: 0,
    };
  }

  if (action.type === DISPLAY_CUSTOM_COLUMNS_LIST_BEGIN) {
    return {
      ...state,
      isCustomColumnLoading: true,
    };
  }

  if (action.type === DISPLAY_CUSTOM_COLUMNS_LIST_SUCCESS) {
    return {
      ...state,
      customColumnListDetails: action.payload.data,
      isCustomColumnLoading: false,
    };
  }

  if (action.type === DISPLAY_CUSTOM_COLUMNS_LIST_ERROR) {
    return {
      ...state,
      isCustomColumnLoading: false,
    };
  }

  if (action.type === UPDATE_CUSTOM_COLUMNS_LIST_BEGIN) {
    return {
      ...state,
      isUpdateCustomColumnLoading: true,
    };
  }

  if (action.type === UPDATE_CUSTOM_COLUMNS_LIST_SUCCESS) {
    return {
      ...state,
      showAlert: true,
      alertMsg: [action.payload.successMsg],
      setColor: "green",
      isUpdateCustomColumnLoading: false,
    };
  }

  if (action.type === UPDATE_CUSTOM_COLUMNS_LIST_ERROR) {
    return {
      ...state,
      alertMsg: [action.payload.errorMsg],
      setColor: "red",
      showAlert: true,
      isUpdateCustomColumnLoading: false,
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE) {
    const key = Object.keys(action.payload);
    let value = "";
    if (action.payload[key].value) {
      value = action.payload[key].value || "";
    } else {
      value =
        (action.payload[key].length >= 1 &&
          action.payload[key]?.map((id) => id.value).join(",")) ||
        action.payload[key].label;
    }
    //   const value = action.payload[key].value
    return {
      ...state,
      projectListColumnQuery: {
        ...state.projectListColumnQuery,
        [key]: value,
      },
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE_CLEAR) {
    const key = Object.keys(action.payload)[0];
    let queryList = { ...state.projectListColumnQuery };
    const { [key]: removedKey, ...updatedObj } = queryList;

    return {
      ...state,
      projectListColumnQuery: updatedObj,
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE_ALL_CLEAR) {
    return {
      ...state,
      // projectListColumnQuery: getProjectListRole() || {},
      projectListColumnQuery: {},
    };
  }

  if (action.type === HANDLE_INPUT_CHANGE) {
    const key = Object.keys(action.payload);
    return {
      ...state,
      projectListColumnQuery: {
        ...state.projectListColumnQuery,
        [key]: action.payload[key],
      },
    };
  }

  if (action.type === GET_PROJECTLIST_SEARCH_OPTION_BEGIN) {
    return {
      ...state,
      [`${action.payload.filterKey}Loading`]: true,
      // isProjectFilterLoading:true,
    };
  }

  // if (action.type === GET_PROJECTLIST_SEARCH_OPTION_SUCCESS) {
  //   console.log("action.payload.data", action.payload.data?.length);
  //   return {
  //     ...state,
  //     [`${action.payload.filterKey}ListOption`]:
  //       action.payload.data?.map((e) => ({ value: e.id, label: e.value })) ||
  //       [],
  //     [`${action.payload.filterKey}Loading`]: false,
  //     // isProjectFilterLoading:false,
  //   };
  // }

  if (action.type === GET_PROJECTLIST_SEARCH_OPTION_SUCCESS) {
  const rawData = action.payload.data || [];
  const maxOptions = 5000; // limit to first 1000 options for performance
  const slicedData = rawData.length > maxOptions ? rawData.slice(0, maxOptions) : rawData;

  return {
    ...state,
    [`${action.payload.filterKey}ListOption`]: slicedData.map((e) => ({
      value: e.id,
      label: e.value,
    })),
    [`${action.payload.filterKey}Loading`]: false,
  };
}

if(action.type === GET_PROJECTLIST_OPTION_LIST_SUCCESS){
    const rawData = action.payload.data || [];
  const maxOptions = 5000; // limit to first 1000 options for performance
  const slicedData = rawData.length > maxOptions ? rawData.slice(0, maxOptions) : rawData;

  return {
    ...state,
    [`${action.payload.filterKey}ListOption`]: slicedData.map((e) => ({
      value: e.id,
      label: e.value,
    })),
    [`${action.payload.filterKey}Loading`]: false,
  };
}

  if (action.type === GET_PROJECTLIST_SEARCH_OPTION_ERROR) {
    return {
      ...state,
      [`${action.payload.filterKey}Loading`]: false,
      // isProjectFilterLoading:false,
    };
  }

  
    if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_BEGIN){
      return{
          ...state,
          [`${action.payload.filterName}Loading`]: true,
      }
    }
    if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_SUCCESS){
      return{
          ...state,
          [`${action.payload.filterName}ListOption`]: action.payload.data?.map((e) => ({
      value: e.value,
      label: e.name,
    })),
      }
    }
    if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_FILTER_OPTIONS_LIST_ERROR){
      return{
          ...state,
          [`${action.payload.filterName}Loading`]: false,
          // [`${action.payload.filterKey}ListOption`]: [],
      }
    }

  if (action.type === CREATE_NEW_PROJECTS_REQUEST_BEGIN) {
    return {
      ...state,
      isNewProjectsRequestLoading: true,
    };
  }
  if (action.type === CREATE_NEW_PROJECTS_REQUEST_SUCCESS) {
    return {
      ...state,
      newProjectRequestId: action.payload.data.requestId,
      setColor: "green",
      isNewProjectsRequestLoading: false,
    };
  }
  if (action.type === CREATE_NEW_PROJECTS_REQUEST_ERROR) {
    return {
      ...state,
      isNewProjectsRequestLoading: false,
      setColor: "red",
    };
  }

  if (action.type === GET_PROJECTFORM_FILTEROPTION_BEGIN) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: true,
    };
  }
  if (action.type === GET_PROJECTFORM_FILTEROPTION_SUCCESS) {
    return {
      ...state,
      // [`${action.payload.filterKey}Option`]: action.payload.data?.map((e) => ({ value: e.id, label: e.value })) || [],
      [`${action.payload.filterKey}Option`]: action.payload.data,
      [`is${action.payload.filterKey}Loading`]: true,
    };
  }
  if (action.type === GET_PROJECTFORM_FILTEROPTION_ERROR) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: true,
    };
  }
  if (action.type === GET_PROJECTFORM_FILTEROPTION_CLEAR) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: true,
    };
  }

  // view details
  if (action.type === DISPLAY_PROJECT_DETAILS_BEGIN) {
    return {
      ...state,
      viewProjectsDetailsLoading: true,
      viewProjectsDetails: [],
    };
  }
  if (action.type === DISPLAY_PROJECT_DETAILS_SUCCESS) {
    return {
      ...state,
      viewProjectsDetails: action.payload.data,
      viewProjectsDetailsLoading: false,
    };
  }
  if (action.type === DISPLAY_PROJECT_DETAILS_ERROR) {
    return {
      ...state,
      viewProjectsDetailsLoading: false,
      viewProjectsDetails: [],
    };
  }

  if (action.type === UPDATE_PROJECT_HIGHLIGHTS_BEGIN) {
    return {
      ...state,
      isProjectHighlighLoading: true,
      projectHightLightMsg: "",
    };
  }
  if (action.type === UPDATE_PROJECT_HIGHLIGHTS_SUCCESS) {
    return {
      ...state,
      projectHightLightMsg: action.payload.successMsg,
      // setColor: action.payload.setColor,
      viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        highlights: action.payload.highlight,
      },
      isProjectHighlighLoading: false,
    };
  }
  if (action.type === UPDATE_PROJECT_HIGHLIGHTS_ERROR) {
    return {
      ...state,
      // projectHightLightMsg: action.payload.errorMsg,
      isProjectHighlighLoading: false,
      // setColor: "red",
    };
  }

  if (action.type === UPDATE_PROJECT_ATTENTION_POINTS_BEGIN) {
    return {
      ...state,
      isProjectAttentionLoading: true,
      projectAttentionPointsMsg: "",
    };
  }
  if (action.type === UPDATE_PROJECT_ATTENTION_POINTS_SUCCESS) {
    return {
      ...state,
      projectAttentionPointsMsg: action.payload.successMsg,
      // setColor: action.payload.setColor,
      viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        attentionPoints: action.payload.attentionPoints,
      },
      isProjectAttentionLoading: false,
    };
  }
  if (action.type === UPDATE_PROJECT_ATTENTION_POINTS_ERROR) {
    return {
      ...state,
      isProjectAttentionLoading: false,
      // setColor: "red",
    };
  }
  if (action.type === DISPLAY_PROJECT_MILESTONE_DETAILS_BEGIN) {
    return {
      ...state,
      isProjectMilestoneLoading: true,
    };
  }
  if (action.type === DISPLAY_PROJECT_MILESTONE_DETAILS_SUCCESS) {
    return {
      ...state,
      projectMilestoneDetails: action.payload.data,
      isProjectMilestoneLoading: false,
    };
  }
  if (action.type === DISPLAY_PROJECT_MILESTONE_DETAILS_ERROR) {
    return {
      ...state,
      isProjectMilestoneLoading: false,
    };
  }

  if (action.type === DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_BEGIN) {
    return {
      ...state,
    };
  }
  if (action.type === DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_SUCCESS) {
    return {
      ...state,
      projectMilestoneDetails: action.payload.data
    };
  }
  if (action.type === DISPLAY_PROJECT_UPDATED_MILESTONE_DETAILS_ERROR) {
    return {
      ...state,
    };
  }

  if (action.type === UPDATE_PROJECT_MILESTONE_BEGIN) {
    return {
      ...state,
      isProjectMilestoneProcessLoading: {[action.payload.key]:true},
    };
  }

if (action.type === UPDATE_PROJECT_MILESTONE_SUCCESS) {
  const { highlight, status } = action.payload.data;

  return {
    ...state,
    viewProjectsDetails: {
      ...(state.viewProjectsDetails || {}),
      highlights: highlight?.replace(/\r\n/g, "<br/>"),
      requestInformation: {
        ...(state.viewProjectsDetails?.requestInformation || {}),
        status: { id: status, value: status },
      },
      dates: {
        ...(state.viewProjectsDetails?.dates || {}),
        ...(action.payload.actualStartDate && {
          actualStartDate: action.payload.actualStartDate,
        }),
        ...(action.payload.actualEndDate && {
          actualEndDate: action.payload.actualEndDate,
        }),
      },
    },
    isProjectMilestoneProcessLoading: {
      ...state.isProjectMilestoneProcessLoading,
      [action.payload.key]: false,
    },
  };
}


  if (action.type === UPDATE_PROJECT_MILESTONE_ERROR) {
    return {
      ...state,
      isProjectMilestoneProcessLoading: {[action.payload.key]:false},
    };
  }

  if (action.type === UPDATE_PROJECT_SKIP_MILESTONE_BEGIN) {
    return {
      ...state,
      isProjectSkipMilestoneLoading: {[action.payload.key]:true},
    };
  }
  if (action.type === UPDATE_PROJECT_SKIP_MILESTONE_SUCCESS) {
     const { status } = action.payload.data;
    return {
      ...state,
       viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        requestInformation: {
          ...(state.viewProjectsDetails?.requestInformation || {}),
          status: {id:status,value:status},
        }
      },
      isProjectSkipMilestoneLoading: {[action.payload.key]:false},
    };
  }
  if (action.type === UPDATE_PROJECT_SKIP_MILESTONE_ERROR) {
    return {
      ...state,
      isProjectSkipMilestoneLoading: {[action.payload.key]:false},
    };
  }

  if (action.type === UPDATE_PROJECT_REQUEST_BEGIN) {
    return {
      ...state,
      isUpdateProjectRequestLoading: true,
    };
  }
  if (action.type === UPDATE_PROJECT_REQUEST_SUCCESS) {
    return {
      ...state,
      // showAlert: true,
      // alertMsg: ["Project Request Updated Successfully"],
      // setColor: "green",
      isUpdateProjectRequestLoading: false,
    };
  }
  if (action.type === UPDATE_PROJECT_REQUEST_ERROR) {
    return {
      ...state,
      isUpdateProjectRequestLoading: false,
    };
  }

     if(action.type === ADD_PROJECT_COMMENTS_BEGIN){
    return{
      ...state,
      productCommentList:[],
      isproductCommentLoading: true,
    }
   }
   if(action.type === ADD_PROJECT_COMMENTS_SUCCESS){
    const highlight = action.payload.highlight || state.viewProjectsDetails.highlights;
    const attentionPoints = action.payload.attention || state.viewProjectsDetails.attentionPoints;
    const innerHtmlHightlight = highlight?.replace(/\r\n/g, "<br/>") || action.payload.highlight
     const innerHtmlAttentionPoints = attentionPoints?.replace(/\r\n/g, "<br/>") || action.payload.attention
    return{
      ...state,
      isproductCommentLoading:false,
      showProductCommentAlert : true,
       viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        highlights: `${innerHtmlHightlight}`,
        attentionPoints: `${innerHtmlAttentionPoints}`,
        requestInformation: {
          ...(state.viewProjectsDetails?.requestInformation || {}),
          // status: {id:status,value:status},
        }
      },
      showAlert: true,
      alertMsg: ["Comment added successfully"]
    }
   }
   if(action.type === ADD_PROJECT_COMMENTS_ERROR){
    return{
      ...state,
      isproductCommentLoading:false 
    }
   }

   if(action.type === GET_PROJECT_COMMENTS_BEGIN){
    return{
      ...state,
      isproductCommentLoading: true,
      productCommentList: [],
    }
   }
   if(action.type === GET_PROJECT_COMMENTS_SUCCESS){
    return{
      ...state,
      isproductCommentLoading: false,
      productCommentList: action.payload.comments.data,
    }
   }
   if(action.type === GET_PROJECT_COMMENTS_ERROR){
    return{
      ...state,
      isproductCommentLoading: true,
      productCommentList: [],
    }
   }

   if(action.type === EDIT_PROJECT_COMMENTS_BEGIN){
    return{
      ...state,
      isproductCommentLoading: true,
      productCommentList: [],
    }
   }
   if(action.type === EDIT_PROJECT_COMMENTS_SUCCESS){
    return{
      ...state,
      isproductCommentLoading: false,
      showProductCommentAlert: true,
      showAlert: true,
      alertMsg: ["Comment updated successfully"]
    }
   }
   if(action.type === EDIT_PROJECT_COMMENTS_ERROR){
    return{
      ...state,
      isproductCommentLoading: false,
    }
   }
   if(action.type === GET_PROJECT_ATTACHMENT_BEGIN){
    const {isDelete} = action.payload;
    return{
      ...state,
      isProjectAttachmentLoading:isDelete?false:true,
      // projectAttachmentList: [],
    }
   }
if(action.type === GET_PROJECT_ATTACHMENT_SUCCESS){
  return{
    ...state,
      // projectAttachmentList: [...state.projectAttachmentList,action.payload.attachmentList],
      projectAttachmentList: action.payload.attachmentList,
      isProjectAttachmentLoading:false,
  }
}
if(action.type === GET_PROJECT_ATTACHMENT_ERROR){
  return{
    ...state,
      isProjectAttachmentLoading:false,
      projectAttachmentList: [],
  }
}
if(action.type === DELETE_PROJECT_ATTACHMENT_BEGIN){
  return{
    ...state,
    isProjectAttachmentDeleteLoading: {[action.payload.key]:true},
  }
}
if(action.type === DELETE_PROJECT_ATTACHMENT_SUCCESS){
  const key = action.payload.key;
  return{
    ...state,
    isProjectAttachmentDeleteLoading: {[key]:false},
    projectAttachmentList: state.projectAttachmentList?.filter(file => file.id !== key),
    setColor: "green",
  }
}
if(action.type === DELETE_PROJECT_ATTACHMENT_ERROR){
  return{
    ...state,
    isProjectAttachmentDeleteLoading: {[action.payload.key]:false},
  }
}

if(action.type  ===  GET_PROJECT_ATTACHMENT_DOWNLOAD_BEGIN){
  return{
    ...state,
    isProjectAttachmentDownloading: {[action.payload.key]:true},

  }
}
if(action.type ===  GET_PROJECT_ATTACHMENT_DOWNLOAD_SUCCESS){
  return{
    ...state,
    isProjectAttachmentDownloading: {[action.payload.key]:false},

  }
}
if(action.type  === GET_PROJECT_ATTACHMENT_DOWNLOAD_ERROR){
  return{
    ...state,
    isProjectAttachmentDownloading: {[action.payload.key]:false},

  }
}

if(action.type ===UPDATE_PROJECT_CHANGE_WEATHER_BEGIN){
  return{
    ...state,
    isGenericModalLoading: true,
  }
}
if(action.type ===UPDATE_PROJECT_CHANGE_WEATHER_SUCCESS){
  const {setColor,successMsg,weather} = action.payload;
  return{
    ...state,
     successMsg: successMsg,
      setColor: setColor,
    viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        weather:{id:weather,value:weather},
      },
    isGenericModalLoading: false,
  }
}
if(action.type ===UPDATE_PROJECT_CHANGE_WEATHER_ERROR){
  return{
    ...state,
    isGenericModalLoading: false,
    
  }
}
if(action.type === UPDATE_PROJECT_MARK_AS_DELAYED_BEGIN){
  return{
    ...state,
      isGenericModalLoading: true,
  }
}
if(action.type === UPDATE_PROJECT_MARK_AS_DELAYED_SUCCESS){
  const {setColor,successMsg,attentionPoints} = action.payload;
  const innerHtmlAttentionPoints = attentionPoints.replace(/\r\n/g, "<br/>")
  return{
    ...state,
    successMsg: successMsg,
      setColor: setColor,
    viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        requestInformation:{...state.viewProjectsDetails.requestInformation,delayed:"Y"},
        attentionPoints: `${innerHtmlAttentionPoints}`,
      },
      isGenericModalLoading: false,
  }
}
if(action.type === UPDATE_PROJECT_MARK_AS_DELAYED_ERROR){
  return{
    ...state,
    isGenericModalLoading: false,
  }
}


if(action.type === UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_BEGIN){
  return{
    ...state,
    isGenericModalLoading: true,

  }
}
if(action.type === UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_SUCCESS){
  const {setColor,successMsg,attentionPoints} = action.payload;
  const innerHtmlAttentionPoints = attentionPoints.replace(/\r\n/g, "<br/>")
  return{
    ...state,
    successMsg: successMsg,
      setColor: setColor,
     viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        requestInformation:{...state.viewProjectsDetails.requestInformation,delayed:"N"},
        attentionPoints: `${innerHtmlAttentionPoints}`,
      },
    isGenericModalLoading: false,
  }
}
if(action.type === UPDATE_PROJECT_REMOVE_MARK_AS_DELAYED_ERROR){
  return{
    ...state,
    isGenericModalLoading: false,
  }
}

if(action.type === UPDATE_PROJECT_SWITCH_MILESTONE_BEGIN){
  return{
    ...state,
    isGenericModalLoading: true,
  }
}
if(action.type === UPDATE_PROJECT_SWITCH_MILESTONE_SUCCESS){
  const {setColor,successMsg,status} = action.payload;
  return{
    ...state,
    successMsg: successMsg,
    setColor: setColor,
    viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
        requestInformation: {
          ...(state.viewProjectsDetails?.requestInformation || {}),
          status: {id:status,value:status},
        }
      },
    isGenericModalLoading: false,
  }
}
if(action.type === UPDATE_PROJECT_SWITCH_MILESTONE_ERROR){
  return{
    ...state,
    isGenericModalLoading: false,
  }
}

if(action.type === PROJECT_PRODUCTS_BLOCK_BEGIN){
  return{
    ...state,
    isProjectBlockLoading: true,
  }
}
if(action.type === PROJECT_PRODUCTS_BLOCK_SUCCESS){
  const {status,highlight,weather} = action.payload;
  return{
    ...state,
    showAlert: true,
    setColor: "green",
    viewProjectsDetails: {
        ...(state.viewProjectsDetails || {}),
         weather:{id:weather,value:weather},
        highlights: `${state.viewProjectsDetails?.highlights || ""} \r\n${highlight}`,
        requestInformation: {
          ...(state.viewProjectsDetails?.requestInformation || {}),
          status: {id:status,value:status},
        }
    },
    isProjectBlockLoading: false,
  }
}
if(action.type === PROJECT_PRODUCTS_BLOCK_ERROR){
  return{
    ...state,
    isProjectBlockLoading: false,
    alertMsg: action.payload.errorMsg[0],
    showAlert: true,
    // isProductControlColor: "red",
  }
}

if(action.type === PROJECT_PRODUCTS_UNBLOCK_BEGIN){
  return{
    ...state,
    isProjectBlockLoading: true,
  }

}
if(action.type === PROJECT_PRODUCTS_UNBLOCK_SUCCESS){
  const {status,highlight} = action.payload;
  return{
    ...state,
      showAlert: true,
    isProjectBlockLoading: false,
      viewProjectsDetails: {
      ...(state.viewProjectsDetails || {}),
      highlights: `${state.viewProjectsDetails?.highlights || ""} \r\n${highlight}`,
      requestInformation: {
          ...(state.viewProjectsDetails?.requestInformation || {}),
          status: {id:status,value:status},
      }
    },
    setColor: "green",
  }
}
if(action.type === PROJECT_PRODUCTS_UNBLOCK_ERROR){
  return{
    ...state,
    isProjectBlockLoading: false,
  }
}

if(action.type === PROJECT_PRODUCTS_CANCEL_BEGIN){
  return{
    ...state,
    isProjectBlockLoading: true,
  }
}
if(action.type === PROJECT_PRODUCTS_CANCEL_SUCCESS){
  return{
    ...state,
      alertMsg: "Project Cancelled",
      setColor: "green", //used to close the modal
      showAlert: true,
    isProjectBlockLoading: false,
  }
}
if(action.type === PROJECT_PRODUCTS_CANCEL_ERROR){
  return{
    ...state,
    isProjectBlockLoading: false,
  }
}

if(action.type === UPDATE_PROJECT_TAGS_REQUEST_BEGIN){
  return{
    ...state,
    isTagsUpdateLoading: true,
  }
}
if(action.type === UPDATE_PROJECT_TAGS_REQUEST_SUCCESS){
  const {updatedLabelData} = action.payload;
  return{
    ...state,
    setColor: "green",
     viewProjectsDetails: {
      ...(state.viewProjectsDetails || {}),
      tags: updatedLabelData,
      },
    isTagsUpdateLoading: false,
  }
}
if(action.type === UPDATE_PROJECT_TAGS_REQUEST_ERROR){
  return{
    ...state,
    isTagsUpdateLoading: false,
  }
}

if (action.type === PROJECT_PRODUCTS_EMAILLOGS_BEGIN) {
  return {
    ...state,
    isLogsDetailsLoading: true,
    productEmailLogsList: [],
  };
}

if (action.type === PROJECT_PRODUCTS_EMAILLOGS_SUCCESS) {
  const {data,count,next} = action.payload.datas
  return {
    ...state,
    isLogsDetailsLoading: false,
    productEmailLogsList: action.payload.datas
  };
}

if (action.type === PROJECT_PRODUCTS_EMAILLOGS_ERROR) {
  return {
    ...state,
    isLogsDetailsLoading: false,
    productEmailLogsList: [],
  };
}


if (action.type === PROJECT_PRODUCTS_AUDITLOGS_BEGIN) {
  return {
    ...state,
    isLogsDetailsLoading: true,
    productAuditLogsList: [],
  };
}

if (action.type === PROJECT_PRODUCTS_AUDITLOGS_SUCCESS) {
  const {data,count,next} = action.payload.datas
  return {
    ...state,
    isLogsDetailsLoading: false,
    productAuditLogsList: action.payload.datas,
  };
}

if (action.type === PROJECT_PRODUCTS_AUDITLOGS_ERROR) {
  return {
    ...state,
    isLogsDetailsLoading: false,
    productAuditLogsList: [],
  };
}

if(action.type === PROJECT_PRODUCTS_DELETE_BEGIN){
  return{
    ...state,
    isProjectBlockLoading: true,

  }
}
if(action.type === PROJECT_PRODUCTS_DELETE_SUCCESS){
  return{
    ...state,
    // alertMsg: ["Project Deleted Successfully"],
    // setColor:"green",
    // showAlert: true,
    isProjectBlockLoading: false,
  }
}
if(action.type === PROJECT_PRODUCTS_DELETE_ERROR){
  return{
    ...state,
    isProjectBlockLoading: false,
  }
}

if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_LIST_BEGIN){
    return{
    ...state,
    ...action.payload,
    isProjectsSetupsListLoading: true,
    }
}
if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_LIST_SUCCESS){
    return{
        ...state,
    ...action.payload,
    isProjectsSetupsListLoading: false,
    }
}
if(action.type === GET_DYNAMIC_PROJECTS_SETUPS_LIST_ERROR){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsListLoading: false,
    }
}


if(action.type === UPDATE_PROJECTS_SETUPS_REQUEST_BEGIN){
    return{
        ...state,
        ...action.payload,
        // isProjectsSetupsEditLoading: true
    }
}
if(action.type === UPDATE_PROJECTS_SETUPS_REQUEST_SUCCESS){
    return{
        ...state,
        ...action.payload,
        // isProjectsSetupsEditLoading: false,
    }
}
if(action.type === UPDATE_PROJECTS_SETUPS_REQUEST_ERROR){
    return{
        ...state,
        ...action.payload,
        // isProjectsSetupsEditLoading: false,
    }
}

if(action.type === CREATE_NEW_PROJECTS_SETUPS_BEGIN){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsCreateLoading: true,
    }
}
if(action.type === CREATE_NEW_PROJECTS_SETUPS_SUCCESS){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsCreateLoading: false,
    }
}
if(action.type === CREATE_NEW_PROJECTS_SETUPS_ERROR){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsCreateLoading: false,
    }
}


if(action.type === DELETE_PROJECTS_SETUP_BEGIN){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsDeleteLoading: true,
    }
}
if(action.type === DELETE_PROJECTS_SETUP_SUCCESS){
    return{
        ...state,
        ...action.payload,
        isProjectsSetupsDeleteLoading: false,
    }
}
if(action.type === DELETE_PROJECTS_SETUP_ERROR){
    return{
        ...state,
        isProjectsSetupsDeleteLoading: false,
    }
}

if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE) {
  const { key, name, value } = action.payload;
  // console.log("HANDLE_DYNAMIC_FILTER_CHANGE →", key, name, value);

  return {
    ...state,
    [key]: {
      ...(state[key] || {}),
      // join all values into a single comma-separated string
      [name]: Array.isArray(value)
        ? value.map((v) => v.value ?? v).join(",")
        : value?.value ?? value,
    },
  };
}

if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR) {
  const { key, name } = action.payload;
  // console.log("HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR →", key, name);

  const updatedQuery = { ...(state[key] || {}) };
  delete updatedQuery[name];

  return {
    ...state,
    [key]: updatedQuery,
  };
}

if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE_ALL_CLEAR) {
  const { key} = action.payload;
  // console.log("HANDLE_DYNAMIC_FILTER_CHANGE_ALL_CLEAR →", state);
  return {
    ...state,
    [key]: null,
  };
}

if (action.type === HANDLE_DYNAMIC_INPUT_CHANGE) {
  const { key, name, value } = action.payload;
  // console.log("HANDLE_DYNAMIC_INPUT_CHANGE →", key, name, value);

  return {
    ...state,
    [key]: {
      ...(state[key] || {}),
      [name]: value,
    },
  };
}

};

export default projectReducer;
