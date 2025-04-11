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
} from "./projectAction";

const projectReducer = (state, action) => {
  if (action.type === HANDLE_ALERT) {
    return {
      ...state,
      showAlert: false,
      alertMsg: [],
      setColor: "",

      newProjectRequestId: false,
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
      projectFilterTypeList: action.payload.type,
      projectFilterPrioritesList: action.payload.priorities,
      projectProductsFilterList: action.payload.products,
      projectProductsNestedFilterList: action.payload.nestedProducts,
      projectStatusFilterList: action.payload.projectStatuses,
      projectFilterMilestone: action.payload.projectMilestones,
      projectFilterTags: action.payload.projectTags,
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
      isProjectFilterLoading: false,
      isProjectListLoading: false,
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
      totalProjectsCount: 0,
    };
  }
  if (action.type === DISPLAY_ALL_PROJECT_LIST_DETAILS_SUCCESS) {
    const { view, columns, data, count } = action.payload.data;
    const [firstCol, ...restColumns] = columns;
    let updatedColumns = [];

    // if (firstCol === "ID") {
    //     updatedColumns = [...restColumns, "VIEW"];
    // } else if (firstCol === "LEAD") {
    //     updatedColumns = [firstCol, ...restColumns, "VIEW"];
    // } else {
    updatedColumns = [...columns, "VIEW"];
    // }
    return {
      ...state,
      projectsViewSelection: view,
      // projectsColumnList: [...restColumns,"VIEW"],
      projectsColumnList: updatedColumns,
      totalProjectsCount: count,
      projectsTableDataList: data,
      isProjectListLoading: false,
    };
  }

  if (action.type === DISPLAY_ALL_PROJECT_LIST_DETAILS_ERROR) {
    console.log("reducer error", action.payload.isCustomColumnErrorStatus);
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
      totalProjectsCount: 0,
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
    };
  }

  if (action.type === GET_PROJECTLIST_SEARCH_OPTION_SUCCESS) {
    return {
      ...state,
      [`${action.payload.filterKey}ListOption`]:
        action.payload.data?.map((e) => ({ value: e.id, label: e.value })) ||
        [],
      [`${action.payload.filterKey}Loading`]: false,
    };
  }

  if (action.type === GET_PROJECTLIST_SEARCH_OPTION_ERROR) {
    return {
      ...state,
      [`${action.payload.filterKey}Loading`]: false,
    };
  }

  if(action.type === CREATE_NEW_PROJECTS_REQUEST_BEGIN){
    return{
      ...state,
      isNewProjectsRequestLoading: true,
    }
  }
  if(action.type === CREATE_NEW_PROJECTS_REQUEST_SUCCESS){
    return{
      ...state,
      newProjectRequestId: action.payload.data.requestId,
      setColor:"green",
      isNewProjectsRequestLoading: false,
    }
  }
  if(action.type === CREATE_NEW_PROJECTS_REQUEST_ERROR){
    return{
      ...state,
      isNewProjectsRequestLoading: false,
      setColor:"red",
    }
  }
};

export default projectReducer;
