import {
  DISPLAY_ALL_ENRICHMENT_REQUEST_BEGIN,
  DISPLAY_ALL_ENRICHMENT_REQUEST_ERROR,
  DISPLAY_ALL_ENRICHMENT_REQUEST_CLEAR,
  DISPLAY_ALL_ENRICHMENT_REQUEST,

  HANDLE_COLUMN_CHANGE,
  HANDLE_COLUMN_CHANGE_DEFAULT,
  HANDLE_COLUMN_DRAG_CHANGE,
  HANDLE_LOADER,
  HANDLE_PAGE_LOAD,

  HANDLE_ENRICHMENT_FILTER,
  HANDLE_ENRICHMENT_FILTER_CLEAR,

  HANDLE_ENRICHMENT_FILTER2,
  HANDLE_ENRICHMENT_FILTER2_CLEAR,

  GET_PROJECTLIST_FILTEROPTION_BEGIN,
  GET_PROJECTLIST_FILTEROPTION,
  GET_PROJECTLIST_FILTEROPTION_ERROR,
  GET_PROJECTLIST_BPCODE_FILTEROPTION,
  
  GET_PROJECTLIST_FILTEROPTION_CLEAR,
  GET_ENRICHMENT_FILTER_OPTION_BEGIN,
  GET_ENRICHMENT_FILTER_OPTION,
  GET_ENRICHMENT_FILTER_OPTION_ERROR,

  HANDLE_ENRICHMENT_FORM,
  HANDLE_ENRICHMENT_FORM_CLEAR,

  GET_PLATFORMLIST_DETAILS_FILL,
  GET_PLATFORMLIST_DETAILS_FILL_ERROR,
  GET_PLATFORMLIST_DETAILS_FILL_CLEAR,
  GET_PLATFORM_DETAILS_USING_ID,
  
  GET_PLATFORM_DETAILS_USING_ID_BEGIN,
  GET_PLATFORM_DETAILS_USING_ID_DONE,
  GET_PLATFORM_DETAILS_USING_ID_ERROR,
  GET_PLATFORM_DETAILS_USING_ID_CLEAR,

  GET_PLATFORMLIST_DETAILS_FILL_BEGIN,

  CREATE_NEW_ENRICHMENT_REQ_BEGIN,
  CREATE_NEW_ENRICHMENT_REQ,
  CREATE_NEW_ENRICHMENT_REQ_ERROR,
  CREATE_NEW_ENRICHMENT_REQ_DONE,

  HANDLE_ALERT,
  HANDLE_PROGRESS,
  HANDLE_FALSE_PROGRESS,
  GET_ENRICHMENT_ID_DATA,

  CREATE_NEW_AP_CODE_BEGIN,
  CREATE_NEW_AP_CODE,
  CREATE_NEW_AP_CODE_ERROR,

  EXISTING_AP_CODE_BEGIN,
  EXISTING_AP_CODE_ERROR,
  EXISTING_AP_CODE,
  DISPLAY_AP_CODE_BEGIN,
  DISPLAY_AP_CODE,
  DISPLAY_AP_CODE_ERROR,
  DISPLAY_AP_CODE_CLEAR,

  DISPLAY_ENRICHMENT_PRODUCTS_LIST,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_ERROR,

  CLEAR_ENRICHMENT_DATA,

  ACTIVATE_MESSAGE_SETUP_BEGIN,
  ACTIVATE_MESSAGE_SETUP_ERROR,
  ACTIVATE_MESSAGE_SETUP,

  GROUPL1_PRODUCTS_EXISTING_LIST_BEGIN,
  GROUPL1_PRODUCTS_EXISTING_LIST,
  GROUPL1_PRODUCTS_EXISTING_LIST_ERROR,

  ENRICHMENT_PRODUCTS_BLOCK_BEGIN,
  ENRICHMENT_PRODUCTS_BLOCK,
  ENRICHMENT_PRODUCTS_BLOCK_ERROR,

  ENRICHMENT_PRODUCTS_UNBLOCK_BEGIN,
  ENRICHMENT_PRODUCTS_UNBLOCK,
  ENRICHMENT_PRODUCTS_UNBLOCK_ERROR,

  ENRICHMENT_PRODUCTS_CANCEL_BEGIN,
  ENRICHMENT_PRODUCTS_CANCEL,
  ENRICHMENT_PRODUCTS_CANCEL_ERROR,
  
  CUSTOMER_GROUPING_BEGIN,
  CUSTOMER_GROUPING,
  CUSTOMER_GROUPING_ERROR,

  CUSTOMER_SKIP_GROUPING_BEGIN,
  CUSTOMER_SKIP_GROUPING,
  CUSTOMER_SKIP_GROUPING_ERROR,

  GET_LARA_PLATFORM_OPTION_BEGIN,
  GET_LARA_PLATFORM_OPTION,
  GET_LARA_PLATFORM_OPTION_ERROR,
  GET_LARA_PLATFORM_OPTION_CLEAR,

  GET_PRODUCT_GROUP_OPTION_BEGIN,
  GET_PRODUCT_GROUP_OPTION,
  GET_PRODUCT_GROUP_OPTION_ERROR,

  GET_PRODUCT_GROUP_LIST_BEGIN,
  GET_PRODUCT_GROUP_LIST,
  GET_PRODUCT_GROUP_LIST_ERROR,

  DELETE_PRODUCTS_EXSITING_LIST_ERROR,
  DELETE_PRODUCTS_EXSITING_LIST,
  DELETE_PRODUCTS_EXSITING_LIST_BEGIN,

  PLATFORM_GROUPING_BEGIN,
  PLATFORM_GROUPING_ERROR,
  PLATFORM_GROUPING,

  GET_ENRICHMENT_ID_DATA_ERROR,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_CLEAR,
  DISPLAY_ENRICHMENT_PRODUCTS_LIST_BEGIN,
  GET_ENRICHMENT_ID_DATA_BEGIN,
  GET_ENRICHMENT_ID_DATA_CLEAR,
  GET_ENRICHMENT_COMMENTS,
  GET_ENRICHMENT_COMMENTS_BEGIN,
  GET_ENRICHMENT_COMMENTS_ERROR,
  ADD_ENRICHMENT_COMMENTS_BEGIN,
  ADD_ENRICHMENT_COMMENTS,
  ADD_ENRICHMENT_COMMENTS_ERROR,
  UPDATE_ENRICHMENT_COMMENTS_BEGIN,
  UPDATE_ENRICHMENT_COMMENTS,
  UPDATE_ENRICHMENT_COMMENTS_ERROR,
  EXTRACT_BP_CODES_BEGIN,
  EXTRACT_BP_CODES,
  EXTRACT_BP_CODES_ERROR,  
  ONHOLD_ENRICHMENT_REQUEST_BEGIN,
  ONHOLD_ENRICHMENT_REQUEST,
  ONHOLD_ENRICHMENT_REQUEST_ERROR,

  UNBLOCK_ENRICHMENT_REQUEST_BEGIN,
  UNBLOCK_ENRICHMENT_REQUEST,
  UNBLOCK_ENRICHMENT_REQUEST_ERROR,

  GET_AUDIT_ENRICHMENT_REQUEST_BEGIN,
  GET_AUDIT_ENRICHMENT_REQUEST,
  GET_AUDIT_ENRICHMENT_REQUEST_ERROR,

  GET_EMAIL_LOG_ENRICHMENT_REQUEST_BEGIN,
  GET_EMAIL_LOG_ENRICHMENT_REQUEST,
  GET_EMAIL_LOG_ENRICHMENT_REQUEST_ERROR,

  ENRICHMENT_REQUEST_CANCEL_BEGIN,
  ENRICHMENT_REQUEST_CANCEL,
  ENRICHMENT_REQUEST_CANCEL_ERROR,

  UPDATE_ENRICHMENT_REQUEST_BEGIN,
  UPDATE_ENRICHMENT_REQUEST,
  UPDATE_ENRICHMENT_REQUEST_ERROR,

  GET_ENRICHMENT_REPORT_PRODUCT_BEGIN,
  GET_ENRICHMENT_REPORT_PRODUCT,
  GET_ENRICHMENT_REPORT_PRODUCT_ERROR,
  GET_ENRICHMENT_TEAMS_BEGIN,
  GET_ENRICHMENT_TEAMS,
  GET_ENRICHMENT_TEAMS_ERROR,

  SEND_NOTIFICATION_BEGIN,
  SEND_NOTIFICATION_ERROR,
  SEND_NOTIFICATION_SUCCESS,

  HANDLE_VALUE_CHANGE,
  HANDLE_VALUE_CHANGE_CLEAR,
  HANDLE_VALUE_CHANGE_REMOVE,

  UPLOAD_ATTACHMENT_BEGIN,
  UPLOAD_ATTACHMENT_PROGRESS,
  UPLOAD_ATTACHMENT_SUCCESS,
  UPLOAD_ATTACHMENT_ERROR,

  GET_NOTIFY_ATTACHMENT_BEGIN,
  GET_NOTIFY_ATTACHMENT,
  GET_NOTIFY_ATTACHMENT_ERROR,

  REDUCE_ELEMENT,
  CLEAR_VALUES,

  GET_NOTIFY_ATTACHMENT_WITHOUTFMC_BEGIN,
  GET_NOTIFY_ATTACHMENT_WITHOUTFMC,
  GET_NOTIFY_ATTACHMENT_WITHOUTFMC_ERROR,

  SEND_NOTIFY_DRAFT,
  SEND_NOTIFY_DRAFT_BEGIN,
  SEND_NOTIFY_DRAFT_ERROR,

  DELETE_ENRICHMENT_REQUEST_BEGIN,
  DELETE_ENRICHMENT_REQUEST,
  DELETE_ENRICHMENT_REQUEST_ERROR,
  UPDATE_PRODUCTS_GROUPING_LEVEL_SUCCESS,
  UPDATE_PRODUCTS_GROUPING_LEVEL_1_SUCCESS,
  UPDATE_PRODUCTS_GROUPING_LEVEL_BEGIN,
  UPDATE_PRODUCTS_GROUPING_LEVEL_ERROR,
  HANDLE_LOADER_FALSE,
  HANDLE_LOADER_INDEX_APPEND,
  HANDLE_LOADER_INDEX_REMOVE,
  ACTIVATE_MESSAGE_SETUP_SUCCESS,
  HANDLE_COMPLETED_FALSE_STATUS,
  HANDLE_COMPLETED_STATUS,
  ERR_NETWORK,
  ERR_NETWORK_SHOW,
  ERR_NETWORK_CLEAR,

  GET_NOTIFY_DOMAIN_LIST_BEGIN,
  GET_NOTIFY_DOMAIN_LIST,
  GET_NOTIFY_DOMAIN_LIST_ERROR,

  SKIP_NOTIFICATION_BEGIN,
  SKIP_NOTIFICATION_SUCCESS,
  SKIP_NOTIFICATION_ERROR

} from "./enrichmentAction";

const enrichmentReducer = (state, action) => {
  // get all roadmaps details

  if(action.type === HANDLE_VALUE_CHANGE){
    // console.log("action.payload ?",action.payload)
    const key = Object.keys(action.payload)[0];
    const isValueExist = action.payload[key]?.value !== undefined
    const value = isValueExist ? action.payload[key]?.value : null;
    const label = action.payload[key]?.label;

    // return{
    //   ...state,
    //   emailNotifyQuery:{
    //     ...state.emailNotifyQuery,
    //     [key]:[...(Array.isArray(state.emailNotifyQuery[key])? state.emailNotifyQuery[key]: []),value]
    //   },
    //   emailNotifyQueryOption:{
    //     ...state.emailNotifyQueryOption,
    //     [key]:[
    //       ...(Array.isArray(state.emailNotifyQueryOption[key]) ? state.emailNotifyQueryOption[key] : []),
    //       { label, value }
    //     ]
    //   }
    // }
        // Check if the value already exists in emailNotifyQuery
    const existingEmails = Array.isArray(state.emailNotifyQuery[key])
      ? state.emailNotifyQuery[key]
      : [];

    if (!existingEmails.includes(value)) {
      return {
        ...state,
        // Update emailNotifyQuery with the new value if it's not a duplicate
        emailNotifyQuery: {
          ...state.emailNotifyQuery,
          [key]: [...existingEmails, value]
        },
        // Update emailNotifyQueryOption with the new object if it's not a duplicate
        emailNotifyQueryOption: {
          ...state.emailNotifyQueryOption,
          [key]: [
            ...(Array.isArray(state.emailNotifyQueryOption[key]) ? state.emailNotifyQueryOption[key] : []),
            { label, value }
          ]
        }
      };
    } else {
      // If the value already exists, return the unchanged state
      return state;
    }
  }

  if(action.type === HANDLE_VALUE_CHANGE_REMOVE){
    const key = Object.keys(action.payload)[0];
    const removedValue = action.payload[key];

    return {
      ...state,
      // Remove the value from emailNotifyQuery
      emailNotifyQuery: {
        ...state.emailNotifyQuery,
        [key]: Array.isArray(state.emailNotifyQuery[key])
          ? state.emailNotifyQuery[key].filter((item) => item !== removedValue?.value)
          : []
      },
      // Remove the corresponding object from emailNotifyQueryOption
      emailNotifyQueryOption: {
        ...state.emailNotifyQueryOption,
        [key]: Array.isArray(state.emailNotifyQueryOption[key])
          ? state.emailNotifyQueryOption[key].filter((item) => item !== removedValue)
          : []
      }
    };
  
  }

  if(action.type === HANDLE_VALUE_CHANGE_CLEAR){
    const key = Object.keys(action.payload)[0];
    const removedValue = action.payload[key];

    return {
      ...state,
      emailNotifyQuery: {
        ...state.emailNotifyQuery,
        [key]:  []
      },
      emailNotifyQueryOption: {...state.emailNotifyQueryOption,
        [key]: []} 
    };
  }

  if(action.type === GET_NOTIFY_DOMAIN_LIST_BEGIN){
    return{
      ...state,
      notifyEmailDomainsList: []
    }
  }
  if(action.type === GET_NOTIFY_DOMAIN_LIST){
    return{
      ...state,
      notifyEmailDomainsList: action.payload.data 
    }
  }
  if(action.type === GET_NOTIFY_DOMAIN_LIST_ERROR){
    return{
      ...state,
      notifyEmailDomainsList: []
    }
  }

  if(action.type === HANDLE_VALUE_CHANGE_CLEAR){
    return{
      ...state,
      emailNotifyQuery:{}

    }
  }

  if (action.type === DISPLAY_ALL_ENRICHMENT_REQUEST_BEGIN) {
    return {
      ...state,
      isEnrichmentTableLoading: true,
      // enrichmentTableLoading:true,
      getAllEnrichmentData: [],
      getAllEnrichmentDataCount: 0,
    };
  }

  if (action.type === DISPLAY_ALL_ENRICHMENT_REQUEST) {
    return {
      ...state,
      getAllEnrichmentData: action.payload.data.data,
      getAllEnrichmentDataCount: action.payload.data.count,
      // enrichmentTableLoading: false,
      isEnrichmentTableLoading: false,
    };
  }

  if (action.type === DISPLAY_ALL_ENRICHMENT_REQUEST_ERROR) {
    return {
      ...state,
      isEnrichmentTableLoading: false,
      showAlert: true,
      alertMsg: action.payload.errorMsg
    };
  }

  if(action.type === DISPLAY_ALL_ENRICHMENT_REQUEST_CLEAR){
    return{
      ...state,
      getAllEnrichmentData: [],
      getAllEnrichmentDataCount: 0
    }
  }

  if (action.type === HANDLE_LOADER) {
    return {
      ...state,
      enrichmentTableLoading: true,
    };
  }

  if (action.type === HANDLE_ENRICHMENT_FILTER) {
    return {
      ...state,
      enrichmentListQuery: {
        ...state.enrichmentListQuery,
        [action.payload.type]: action.payload.value,
      },
      getAllEnrichmentData: [],
      getAllEnrichmentDataCount: 0 
    };
  }

  if (action.type === HANDLE_ENRICHMENT_FILTER_CLEAR) {
    let queryList = { ...state.enrichmentListQuery };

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
      enrichmentListQuery: queryList,
      getAllEnrichmentData: [],
      getAllEnrichmentDataCount: 0 
    };
  }

      if(action.type === HANDLE_ENRICHMENT_FILTER2){
      const key = Object.keys(action.payload)
      const value = action.payload[key].value
      return {
        ...state,
        enrichmentListQuery:{
          ...state.enrichmentListQuery,
          [key]:value
        }
      }
    } 

    if(action.type === HANDLE_ENRICHMENT_FILTER2_CLEAR){
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.enrichmentListQuery};
      const { [key]: removedKey, ...updatedObj } = queryList;
      // console.log("handle filter reducer clear",Object.keys(action.payload)[0],"queryList",queryList,"updatedObject:",updatedObj);

    return {
      ...state,
      enrichmentListQuery: updatedObj,
      getAllEnrichmentData: [],
      getAllEnrichmentDataCount: 0 
    };
    }



  // column filter

  if (action.type === HANDLE_COLUMN_CHANGE) {
    // const editEnrichment = action.viewEnrichmentColumn
    // editEnrichment[action.name] = action.value
    return {
      ...state,
      viewEnrichmentColumn: action.value,
    };
  }



  if (action.type === HANDLE_COLUMN_DRAG_CHANGE) {
    // const editEnrichment = action.viewEnrichmentColumn
    // editEnrichment[action.name] = action.value
    return {
      ...state,
      DragDropEnrichmentColumn: action.value,
    };
  }



  if (action.type === HANDLE_COLUMN_CHANGE_DEFAULT) {
    const defaultEnrichmentColumn = {
      id: true,
      projectLeads: true,
      // projectteams: true,
      customerName: true,
      platformName: true,
      loaScope: true,
      status: true,
      loaCreationDate: true,
      updatedAt: true,
      view: true,
    };
    return {
      ...state,
      viewEnrichmentColumn: defaultEnrichmentColumn,
    };
  }


  if (action.type === GET_PROJECTLIST_FILTEROPTION_BEGIN) {
    return {
      ...state,
      isProjectFilterLoading: true,
      projectFilterPartner: [],
      projectFilterPartnerCode: []
    };
  }



  if (action.type === GET_PROJECTLIST_FILTEROPTION) {
    return {
      ...state,
      isProjectFilterLoading: false,
      projectFilterPartner: action.payload.partnerFilter,
    };
  }

  if (action.type === GET_PROJECTLIST_FILTEROPTION_ERROR) {
    // console.log("action", action.payload.partnerFilter);
    return {
      ...state,
      isProjectFilterLoading: false,
      // BUG
    };
  }
  
  if(action.type === GET_PROJECTLIST_BPCODE_FILTEROPTION){
    return{
      ...state,
      isProjectFilterLoading: false,
      projectFilterPartnerCode: action.payload.partnerFilter

    }
  }

  if(action.type === GET_PROJECTLIST_FILTEROPTION_CLEAR){
    return{
      ...state,
      projectFilterPartner: [],
      projectFilterPartnerCode: [],
    }
  }

  if(action.type === GET_ENRICHMENT_FILTER_OPTION){
  
    return{
      ...state,
      teamFilterOption:action.payload.teamFilterOption,
      loaScopeFilterOption: action.payload.loaScopeOption,
      statusFilterOption: action.payload.statusOption,
      triggerPageNotFound: false,
    }
  }

  if(action.type === GET_ENRICHMENT_FILTER_OPTION_ERROR){
  
    return{
      ...state,

    }
  }

  if(action.type === HANDLE_ENRICHMENT_FORM){
    return{
      ...state,
      newEnrichmentForm:{
        ...state.newEnrichmentForm,
        customerDetails: {
          name: action.payload.name,
          bpcode: action.payload.value,
        }
      },
      setter:{
        ...state.setter,
        name: action.payload.name,
        bpcode:action.payload.value
      }
    }
  }

  if(action.type === HANDLE_ENRICHMENT_FORM_CLEAR){
    let queryList = {...state.newEnrichmentForm}
    let setterList = {...state.setter}

    if (action.payload.type in setterList) {
      setterList = Object.keys(setterList).reduce((acc, key) => {
        if(action.payload.type === "name"){
          acc[key] = setterList[key] 
        }else{
          if (key !== action.payload.type) {
            acc[key] = setterList[key];
          }
        }
        return acc;
      }, {});
    }

    return {
      ...state,
      newEnrichmentForm: queryList,
      setter : setterList,
    };
  }
  
  if(action.type === GET_PLATFORMLIST_DETAILS_FILL_BEGIN){
    return{
      ...state,
      isPlatformListLoading: true,
    }
  }

  if(action.type === GET_PLATFORMLIST_DETAILS_FILL){
    // console.log("state of platform data",action.payload)
    return{
      ...state,
      isPlatformListLoading: false,
      // platformDetailsFill:action.payload.plaformDetailsList,
      platformDetailsList:action.payload.platformDetailsList,
      platformDetailsCount: action.payload.platformDetailsCount
    }
  }

  if( action.type === GET_PLATFORMLIST_DETAILS_FILL_CLEAR){
    return{
      ...state,
      platformDetailsFill: [],
      // platformDetailsCount: action.payload.count,
      platformDetailsCount: null,
      platformDetailsList: [],
      isPlatformListLoading: false
    }
  }

  if(action.type === GET_PLATFORMLIST_DETAILS_FILL_ERROR){
    return{
      ...state,
      showAlert: true, 
      alertMsg: action.payload.alertMsg
    }
  }
  
  if(action.type === GET_PLATFORM_DETAILS_USING_ID_BEGIN){
    return{
      ...state,
      isProductDetailLoading: true
    }
  }


  if(action.type === GET_PLATFORM_DETAILS_USING_ID){
    return{
      ...state,
      isProductDetailLoading: true,
      platformInformationById: action.payload.platformInformation
    }
  }

  if(action.type === GET_PLATFORM_DETAILS_USING_ID_ERROR){
    return{
      ...state,
      isProductDetailLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: ["Please try again"],
    }
  }

  if(action.type === GET_PLATFORM_DETAILS_USING_ID_CLEAR){
    return{
      ...state,
      isProductDetailLoading: false,
      platformInformationById: action.payload.platformInformation
    }
  }

  if(action.type === GET_PLATFORM_DETAILS_USING_ID_DONE){
    return{
      ...state,
      isProductDetailLoading: false,
    }
  }


  if(action.type === CREATE_NEW_ENRICHMENT_REQ_BEGIN){
    return{
      ...state,
      isEnrichmentRequestLoading: true,
    }
  }
  if(action.type === CREATE_NEW_ENRICHMENT_REQ){
    return{
      ...state,
      // showAlert: true,
      isEnrichmentRequestLoading: false,
      // alertMsg: ["New Enrichment Request Created"],
      newEnrichmentRequestId: action.payload.requestId.requestId,
    }
  }
  

  if(action.type === CREATE_NEW_ENRICHMENT_REQ_DONE){
    return{
      ...state,
      showAlert: false,
      newEnrichmentRequestId: null,
    }
  }

  if(action.type === CREATE_NEW_ENRICHMENT_REQ_ERROR){
    return{
      ...state,
      showAlert: true,
      isEnrichmentRequestLoading: false,
      alertMsg: action.payload.errorMsg
    }
  }

 if(action.type === GET_ENRICHMENT_ID_DATA_BEGIN){
  return{
    ...state,
    isEnrichmentInfoLoading: true,
  }
 }
  if(action.type === GET_ENRICHMENT_ID_DATA){
    return{
      ...state,
      getEnrichmentIdData: action.payload.data,
      triggerPageNotFound:false,
      isEnrichmentInfoLoading: false,
    }
  }

  if(action.type === GET_ENRICHMENT_ID_DATA_ERROR){
    return{
      ...state,
    isEnrichmentInfoLoading: false,
    }
  }
  if(action.type === GET_ENRICHMENT_ID_DATA_CLEAR){
    return{
      ...state,
    isEnrichmentInfoLoading: false,
    getEnrichmentIdData: [],
    // displayCustomerAPCodeDetails: {}
    }
  }

  
  if(action.type === CREATE_NEW_AP_CODE_BEGIN){
    return{
      ...state,
      isLoading: true
    }
  }

  if(action.type === CREATE_NEW_AP_CODE){
    return{
      ...state,
      isLoading: false,
      showApCodeAlert: true,
      // showAlert: true,
      alertMsg: [action.payload.successMsg]
    }
  }
  if(action.type === CREATE_NEW_AP_CODE_ERROR){
    return{
      ...state,
      isLoading: false,
      showApCodeAlert: true,
      // showAlert: true,
      alertMsg: action.payload.errorMsg
    }
  }

  if(action.type === EXISTING_AP_CODE_BEGIN){
    return{
      ...state,
      isLoading: true
    }
  }

  if(action.type === EXISTING_AP_CODE_ERROR){
    return{
      ...state,
      isLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg
    }
  }

  if(action.type === EXISTING_AP_CODE){
    return{
      ...state,
      isLoading: false,
      showApCodeAlert: true,
      alertMsg: [action.payload.successMsg]
    }
  }

  if(action.type === DISPLAY_AP_CODE_BEGIN){
    return{
      ...state,
      setterLoader: true,
    }
  }
  if(action.type === DISPLAY_AP_CODE){
    return{
      ...state,
      displayCustomerAPCodeDetails: action.payload.data,
      setterLoader: false,
    }
  }

  if(action.type === DISPLAY_AP_CODE_ERROR){
    return{
      ...state,
      showApCodeAlert: true,
      alertMsg: [action.payload.errorMsg]
    }
  }

  if(action.type === DISPLAY_AP_CODE_CLEAR){
    return{
      ...state,
      displayCustomerAPCodeDetails:{}
    }
  }


  if(action.type === DISPLAY_ENRICHMENT_PRODUCTS_LIST_BEGIN){
    return{
      ...state,
      isEnrichmentProductsListLoading: true
    } 
  }

 if(action.type === DISPLAY_ENRICHMENT_PRODUCTS_LIST){
  const {data} = action.payload
  /*
    8 - Pricing Contract
    9 -  Pricing DDSM
    19-
  */ 
  const toCheck = [8,9,19]
  const isEnable = data.data.some(product => toCheck.includes(product.productId) && product.cancelledAt === "")
   return{
     ...state,
     isEnrichmentProductsListLoading: false,
     displayEnrichmentProductsList: action.payload.data.data,
     displayEnrichmentProductsListCount: action.payload.data.count,
     isPolPodEnable: isEnable
   }
 }

 if(action.type === DISPLAY_ENRICHMENT_PRODUCTS_LIST_ERROR){
  return{
    ...state,
     isEnrichmentProductsListLoading: false,
  }
 }
 

 if(action.type === DISPLAY_ENRICHMENT_PRODUCTS_LIST_CLEAR){
  return{
    ...state,
     displayEnrichmentProductsList: [],
     displayEnrichmentProductsListCount: 0 
  }
 }

 if(action.type === ACTIVATE_MESSAGE_SETUP_BEGIN){
  return{
    ...state,
    setterLoader: true,
    isUpdateProductsGroupingLevelLoading: true,
    selectedRowsIndex: [...state.selectedRowsIndex,action.payload.index],
    loadingMessageSetupRows:{
      ...state.loadingMessageSetupRows,
      [action.payload.index] : true,
    }
  }
 }
 if(action.type === ACTIVATE_MESSAGE_SETUP){
  return{
    ...state,
    showAlert: true,
    setterLoader: true,
    isUpdateProductsGroupingLevelLoading: true,
    alertMsg: ["Enrichment Message Setup Completed"],
    getEnrichmentIdData:{status:"In-progress",...state.getEnrichmentIdData},
    // selectedRowsIndex: state.selectedRowsIndex.filter(item=>item!==action.payload.index)
    loadingMessageSetupRows:{
      ...state.loadingMessageSetupRows,
      [action.payload.index] : "Done",
    }
  }
 }
 if(action.type === ACTIVATE_MESSAGE_SETUP_SUCCESS){
  return{
    ...state,
    selectedRowsIndex: state.selectedRowsIndex.filter(item=>item!==action.payload.index),
    loadingMessageSetupRows:{
      ...state.loadingMessageSetupRows,
      [action.payload.index] : "Done",
    }
  }
 }

 if(action.type === ACTIVATE_MESSAGE_SETUP_ERROR){
  return{
    ...state,
    showAlert: true,
    setterLoader: true,
    isUpdateProductsGroupingLevelLoading: false,
    setColor: "red",
    alertMsg: [action.payload.errorMsg],
    loadingMessageSetupRows:{
      ...state.loadingMessageSetupRows,
      [action.payload.index] : false,
    }
  }
 }

 if(action.type === GROUPL1_PRODUCTS_EXISTING_LIST_BEGIN){
  return{
    ...state,
    isProductDetailLoading: true,
    existingProductListInEnrichProduct:[]
  }
 }

 if(action.type === GROUPL1_PRODUCTS_EXISTING_LIST){
  return{
    ...state,
    isProductDetailLoading: false,
    existingProductListInEnrichProduct: action.payload.data.data,
    getEnrichmentIdData:{status:action.payload.data.data?.status === "In-Progress"? "In-progress":action.payload?.data?.data?.status,...state.getEnrichmentIdData}
  }
 }

 if(action.type === GROUPL1_PRODUCTS_EXISTING_LIST_ERROR){
  return{
    ...state,
    showAlert: true,
    setColor: "red",
    alertMsg: action.payload.errorMsg,
    isProductDetailLoading: false,
  }
 }

 if(action.type === DELETE_PRODUCTS_EXSITING_LIST_BEGIN){
  return{
    ...state,
    isPlatformGroupLoading: true,
  }
 }

 if(action.type === DELETE_PRODUCTS_EXSITING_LIST){
  return{
    ...state,
    showAlert: true,
    isPlatformGroupLoading: false,
    alertMsg: ["Grouped partner deleted successfully"],
    setColor:"green"
  }
 }

 if(action.type === DELETE_PRODUCTS_EXSITING_LIST_ERROR){
  return{
    ...state,
    showAlert: true,
    isPlatformGroupLoading: false,
    alertMsg: action.payload.errorMsg,
    setColor:"red"
  }
 }

//  block
 if(action.type === ENRICHMENT_PRODUCTS_BLOCK_BEGIN){
  return{
    ...state,
    isProductDetailLoading: true
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_BLOCK){
  return{
    ...state,
    isProductDetailLoading: false,
    alertMsg: ["Enrichment Product Blocked"],
    showAlert: true,
    setColor: "green",
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_BLOCK_ERROR){
  return{
    ...state,
    showAlert: true,
    isProductDetailLoading: false,
    alertMsg: action.payload.errorMsg,
    setColor: "red",
  }
 }

//  unblock
 if(action.type === ENRICHMENT_PRODUCTS_UNBLOCK_BEGIN){
  return{
    ...state,
    isProductDetailLoading: true
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_UNBLOCK){
  return{
    ...state,
    isProductDetailLoading: false,
    alertMsg: ["Enrichment Product Unblocked"],
    showAlert: true,
    setColor: "green"
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_UNBLOCK_ERROR){
  return{
    ...state,
    isProductDetailLoading: false,
    showAlert: true,
    alertMsg: action.payload.errorMsg,
    setColor: "red"
  }
 }

//  cancel enrichment products
 if(action.type === ENRICHMENT_PRODUCTS_CANCEL_BEGIN){
  return{
    ...state,
    // isProductDetailLoading: true,
    isProductCancelLoading: true,
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_CANCEL){
  return{
    ...state,
    // isProductDetailLoading: false,
    isProductCancelLoading: false,
    alertMsg: ["Enrichment Products Cancelled"],
    showAlert: true,
    setColor: "green"
  }
 }

 if(action.type === ENRICHMENT_PRODUCTS_CANCEL_ERROR){
  return{
    ...state,
    showAlert: true,
    // isProductDetailLoading: false,
    isProductCancelLoading: false,
    alertMsg: action.payload.errorMsg,
    setColor: "red"
  }
 }
  if(action.type === CLEAR_ENRICHMENT_DATA){
    return{
      ...state,
      displayCustomerAPCodeDetails: {}
    }
  }

   if(action.type === HANDLE_ALERT ){
    return{
      ...state,
      showAlert: false,
      alertMsg: [],
      setColor: "",
      showApCodeAlert: false,
      showCommentAlert: false,
      isProductDetailLoading: false,
      isSkipLoading: false,
      // isPlatformGroupLoading: false,
    }
  }

  if(action.type === HANDLE_PROGRESS){
    return{
      ...state,
      isInProgress: true,
    }
  }

  if(action.type === HANDLE_COMPLETED_FALSE_STATUS){
    return{
      ...state,
      isCompleted: false,
    }
  }

  if(action.type === HANDLE_COMPLETED_STATUS){
    return{
      ...state,
      isCompleted: true,
    }
  }

  if(action.type === HANDLE_FALSE_PROGRESS){
    return{
      ...state,
      isInProgress: false
    }
  }
  

  if(action.type === CUSTOMER_GROUPING_BEGIN){
    return{
      ...state,
      // set loader
      // isProductDetailLoading: true
      setCustomerLoader: true,
      isPlatformGroupLoading: true
    }
  }

  if(action.type === CUSTOMER_GROUPING){
    return{
      ...state,
      // set loader
      setCustomerLoader: false,
      // isProductDetailLoading:false,
      isPlatformGroupLoading: false,
      showAlert: true,
      alertMsg: [action.payload.successMsg],
      setColor: "green",
      getEnrichmentIdData:{status:action.payload.data?.status === "In-Progress"? "In-progress":action.payload?.data?.status,...state.getEnrichmentIdData}
    }
  }

  if(action.type === CUSTOMER_GROUPING_ERROR){
    return{
      ...state,
      showAlert: true,
      isPlatformGroupLoading: false,
      alertMsg: action.payload.errorMsg,
      setCustomerLoader: false,
      setColor: "red"
    }
  }

   if(action.type === CUSTOMER_SKIP_GROUPING_BEGIN){
    return{
      ...state,
      // set loader
      // isProductDetailLoading: true,
      setCustomerLoader: true,
      isPlatformGroupLoading: true
    }
  }

  if(action.type === CUSTOMER_SKIP_GROUPING){
    return{
      ...state,
      // set loader
      setCustomerLoader: false,
      // isProductDetailLoading:false,
      isPlatformGroupLoading: false,
      showAlert: true,
      setColor: "green",
      alertMsg: [action.payload.successMsg],
      isCompleted: false,
      getEnrichmentIdData:{status:action.payload.data?.status === "In-Progress"? "In-progress":action.payload?.data?.status,...state.getEnrichmentIdData},
      isInProgress: true
    }
  }

  if(action.type === CUSTOMER_SKIP_GROUPING_ERROR){
    return{
      ...state,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
      setCustomerLoader: false,
      isPlatformGroupLoading: false,
    }
  }

  if(action.type === PLATFORM_GROUPING_BEGIN){
    return{
      ...state,
      setterPlatformLoader: true,
      isPlatformGroupLoading: true,
      showAlert: false,
      loadingPlatformGroupingRows:{
        ...state.loadingPlatformGroupingRows,
        [action.payload.index]:true,
      }
    }
  }

  if(action.type === PLATFORM_GROUPING){
    return{
      ...state,
      setterPlatformLoader: true,
      isPlatformGroupLoading: false,
      showAlert: true,
      setColor: "green",
      alertMsg: [action.payload.successMsg],
      // isPageLoad: ,
      laraPartnerData:[],
      laraPartnerIsNext: false,
      // isCompleted: action.payload?.completed,
      isCompleted: false,
      getEnrichmentIdData:{status:action.payload.data?.status === "In-Progress"? "In-progress":action.payload?.data?.status,...state.getEnrichmentIdData},
      isInProgress: true,
      loadingPlatformGroupingRows:{
        ...state.loadingPlatformGroupingRows,
        [action.payload.index]:"Done",
      }
    }
  }

  if(action.type === HANDLE_PAGE_LOAD){
    return{
      ...state,
      isPageLoad: false
    }
  }

  if(action.type === PLATFORM_GROUPING_ERROR){
    return{
      ...state,
      setterPlatformLoader: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
      loadingPlatformGroupingRows:{
        ...state.loadingPlatformGroupingRows,
        [action.payload.index]:false,
      }
    }
  }

  if(action.type === GET_LARA_PLATFORM_OPTION_BEGIN){
    return{
      ...state,
      isAddPartnerLoading: true,
      laraPartnerData: []
    }
  }

  if(action.type === GET_LARA_PLATFORM_OPTION){
    return{
      ...state,
      isAddPartnerLoading: false,
      laraPartnerData : action.payload.platformFilter.data,
      laraPartnerIsNext: action.payload.platformFilter.next,
    }
  }

  if(action.type === GET_LARA_PLATFORM_OPTION_ERROR){
    return{
      ...state,
       isAddPartnerLoading: false
    }
  }
  if(action.type === GET_LARA_PLATFORM_OPTION_CLEAR){
    return{
      ...state,
      laraPartnerData:[]
    }
  }

  if(action.type === GET_PRODUCT_GROUP_OPTION_BEGIN){
    return{
      ...state
    }
  }

  if(action.type === GET_PRODUCT_GROUP_OPTION){
    return{
      ...state,
      productGroupOptionList: action.payload.productGroupOption.data,
    }
  }

  if(action.type === GET_PRODUCT_GROUP_OPTION_ERROR){
    return{
      ...state
    }
  }

  if(action.type ===   GET_PRODUCT_GROUP_LIST_BEGIN){
    return{
      ...state,
      isAddPartnerLoading: true,
      laraPartnerData: []
    }
  }
  
  if(action.type ===   GET_PRODUCT_GROUP_LIST){
    return{
      ...state,
      isAddPartnerLoading: false,
     laraPartnerData : action.payload.productGroupList.data,
      laraPartnerIsNext: action.payload.productGroupList.next,
    }
  }

  if(action.type ===   GET_PRODUCT_GROUP_LIST_ERROR){
    return{
      ...state,
      isAddPartnerLoading: false
    }
  }

  // comments
    // get comments
  if(action.type ===   GET_ENRICHMENT_COMMENTS_BEGIN){
    return{
      ...state,
      isCommentLoading: true,
      commentList: []
    }
  }
  if(action.type ===   GET_ENRICHMENT_COMMENTS){
    return{
      ...state,
      isCommentLoading: false,
      commentList: action.payload.comments.data
    }
  }
  if(action.type ===   GET_ENRICHMENT_COMMENTS_ERROR){
      return{
      ...state,
      isCommentLoading: false,
      // enrichmentCommentList: action.payload.comments
    }
  }

  // post comments
  if(action.type===  ADD_ENRICHMENT_COMMENTS_BEGIN){
    return{
      ...state,
      commentList:[],
      isCommentLoading: true,
    }
  }
  if(action.type ===  ADD_ENRICHMENT_COMMENTS){
    return{
      ...state,
      isCommentLoading:false ,
      showCommentAlert : true,
      showAlert: true,
      alertMsg: ["Comment added successfully"]
    }
  }
  if(action.type===  ADD_ENRICHMENT_COMMENTS_ERROR){
    return{
      ...state,
      isCommentLoading:false 
    }
  }
  if(action.type === UPDATE_ENRICHMENT_COMMENTS_BEGIN){
    return{
      ...state,
      commentList:[],
      isCommentLoading: true,
    }
  }
  if(action.type === UPDATE_ENRICHMENT_COMMENTS){
    return{
      ...state,
      isCommentLoading:false ,
      showCommentAlert : true,
      showAlert: true,
      alertMsg: ["Comment updated successfully"]
    }
  }
  if(action.type === UPDATE_ENRICHMENT_COMMENTS_ERROR){
    return{
      ...state,
      isCommentLoading:false 
    }
  }

  if(action.type === EXTRACT_BP_CODES_BEGIN){
    return{
      ...state
    }
  }
  if(action.type === EXTRACT_BP_CODES){
    return{
      ...state
    }
  }
  if(action.type === EXTRACT_BP_CODES_ERROR){
    return{
      ...state,
      alertMsg:[action.payload.errorMsg],
      showAlert: true
    }
  }
  if(action.type === ONHOLD_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isLogLoading: true 
    }
  }
  if(action.type === ONHOLD_ENRICHMENT_REQUEST){
    return{
      ...state,
      isLogLoading: false,
      alertMsg:[action.payload.successMsg],
      setColor: "green",  
      showAlert: true
    }
  }
  if(action.type === ONHOLD_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isLogLoading: false,
      alertMsg:action.payload.errorMsg,
      setColor: "red",  
      showAlert: true
    }
  }
  if(action.type === UNBLOCK_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isLogLoading: true,
    }
  }
  if(action.type === UNBLOCK_ENRICHMENT_REQUEST){
    return{
      ...state,
      isLogLoading: false,
      alertMsg:[action.payload.successMsg],
      showAlert: true,
      setColor: "green"
    }
  }
  if(action.type === UNBLOCK_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isLogLoading: false,
       alertMsg:[action.payload.errorMsg],
      showAlert: true,
      setColor: "red"
    }
  }

  if(action.type === GET_AUDIT_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isLogLoading: true
    }
  }

  if(action.type === GET_AUDIT_ENRICHMENT_REQUEST){
    return{
      ...state,
      isLogLoading: false,
      enrichmentAuditLogList: action.payload.data,

    }
  }
  if(action.type === GET_AUDIT_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isLogLoading: false,
      showAlert: true,
      alertMsg: [action.payload.errorMsg]
    }
  }

  if(action.type === GET_EMAIL_LOG_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isLogLoading: true,
    }
  }

  if(action.type === GET_EMAIL_LOG_ENRICHMENT_REQUEST){
    return{
      ...state,
      isLogLoading: false,
      setColor: "green",
      enrichmentEmailLogList: action.payload.data
    }
  }
    if(action.type === GET_EMAIL_LOG_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isLogLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: [action.payload.errorMsg],
      enrichmentEmailLogList: {data:[]} 
    }
  }

  if(action.type === ENRICHMENT_REQUEST_CANCEL_BEGIN){
    return{
      ...state,
      isLogLoading: true,
      // showAlert: true,
      // alertMsg: [action.payload.errorMsg]
    }
  }

  if(action.type === ENRICHMENT_REQUEST_CANCEL){
    return{
      ...state,
      isLogLoading: false,
      alertMsg: ["Enrichment Request Cancelled"],
      showAlert: true,
      setColor: "green"
    }
  }

  if(action.type === ENRICHMENT_REQUEST_CANCEL_ERROR){
    return{
      ...state,
      isLogLoading: false,
      alertMsg: action.payload.errorMsg,
      showAlert: true,
      setColor: "red" 
    }
  }

  if(action.type === UPDATE_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isLoading: true
    }
  }

  if(action.type === UPDATE_ENRICHMENT_REQUEST){
    return{
      ...state,
      isLoading: false,
      showAlert: true,
      alertMsg: [action.payload.successMsg],
      setColor: 'green'
    }
  }

  if(action.type === UPDATE_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isLoading: false,
      showAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: 'red'
    }
  }
  
  if(action.type === GET_ENRICHMENT_REPORT_PRODUCT_BEGIN){
    return{
      ...state,
      isLoading: true,
    }
  }

  if(action.type === GET_ENRICHMENT_REPORT_PRODUCT){
    const ids = action.payload.data.data.map(item => item.id).join(",");
    return{
      ...state,
      isLoading: false,
      reportProductList: action.payload.data.data,
      reportProductListCount: action.payload.data.count,
      reportProductListId: ids
    }
  }

  if(action.type === GET_ENRICHMENT_REPORT_PRODUCT_ERROR){
    return {
      ...state,
      isLoading: false,
      reportProductList: [],
      reportProductListCount: 0,
    }
  }

  if(action.type ===   GET_ENRICHMENT_TEAMS_BEGIN){
    return{
      ...state,
      isLoading: true
    }
  }
  if(action.type ===   GET_ENRICHMENT_TEAMS){
     const ids = action.payload.data.map(item => item.id).join(", ");
    return{
      ...state,
      teamsList: action.payload.data,
      teamsIdList: ids,
      isLoading: false,
    }
  }
  if(action.type ===   GET_ENRICHMENT_TEAMS_ERROR){
    return{
      ...state,
      isLoading: false,
    }
  }

  if(action.type === SKIP_NOTIFICATION_BEGIN){
    return{
      ...state,
      showAlert: false,
      isSkipLoading: true,
    }
  }

  if(action.type === SKIP_NOTIFICATION_SUCCESS){
    return{
      ...state,
      showAlert: true,
      isSkipLoading: true,
      setColor: "green",
      alertMsg: [action.payload.data]
    }
  }

  if(action.type === SKIP_NOTIFICATION_ERROR){
    return{
      ...state,
      showAlert: true,
      isSkipLoading: false,
      setColor: "red",
      alertMsg: action.payload.errorMsg
    }
  }

  if(action.type===SEND_NOTIFICATION_BEGIN){
    return{
      ...state,
      isTemplateLoading: true
    }
  }
  if(action.type===SEND_NOTIFICATION_SUCCESS){
    return{
      ...state,
      isTemplateLoading: false,
      loadEmailTemplate: action.payload.data
    }
  }
  if(action.type===SEND_NOTIFICATION_ERROR){
    return{
      ...state,
      isTemplateLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    }
  }

  if(action.type === UPLOAD_ATTACHMENT_BEGIN){
    return{
      ...state,
      isAttachmentProgressLoading: true,

    }
  }
  if(action.type === UPLOAD_ATTACHMENT_PROGRESS){
    return{
      ...state,
      // progress: action.payload.progress
      isAttachmentProgressLoading: true, 
      progress: { ...state.progress, started: true,pc:action.payload.pc}
    }
  }

  if(action.type === UPLOAD_ATTACHMENT_SUCCESS){
    // console.log("action.payload.data",action.payload.data,state.attachmentedFileCollectionData);
    return{
      ...state,
      isAttachmentProgressLoading: false, 
      attachmentedFileCollectionData:[...state.attachmentedFileCollectionData, ...action.payload.data],
      progress: { ...state.progress, started: false,pc:100 },
    }
  }


  if(action.type === UPLOAD_ATTACHMENT_ERROR){
    return{
      ...state,
      isAttachmentProgressLoading: false, 
      showAlert: true,
      setColor: "red",
      alertMsg: [action.payload.errorMsg],
      progress: { ...state.progress, started: false,pc:0 },
    }
  }

  if(action.type === GET_NOTIFY_ATTACHMENT_BEGIN){
    return {
      ...state,
      isExtractionLoading: true,
    }
  }
  if(action.type === GET_NOTIFY_ATTACHMENT){
    return {
      ...state,
      isExtractionLoading: false,
      attachmentedFileCollectionData:[...state.attachmentedFileCollectionData ,action.payload.extractionListData],
    }
  }
  if(action.type === GET_NOTIFY_ATTACHMENT_ERROR){
    return {
      ...state,
      isExtractionLoading: false
    }
  }
  
    if(action.type === GET_NOTIFY_ATTACHMENT_WITHOUTFMC_BEGIN){
    return {
      ...state,
      isExtractionWithoutLoading: true,
    }
  }
  if(action.type === GET_NOTIFY_ATTACHMENT_WITHOUTFMC){
    return {
      ...state,
      isExtractionWithoutLoading: false,
      attachmentedFileCollectionData:[...state.attachmentedFileCollectionData ,action.payload.extractionListData],
    }
  }
  if(action.type === GET_NOTIFY_ATTACHMENT_WITHOUTFMC_ERROR){
    return {
      ...state,
      isExtractionWithoutLoading: false,
    }
  }

  if(action.type === SEND_NOTIFY_DRAFT_BEGIN){
    return{
      ...state,
      isSendNotifyLoading: true,
      isInProgress: false,
    }
  }
  if(action.type === SEND_NOTIFY_DRAFT){
    return{
      ...state,
      isSendNotifyLoading: false,
      showAlert: true,
      setColor: "green",
      alertMsg: [action.payload.message],
      emailNotifyQuery:{},
      emailNotifyQueryOption:{To:[],Cc:[],Bcc:[]},
    }
  }
  if(action.type === SEND_NOTIFY_DRAFT_ERROR){
    return{
      ...state,
      isSendNotifyLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    }
  }


  if(action.type === REDUCE_ELEMENT){
    const updatedFileCollection = action.payload.target?.filter((_, index) => index !== action.payload.arrayData);
    return{
      ...state,
      attachmentedFileCollectionData: updatedFileCollection
    }
  }

  if(action.type === CLEAR_VALUES){
    return{
      ...state,
      [action.payload.target]: []
    }
  }
  
  if(action.type === DELETE_ENRICHMENT_REQUEST_BEGIN){
    return{
      ...state,
      isDeleteEnrichmentRequestLoading: true
    }
  }
  if(action.type === DELETE_ENRICHMENT_REQUEST){
    return{
      ...state,
      isDeleteEnrichmentRequestLoading: false,
      showAlert: true,
      setColor: "green",
      alertMsg: ["Enrichment Request Deleted Successfully"],
    }
  }
  if(action.type === DELETE_ENRICHMENT_REQUEST_ERROR){
    return{
      ...state,
      isDeleteEnrichmentRequestLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    }
  }

  if(action.type === UPDATE_PRODUCTS_GROUPING_LEVEL_BEGIN){
    return{
      ...state,
      isUpdateProductsGroupingLevelLoading: true,
      setterLoader: false,
    }
  }
  if(action.type === UPDATE_PRODUCTS_GROUPING_LEVEL_SUCCESS){
    return{
      ...state,
      isUpdateProductsGroupingLevelLoading: true,
      setterLoader: true,
      showAlert: true,
      setColor: "green",
      alertMsg: action.payload.data,
    }
  }
  if(action.type === UPDATE_PRODUCTS_GROUPING_LEVEL_1_SUCCESS){
    return{
      ...state,
      isUpdateProductsGroupingLevelLoading: true,
      setterPlatformLoader: true,
      showAlert: true,
      setColor: "green",
      alertMsg: action.payload.data,
    }
  }

  if(action.type === UPDATE_PRODUCTS_GROUPING_LEVEL_ERROR){
    return{
      ...state,
      isUpdateProductsGroupingLevelLoading: false,
      setterLoader: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    }
  }

  if(action.type === HANDLE_LOADER_FALSE){
    return{
      ...state,
      isUpdateProductsGroupingLevelLoading: false,
      setterLoader: false,
      setterPlatformLoader: false,
    }
  }

  if(action.type === HANDLE_LOADER_INDEX_APPEND){
    const key = Object.keys(action.payload)[0];
    const value = action.payload[key];
    return{
     ...state,
    //  [action.payload]: action.payload.value 
      [key]:[...(state[key] || []),value]
    }
  }
  if(action.type === HANDLE_LOADER_INDEX_REMOVE){
       const key = Object.keys(action.payload)[0];
      const value = action.payload[key];
    return{
     ...state,
    //  [action.payload]: action.payload.value 
      [key]: state[key].filter(item => item !== value),
    }
  }

  
  if(ERR_NETWORK){
      return{
        ...state,
        triggerPageNotFound: true 
     }
    }
  if(ERR_NETWORK_SHOW){
      return{
        ...state,
        triggerPageNotFound: true 
      }
 }
  if(ERR_NETWORK_CLEAR){
      return{
        ...state,
        triggerPageNotFound: false 
      }
 }
};

export default enrichmentReducer;
