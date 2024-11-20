import axios from "axios";
import {
    DISPLAY_NEWREQUEST_COUNT_BEGIN,
    DISPLAY_NEWREQUEST_COUNT_SUCCESS,
    DISPLAY_NEWREQUEST_COUNT_ERROR,
    ERR_NETWORK,
    DISPLAY_NEWREQUEST_LIST_BEGIN,
    DISPLAY_NEWREQUEST_LIST_SUCCESS,
    DISPLAY_NEWREQUEST_LIST_ERROR,

    DISPLAY_COMPLETED_COUNT_BEGIN,
    DISPLAY_COMPLETED_COUNT_SUCCESS,
    DISPLAY_COMPLETED_COUNT_ERROR,
    DISPLAY_TAT_COUNT_BEGIN,
    DISPLAY_TAT_COUNT_SUCCESS,
    DISPLAY_TAT_COUNT_ERROR,

    DISPLAY_BACKLOG_REQUEST_COUNT_BEGIN,
    DISPLAY_BACKLOG_REQUEST_COUNT_SUCCESS,
    DISPLAY_BACKLOG_REQUEST_COUNT_ERROR,

    DISPLAY_TOBE_STARTED_COUNT_BEGIN,
    DISPLAY_TOBE_STARTED_COUNT_SUCCESS,
    DISPLAY_TOBE_STARTED_COUNT_ERROR,
    DISPLAY_IN_PROGRESS_COUNT_BEGIN,
    DISPLAY_IN_PROGRESS_COUNT_SUCCESS,
    DISPLAY_IN_PROGRESS_COUNT_ERROR,

    DISPLAY_BLOCKED_COUNT_BEGIN,
    DISPLAY_BLOCKED_COUNT_SUCCESS,
    DISPLAY_BLOCKED_COUNT_ERROR,

    DISPLAY_CANCELLED_COUNT_BEGIN,
    DISPLAY_CANCELLED_COUNT_SUCCESS,
    DISPLAY_CANCELLED_COUNT_ERROR,
    DISPLAY_TOTAL_DOCUMENT_COUNT_BEGIN,
    DISPLAY_TOTAL_CUSTOMER_COUNT_SUCCESS,
    DISPLAY_TOTAL_CUSTOMER_COUNT_ERROR,
    DISPLAY_TOTAL_DOCUMENT_COUNT_SUCCESS,
    DISPLAY_TOTAL_DOCUMENT_COUNT_ERROR,
    DISPLAY_TOTAL_CUSTOMER_COUNT_BEGIN,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_BEGIN,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_ERROR,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_SUCCESS,
    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_SUCCESS,
    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_BEGIN,
    DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_ERROR,
    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_BEGIN,
    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_SUCCESS,
    DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_ERROR,
    DISPLAY_LOA_BY_SCOPE_PIE_BEGIN,
    DISPLAY_LOA_BY_SCOPE_PIE_SUCCESS,
    DISPLAY_LOA_BY_SCOPE_PIE_ERROR,

    DISPLAY_ENRICHMENT_BY_LAYER_PIE_BEGIN,
    DISPLAY_ENRICHMENT_BY_LAYER_PIE_SUCCESS,
    DISPLAY_ENRICHMENT_BY_LAYER_PIE_ERROR,

    DISPLAY_ENRICHMENT_BY_TEAM_PIE_BEGIN,
    DISPLAY_ENRICHMENT_BY_TEAM_PIE_SUCCESS,
    DISPLAY_ENRICHMENT_BY_TEAM_PIE_ERROR,
    HANDLE_FILTER_ALL_CLEAR,
    HANDLE_FILTER_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR,
    HANDLE_LIST_FILTER_ALL_CLEAR,

    DISPLAY_BACKLOG_BY_PRODUCTS_BEGIN,
    DISPLAY_BACKLOG_BY_PRODUCTS_SUCCESS,
    DISPLAY_BACKLOG_BY_PRODUCTS_ERROR,

    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_BEGIN,
    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_SUCCESS,
    DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_ERROR,

    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_BEGIN,
    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_SUCCESS,
    DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_ERROR,

    DISPLAY_BACKLOG_REQUEST_LIST_BEGIN,
    DISPLAY_BACKLOG_REQUEST_LIST_SUCCESS,
    DISPLAY_BACKLOG_REQUEST_LIST_ERROR,

    DISPLAY_COMPLETED_LIST_BEGIN,
    DISPLAY_COMPLETED_LIST_SUCCESS,
    DISPLAY_COMPLETED_LIST_ERROR,
    HANDLE_CHART_CONTROL,

    HANDLE_FILTER_ALL,

    DISPLAY_TOBESTARTETD_REQUEST_LIST_BEGIN,
    DISPLAY_TOBESTARTETD_REQUEST_LIST_SUCCESS,
    DISPLAY_TOBESTARTETD_REQUEST_LIST_ERROR,

    DISPLAY_INPROGRESS_REQUEST_LIST_BEGIN,
    DISPLAY_INPROGRESS_REQUEST_LIST_SUCCESS,
    DISPLAY_INPROGRESS_REQUEST_LIST_ERROR,

    DISPLAY_BLOCKED_REQUEST_LIST_BEGIN,
    DISPLAY_BLOCKED_REQUEST_LIST_SUCCESS,
    DISPLAY_BLOCKED_REQUEST_LIST_ERROR,

    DISPLAY_CANCELLED_REQUEST_LIST_BEGIN,
    DISPLAY_CANCELLED_REQUEST_LIST_SUCCESS,
    DISPLAY_CANCELLED_REQUEST_LIST_ERROR,

    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_BEGIN,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_SUCCESS,
    DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_ERROR,

    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_BEGIN,
    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_SUCCESS,
    DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_ERROR,
    HANDLE_LIST_FILTER_CHANGE_CLEAR,
    HANDLE_LIST_FILTER_CHANGE,

    DISPLAY_PRODUCTSFILTER_BEGIN,
    DISPLAY_PRODUCTS_FILTER,
    DISPLAY_PRODUCTSFILTER_ERROR,
    HANDLE_CHART_CONTROL_CLEAR,
} from "./apiDashboardAction.js"
const apiDashboardReducer = (state, action) =>{

    //list filter
    if(action.type === HANDLE_FILTER_ALL){
      return {
        ...state,
        apiDashboardListFilterQuery: action.payload
      }
    }

    if(action.type === HANDLE_FILTER_ALL){
      return {
        ...state,
        apiDashboardFilterQuery: action.payload,
        
      }
    }

    if(action.type === HANDLE_FILTER_ALL_CLEAR){
      return {
        ...state,
        apiDashboardListFilterQuery: {},
        apiDashboardFilterQuery: {},
      }
    }

    if(action.type === HANDLE_CHART_CONTROL){
        return{
            ...state,
            chartIsVisable: action.payload.chartIsVisable
        }
    }

    if(action.type === HANDLE_CHART_CONTROL_CLEAR){
        return{
            ...state,
            chartIsVisable: action.payload.chartIsVisable
        }
    }
    
    if(action.type === HANDLE_FILTER_CHANGE){
      const key = Object.keys(action.payload)
      // const value = action.payload[key].value
      let value;
      if (action.payload[key].value) {
        value = action.payload[key]?.value;
      } else if(action.payload[key].length > 0) {
        value = action.payload[key]?.map((id) => id.value).join(",");
      }else{
          const { [key]: removed, ...newFilterQuery } = state.apiDashboardFilterQuery;
            return {
                ...state,
                apiDashboardFilterQuery: newFilterQuery,
            };
      }
      return {
        ...state,
        apiDashboardFilterQuery:{
          ...state.apiDashboardFilterQuery,
          [key]:value
        },
      }
    } 

    if(action.type === HANDLE_FILTER_CHANGE_CLEAR){
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.apiDashboardFilterQuery };
      const { [key]: removedKey, ...updatedObj } = queryList;
    return {
      ...state,
      apiDashboardFilterQuery: updatedObj,
    //   apiDashboardListFilterQuery: {},
    };
    }

    if(action.type === HANDLE_LIST_FILTER_ALL_CLEAR){
      return {
        ...state,
        apiDashboardListFilterQuery: {},
      }
    }

    if(action.type === HANDLE_LIST_FILTER_CHANGE_CLEAR){
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.apiDashboardListFilterQuery};
      const { [key]: removedKey, ...updatedObj } = queryList;
    return {
      ...state,
      apiDashboardListFilterQuery: updatedObj,
    };
    }

    if(action.type === HANDLE_LIST_FILTER_CHANGE){
    //   const key = Object.keys(action.payload)
    //   // const value = action.payload[key].value
    //   let value;
    //   if (action.payload[key].value) {
    //     value = action.payload[key].value;
    //   } else {
    //     value = action.payload[key].map((id) => id.value).join(",");
    //   }
    const key = Object.keys(action.payload)
      // const value = action.payload[key].value
      let value;
      if (action.payload[key].value) {
        value = action.payload[key]?.value;
      } else if(action.payload[key].length > 0) {
        value = action.payload[key]?.map((id) => id.value).join(",");
      }else{
          const { [key]: removed, ...newFilterQuery } = state.apiDashboardListFilterQuery;
            return {
                ...state,
                apiDashboardListFilterQuery: newFilterQuery,
            };
      }
      return {
        ...state,
        apiDashboardListFilterQuery:{
          ...state.apiDashboardListFilterQuery,
          [key]:value
        },
      }
    //   return {
    //     ...state,
    //     apiDashboardListFilterQuery:{
    //       ...state.apiDashboardListFilterQuery,
    //       [key]:value
    //     },
    // }
    } 

    if (action.type === DISPLAY_PRODUCTSFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            productsFilter: []
        };
    }
    
    if (action.type === DISPLAY_PRODUCTS_FILTER) {
      const data = action.payload.data.products;

      const groupedOptions = data.reduce((acc, product) => {
      const { productId, name, id } = product;
    
        let group = acc.find(g => g.label === productId);
        if (!group) {
            group = { label: productId, options: [] };
            acc.push(group);
        }

        group.options.push({ value: id, label: name});
        return acc;
    }, []);
      
        return {
          ...state,
          KPIBoxLoding: false,
          productsFilter: groupedOptions
        };
      }

      if (action.type === DISPLAY_PRODUCTSFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          productsFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }

    // newrequest kpi count starts
    if(action.type === DISPLAY_NEWREQUEST_COUNT_BEGIN){
        return{ 
            ...state,
            newRequestCountLoading: true,
            newRequestCountData: {}
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_COUNT_SUCCESS){
        return{ 
            ...state,
            newRequestCountLoading: false,
            newRequestCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_COUNT_ERROR){
        return{ 
            ...state,
            newRequestCountLoading: false,
            newRequestCountData: {}
        }
    }
    // newrequest kpi count end 

    // newrequest list count starts
    if(action.type === DISPLAY_NEWREQUEST_LIST_BEGIN){
        return{ 
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_LIST_SUCCESS){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_LIST_ERROR){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    // newrequest list count end 


    // completed count starts
    if(action.type === DISPLAY_COMPLETED_COUNT_BEGIN){
        return{ 
            ...state,
            completedCountLoading: true,
            completedCountData: {} 
        }
    }
    if(action.type === DISPLAY_COMPLETED_COUNT_SUCCESS){
        return{ 
            ...state,
            completedCountLoading: false,
            completedCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_COMPLETED_COUNT_ERROR){
        return{ 
            ...state,
            completedCountLoading: false,
            completedCountData: {}
        }
    }
    // completed count end 
    
    
    // completed list count starts
    if(action.type === DISPLAY_COMPLETED_LIST_BEGIN){
        return{ 
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    if(action.type === DISPLAY_COMPLETED_LIST_SUCCESS){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
          
        }
    }
    if(action.type === DISPLAY_COMPLETED_LIST_ERROR){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    // completed list count end 


    // tat count starts
    if(action.type === DISPLAY_TAT_COUNT_BEGIN){
        return{ 
            ...state,
            TATCountLoading: true,
            TATCountData: {}
        }
    }
    if(action.type === DISPLAY_TAT_COUNT_SUCCESS){
        return{ 
            ...state,
            TATCountLoading: false,
            TATCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_TAT_COUNT_ERROR){
        return{ 
            ...state,
            TATCountLoading: false,
            TATCountData: {}
        }
    }
    // tat count end 

    // err network
    if(action.type === ERR_NETWORK){
        return{ 
            ...state,
        }
    }

    // backlog req count start
    if(action.type === DISPLAY_BACKLOG_REQUEST_COUNT_BEGIN){
        return{
            ...state,
            backlogRequestCountLoading: true,
            backlogRequestCountData: [],
        }
    }

    if(action.type === DISPLAY_BACKLOG_REQUEST_COUNT_SUCCESS){
        return{
            ...state,
            backlogRequestCountLoading: false,
            backlogRequestCountData: action.payload.data,
        }
    }

    if(action.type === DISPLAY_BACKLOG_REQUEST_COUNT_ERROR){
        return{
            ...state,
            backlogRequestCountLoading: false,
            backlogRequestCountData: [],
        }
    }
    // backlog req count end

    // backlog list count starts
    if(action.type === DISPLAY_BACKLOG_REQUEST_LIST_BEGIN){
        return{ 
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    if(action.type === DISPLAY_BACKLOG_REQUEST_LIST_SUCCESS){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }
    if(action.type === DISPLAY_BACKLOG_REQUEST_LIST_ERROR){
        return{ 
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    // backlog list count end 

    if(action.type === DISPLAY_TOBE_STARTED_COUNT_BEGIN){
        return{
            ...state,
            toBeStartedCountLoading: true,
            toBeStartedCountData: {}
        }
    }
    if(action.type === DISPLAY_TOBE_STARTED_COUNT_SUCCESS){
        return{
            ...state,
            toBeStartedCountLoading: false,
            toBeStartedCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_TOBE_STARTED_COUNT_ERROR){
        return{
            ...state,
            toBeStartedCountLoading: true,
            toBeStartedCountData: {}
        }
    }

    if(action.type === DISPLAY_TOBESTARTETD_REQUEST_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_TOBESTARTETD_REQUEST_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_TOBESTARTETD_REQUEST_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_IN_PROGRESS_COUNT_BEGIN){
        return{
            ...state,
            inProgressCountLoading: true,
            inProgressCountData: {}
        }
    }
    if(action.type === DISPLAY_IN_PROGRESS_COUNT_SUCCESS){
        return{
            ...state,
            inProgressCountLoading: false,
            inProgressCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_IN_PROGRESS_COUNT_ERROR){
        return{
            ...state,
            inProgressCountLoading: true,
            inProgressCountData: {}
        }
    }

    if(action.type === DISPLAY_INPROGRESS_REQUEST_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }
    if(action.type === DISPLAY_INPROGRESS_REQUEST_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_INPROGRESS_REQUEST_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }


    if(action.type === DISPLAY_BLOCKED_COUNT_BEGIN){
        return{
            ...state,
            blockedCountLoading: true,
            blockedCountData: {}
        }
    }
    if(action.type === DISPLAY_BLOCKED_COUNT_SUCCESS){
        return{
            ...state,
            blockedCountLoading: false,
            blockedCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_BLOCKED_COUNT_ERROR){
        return{
            ...state,
            blockedCountLoading: true,
            blockedCountData: {}
        }
    }

    if(action.type === DISPLAY_BLOCKED_REQUEST_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_BLOCKED_REQUEST_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_BLOCKED_REQUEST_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_CANCELLED_COUNT_BEGIN){
        return{
            ...state,
            cancelledCountLoading: true,
            cancelledCountData: {}
        }
    }
    if(action.type === DISPLAY_CANCELLED_COUNT_SUCCESS){
        return{
            ...state,
            cancelledCountLoading: false,
            cancelledCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_CANCELLED_COUNT_ERROR){
        return{
            ...state,
            cancelledCountLoading: true,
            cancelledCountData: {}
        }
    }

    if(action.type === DISPLAY_CANCELLED_REQUEST_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_CANCELLED_REQUEST_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_CANCELLED_REQUEST_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }



    if(action.type === DISPLAY_TOTAL_DOCUMENT_COUNT_BEGIN){
        return{
            ...state,
            totalDocumentCountLoading: true,
            totalDocumentCountData: {}
        }
    }
    if(action.type === DISPLAY_TOTAL_DOCUMENT_COUNT_SUCCESS){
        return{
            ...state,
            totalDocumentCountLoading: false,
            totalDocumentCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_TOTAL_DOCUMENT_COUNT_ERROR){
        return{
            ...state,
            totalDocumentCountLoading: false,
            totalDocumentCountData: {}
        }
    }

    if(action.type === DISPLAY_TOTAL_CUSTOMER_COUNT_BEGIN){
        return{
            ...state,
            totalCustomerCountLoading: true,
            totalCustomerCountData: {}
        }
    }
    if(action.type === DISPLAY_TOTAL_CUSTOMER_COUNT_SUCCESS){
        return{
            ...state,
            totalCustomerCountLoading: false,
            totalCustomerCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_TOTAL_CUSTOMER_COUNT_ERROR){
        return{
            ...state,
            totalCustomerCountLoading: false,
            totalCustomerCountData: {}
        }
    }

    if(action.type === DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_TOTAL_CUSTOMER_PLATFORM_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_BEGIN){
        return{
            ...state,
            totalEnrichmentPlatformLoading: true,
            totalEnrichmentPlatformCountData: {}
        }
    }
    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_SUCCESS){
        return{
            ...state,
            totalEnrichmentPlatformLoading: false,
            totalEnrichmentPlatformCountData: action.payload.data
        }
    }
    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_COUNT_ERROR){
        return{
            ...state,
            totalEnrichmentPlatformLoading: false,
            totalEnrichmentPlatformCountData: {}
        }
    }

    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_BEGIN){
        return{
            ...state,
            isApiDashboardListLoading: true,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_SUCCESS){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: action.payload.data.data,
            getApiDashboardListDataCount: action.payload.data.count, 
        }
    }

    if(action.type === DISPLAY_TOTAL_ENRICHMENT_PLATFORM_LIST_ERROR){
        return{
            ...state,
            isApiDashboardListLoading: false,
            getApiDashboardListData: [],
            getApiDashboardListDataCount: 0, 
        }
    }

    if(action.type === DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_BEGIN){
        return{
            ...state,
            newRequestMonthlyWiseLoading: true,
            newRequestMonthlyWiseXaxis: [],
            newRequestMonthlyWiseYaxis: [],
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_SUCCESS){
        const xaxis = action.payload.data.result.map((id)=>{return id.monthName})
        const yaxis = action.payload.data.result.map((id)=>{return id.projectCount})
        return{
            ...state,
            newRequestMonthlyWiseLoading: false,
            newRequestMonthlyWiseXaxis: xaxis,
            newRequestMonthlyWiseYaxis: yaxis,
        }
    }
    if(action.type === DISPLAY_NEWREQUEST_MONTHLYWISE_REQUEST_ERROR){
        return{
            ...state,
            newRequestMonthlyWiseLoading: false,
            newRequestMonthlyWiseXaxis: [],
            newRequestMonthlyWiseYaxis: []
        }
    }

    if(action.type === DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_BEGIN){
        return{
            ...state,
            completedMonthlyWiseLoading: false,
            completedMonthlyWiseXaxis: [],
            completedMonthlyWiseYaxis: [],
        }
    }
    if(action.type === DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_SUCCESS){
        const xaxis = action.payload.data.result.map((id)=>{return id.monthName})
        const yaxis = action.payload.data.result.map((id)=>{return id.projectCount})
        return{
            ...state,
            completedMonthlyWiseLoading: false,
            completedMonthlyWiseXaxis: xaxis,
            completedMonthlyWiseYaxis: yaxis,
        }
    }
    if(action.type === DISPLAY_COMPLETED_MONTHLYWISE_REQUEST_ERROR){
        return{
            ...state,
            completedMonthlyWiseLoading: false,
            completedMonthlyWiseXaxis: [],
            completedMonthlyWiseYaxis: [],
        }
    }
    if(action.type === DISPLAY_BACKLOG_BY_PRODUCTS_BEGIN){
        return{
            ...state,
            backLogByProductsLoading: true, 
            backLogByProductsXaxisData: [],
            backLogByProductsYaxisData: [],

        }
    }
    if(action.type === DISPLAY_BACKLOG_BY_PRODUCTS_SUCCESS){
        const xaxis = action.payload.data.data.map((id)=>{return id?.productName ? id.productName : "NA"})
        const yaxis = action.payload.data.data.map((id)=>{return id.projectCount})
        return{
            ...state,
            backLogByProductsLoading: false, 
            backLogByProductsXaxisData: xaxis,
            backLogByProductsYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_BACKLOG_BY_PRODUCTS_ERROR){
        return{
            ...state,
            backLogByProductsLoading: false, 
            backLogByProductsXaxisData: [],
            backLogByProductsYaxisData: [],
        }
    }

    if(action.type === DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_BEGIN){
        return{
            ...state,
            backLogOnboardingByProductsLoading: false,
            backLogOnboardingByProductsXaxisData: [],
            backLogOnboardingByProductsYaxisData: [],
        }
    }
    if(action.type === DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_SUCCESS){
        const xaxis = action.payload.data.data.map((id)=>{return id?.productName ? id.productName : "NA"})
        const yaxis = action.payload.data.data.map((id)=>{return id.projectCount})
        return{
            ...state,
            backLogOnboardingByProductsLoading: false,
            backLogOnboardingByProductsXaxisData: xaxis,
            backLogOnboardingByProductsYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_BACKLOG_ONBOARDING_BY_PRODUCTS_ERROR){
        return{
            ...state,
            backLogOnboardingByProductsLoading: false,
            backLogOnboardingByProductsXaxisData: [],
            backLogOnboardingByProductsYaxisData: [],
        }
    }

    if(action.type === DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_BEGIN){
        return{
            ...state,
            backLogEnrichmentPlatformLoading: false,
            backLogEnrichmentPlatformXaxisData: [],
            backLogEnrichmentPlatformYaxisData: [],
        }
    }
    if(action.type === DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_SUCCESS){
        const xaxis = action.payload.data.data.map((id)=>{return id?.thirdpartyName|| "NA"})
        const yaxis = action.payload.data.data.map((id)=>{return id.nameCount})
        return{
            ...state,
            backLogEnrichmentPlatformLoading: false,
            backLogEnrichmentPlatformXaxisData: xaxis,
            backLogEnrichmentPlatformYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_BACKLOG_ENRICHMENT_PLATFORMS_ERROR){
        return{
            ...state,
            backLogEnrichmentPlatformLoading: false,
            backLogEnrichmentPlatformXaxisData: [],
            backLogEnrichmentPlatformYaxisData: [],
        }
    }
    if(action.type === DISPLAY_LOA_BY_SCOPE_PIE_BEGIN){
        return{
            ...state,
            loaByScopeLoading: false,
            loaByScopeXaxisData: [],
            loaByScopeYaxisData: [],
        }
    }
    if(action.type === DISPLAY_LOA_BY_SCOPE_PIE_SUCCESS){
        const xaxis = action.payload.data.data.map((id)=>{return id.scopeName})
        const yaxis = action.payload.data.data.map((id)=>{return id.countPercentage})
        return{
            ...state,
            loaByScopeLoading: false,
            loaByScopeXaxisData: xaxis,
            loaByScopeYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_LOA_BY_SCOPE_PIE_ERROR){
        return{
            ...state,
            loaByScopeLoading: false,
            loaByScopeXaxisData: [],
            loaByScopeYaxisData: [],
        }
    }
    if(action.type === DISPLAY_ENRICHMENT_BY_LAYER_PIE_BEGIN){
        return{
            ...state,
            enrichmentByLayer:false,
            enrichmentByLayerXaxisData: [],
            enrichmentByLayerYaxisData: [],
        }
    }
    if(action.type === DISPLAY_ENRICHMENT_BY_LAYER_PIE_SUCCESS){
        const xaxis = action.payload.data?.finalData.map((id)=>{return id.layer})
        const yaxis = action.payload.data?.finalData.map((id)=>{return id.countPercentage})
        return{
            ...state,
            enrichmentByLayer:false,
            enrichmentByLayerXaxisData: xaxis,
            enrichmentByLayerYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_ENRICHMENT_BY_LAYER_PIE_ERROR){
        return{
            ...state,
            enrichmentByLayer:false,
            enrichmentByLayerXaxisData: [],
            enrichmentByLayerYaxisData: [],
        }
    }

    if(action.type === DISPLAY_ENRICHMENT_BY_TEAM_PIE_BEGIN){
        return{
            ...state,
            enrichmentByTeam:false,
            enrichmentByTeamXaxisData: [],
            enrichmentByTeamYaxisData: [],
        }
    }
    if(action.type === DISPLAY_ENRICHMENT_BY_TEAM_PIE_SUCCESS){
        const xaxis = action.payload.data.finalteamData.map((id)=>{return id.teamName})
        const yaxis = action.payload.data.finalteamData.map((id)=>{return id.countPercentage})
        return{
            ...state,
            enrichmentByTeam:false,
            enrichmentByTeamXaxisData: xaxis,
            enrichmentByTeamYaxisData: yaxis,
        }
    }
    if(action.type === DISPLAY_ENRICHMENT_BY_TEAM_PIE_ERROR){
        return{
            ...state,
            enrichmentByTeam:false,
            enrichmentByTeamXaxisData: [],
            enrichmentByTeamYaxisData: [],
        }
    }
}
export default apiDashboardReducer;