//dashboardReducer.js

import { 
  DISPLAY_BACKLOG_COUNT, 
  DISPLAY_BACKLOG_COUNT_BEGIN, 
  DISPLAY_BACKLOG_COUNT_ERROR,
  
  DISPLAY_TOBESTARTED_COUNT,
  DISPLAY_TOBESTARTED_BEGIN,
  DISPLAY_TOBESTARTED_ERROR,

  DISPLAY_INPROGRESS_COUNT,
  DISPLAY_INPROGRESS_BEGIN,
  DISPLAY_INPROGRESS_ERROR,

  DISPLAY_BLOCKED_COUNT,
  DISPLAY_BLOCKED_BEGIN,
  DISPLAY_BLOCKED_ERROR,

  DISPLAY_CANCELLED_COUNT,
  DISPLAY_CANCELLED_BEGIN,
  DISPLAY_CANCELLED_ERROR,

  DISPLAY_NOUPDATE_BEGIN,
  DISPLAY_NOUPDATE_COUNT,
  DISPLAY_NOUPDATE_ERROR,

  DISPLAY_NEWREQUESTS_BEGIN,
  DISPLAY_NEWREQUESTS_COUNT,
  DISPLAY_NEWREQUESTS_ERROR,

  DISPLAY_UPCOMINGDELIVERIES_BEGIN,
  DISPLAY_UPCOMINGDELIVERIES_COUNT,
  DISPLAY_UPCOMINGDELIVERIES_ERROR,

  DISPLAY_DEPLOYEDPROJECTS_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_COUNT,
  DISPLAY_DEPLOYEDPROJECTS_ERROR,

  DISPLAY_BYPRODUCT_BEGIN,
  DISPLAY_BYPRODUCT_CHART,
  DISPLAY_BYPRODUCT_ERROR,

  DISPLAY_BYMILESTONE_BEGIN,
  DISPLAY_BYMILESTONE_CHART,
  DISPLAY_BYMILESTONE_ERROR,

  DISPLAY_NEWPROJECTS_BEGIN,
  DISPLAY_NEWPROJECTS_CHART,
  DISPLAY_NEWPROJECTS_ERROR,

  DISPLAY_DEPLOYEDCHART_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_CHART,
  DISPLAY_DEPLOYEDCHART_ERROR,

  DISPLAY_DEPLOYEDLIST_BEGIN,
  DISPLAY_DEPLOYEDPROJECTS_LIST,
  DISPLAY_DEPLOYEDLIST_ERROR,

  DISPLAY_UPCOMINGLIST_BEGIN,
  DISPLAY_UPCOMINGDELIVERY_LIST,
  DISPLAY_UPCOMINGLIST_ERROR,

  DISPLAY_PRODUCTSFILTER_BEGIN,
  DISPLAY_PRODUCTS_FILTER,
  DISPLAY_PRODUCTSFILTER_ERROR,

  DISPLAY_TEAMSFILTER_BEGIN,
  DISPLAY_TEAMS_FILTER,
  DISPLAY_TEAMSFILTER_ERROR,

  DISPLAY_TYPEFILTER_BEGIN,
  DISPLAY_TYPE_FILTER,
  DISPLAY_TYPEFILTER_ERROR,

  DISPLAY_CHANNELFILTER_BEGIN,
  DISPLAY_CHANNEL_FILTER,
  DISPLAY_CHANNELFILTER_ERROR,
  
  DISPLAY_SEGMENTFILTER_BEGIN,
  DISPLAY_SEGMENT_FILTER,
  DISPLAY_SEGMENTFILTER_ERROR,

  DISPLAY_CATEGORYFILTER_BEGIN,
  DISPLAY_CATEGORY_FILTER,
  DISPLAY_CATEGORYFILTER_ERROR,

  HANDLE_FILTER_CHANGE,
  HANDLE_FILTER_CHANGE_CLEAR,
} from "./dashboardAction";

  
  const dashboardReducer = (state, action) => {

    if(action.type === HANDLE_FILTER_CHANGE){
      const key = Object.keys(action.payload)
      const value = action.payload[key].value
      console.log("handle filter reducer",action.payload,key,value,"dashboardQuery:",state.dashboardFilterQuery)
      return {
        ...state,
        dashboardFilterQuery:{
          ...state.dashboardFilterQuery,
          [key]:value
        },
        // backLogCount: {},
        // toBeStartedCount: {},
        // inProgressCount: {},
        // blockedCount: {},
        // cancelledCount: {},
        // noUpdateCount: {},
        // newRequestCount: {},
        // upcomingDeliveryCount: {},
        // deployedProjectsCount: {},
        // byProductChartX: [],
        // byProductChartY: [],
        // byMilestoneChartX: [],
        // byMilestoneChartY: [],
        // newProjectsChartX: [],
        // newProjectsChartY: [],
        // deployedChartX: [],
        // deployedChartY: [],
        // deployedDashboardList:[],
        // upcommingDeliveriesList:[],
      }
    } 

    if(action.type === HANDLE_FILTER_CHANGE_CLEAR){
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.dashboardFilterQuery };
      const { [key]: removedKey, ...updatedObj } = queryList;
      console.log("handle filter reducer clear",Object.keys(action.payload)[0],"queryList",queryList,"updatedObject:",updatedObj);

    return {
      ...state,
      dashboardFilterQuery: updatedObj,
    };
    }

    if (action.type === DISPLAY_BACKLOG_COUNT_BEGIN){
        return {
            ...state,
            KPIBoxBackLogLoading: true,
            backLogCount: {} 
        };
    }
    
    if (action.type === DISPLAY_BACKLOG_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          KPIBoxBackLogLoading: false,
          backLogCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_BACKLOG_COUNT_ERROR) {
        return {
          ...state,
          KPIBoxBackLogLoading: false,
          backLogCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_TOBESTARTED_BEGIN){
        return {
            ...state,
            toBeStartedLoader: true,
            toBeStartedCount: {} 
        };
    }
    
    if (action.type === DISPLAY_TOBESTARTED_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          toBeStartedLoader: false,
          toBeStartedCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_TOBESTARTED_ERROR) {
        return {
          ...state,
          toBeStartedLoader: false,
          toBeStartedCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_INPROGRESS_BEGIN){
        return {
            ...state,
            inProgressLoader: true,
            inProgressCount: {} 
        };
    }
    
    if (action.type === DISPLAY_INPROGRESS_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          inProgressLoader: false,
          inProgressCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_INPROGRESS_ERROR) {
        return {
          ...state,
          inProgressLoader: false,
          inProgressCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_BLOCKED_BEGIN){
        return {
            ...state,
            blockedLoader: true,
            blockedCount: {} 
        };
    }
    
    if (action.type === DISPLAY_BLOCKED_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          blockedLoader: false,
          blockedCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_BLOCKED_ERROR) {
        return {
          ...state,
          blockedLoader: false,
          blockedCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_CANCELLED_BEGIN){
        return {
            ...state,
            cancelledLoader: true,
            cancelledCount: {} 
        };
    }
    
    if (action.type === DISPLAY_CANCELLED_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          cancelledLoader: false,
          cancelledCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_CANCELLED_ERROR) {
        return {
          ...state,
          cancelledLoader: false,
          cancelledCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_NOUPDATE_BEGIN){
        return {
            ...state,
            noUpdateLoader: true,
            noUpdateCount: {} 
        };
    }
    
    if (action.type === DISPLAY_NOUPDATE_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          noUpdateLoader: false,
          noUpdateCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_NOUPDATE_ERROR) {
        return {
          ...state,
          noUpdateLoader: false,
          noUpdateCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_NEWREQUESTS_BEGIN){
        return {
            ...state,
            newRequestLoader: true,
            newRequestCount: {} 
        };
    }
    
    if (action.type === DISPLAY_NEWREQUESTS_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          newRequestLoader: false,
          newRequestCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_NEWREQUESTS_ERROR) {
        return {
          ...state,
          newRequestLoader: false,
          newRequestCount: {},
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_UPCOMINGDELIVERIES_BEGIN){
        return {
            ...state,
            upcomingDeliveryLoader: true,
            upcomingDeliveryCount: {} 
        };
    }
    
    if (action.type === DISPLAY_UPCOMINGDELIVERIES_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          upcomingDeliveryLoader: false,
          upcomingDeliveryCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_UPCOMINGDELIVERIES_ERROR) {
        return {
          ...state,
          upcomingDeliveryLoader: false,
          upcomingDeliveryCount: {},
          showAlert: true,
          setColor: "red"
        };
      }




      if (action.type === DISPLAY_DEPLOYEDPROJECTS_BEGIN){
        return {
            ...state,
            deployedProjectsLoader: true,
            deployedProjectsCount: {} 
        };
    }
    
    if (action.type === DISPLAY_DEPLOYEDPROJECTS_COUNT) {
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          deployedProjectsLoader: false,
          deployedProjectsCount: action.payload.data
        };
      }

      if (action.type === DISPLAY_DEPLOYEDPROJECTS_ERROR) {
        return {
          ...state,
          deployedProjectsLoader: false,
          deployedProjectsCount: {},
          showAlert: true,
          setColor: "red"
        };
      }




      if (action.type === DISPLAY_BYPRODUCT_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            byProductChartX: [],
            byProductChartY: [] 
        };
    }
    
    if (action.type === DISPLAY_BYPRODUCT_CHART) {
        const xaxis = action.payload.data.projectProductsCounts.map((id)=>{return id.productName})
        const yaxis = action.payload.data.projectProductsCounts.map((id)=>{return id.projectCount})

        console.log("kpi dashboard chart:",action.payload.data.projectProductsCounts,xaxis,yaxis)
        return {
          ...state,
          KPIBoxLoding: false,
          byProductChartX: xaxis,
          byProductChartY: yaxis
        };
      }

      if (action.type === DISPLAY_BYPRODUCT_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          byProductChartX: [],
            byProductChartY: [], 
          showAlert: true,
          setColor: "red"
        };
      }

      if (action.type === DISPLAY_BYMILESTONE_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            byMilestoneChartX: [],
            byMilestoneChartY: []  
        };
    }
    
    if (action.type === DISPLAY_BYMILESTONE_CHART) {
      const xaxis = action.payload.data.result.milestoneCounts.map((id)=>{return id.milestoneName})
        const yaxis = action.payload.data.result.milestoneCounts.map((id)=>{return id.count})
        console.log("kpi dashboard mileStone",action.payload.data.projectMilestoneCounts,xaxis,yaxis)
        return {
          ...state,
          KPIBoxLoding: false,
          byMilestoneChartX: xaxis,
          byMilestoneChartY: yaxis
        };
      }

      if (action.type === DISPLAY_BYMILESTONE_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          byMilestoneChartX: [],
          byMilestoneChartY: [],
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_NEWPROJECTS_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            newProjectsChartX: [],
            newProjectsChartY: []  
        };
    }
    
    if (action.type === DISPLAY_NEWPROJECTS_CHART) {
        const xaxis = action.payload.data.result.data.map((id)=>{return id.monthName})
        const yaxis = action.payload.data.result.data.map((id)=>{return id.projectCount})
        console.log("kpi dashboard mileStone",action.payload.data.result.data.projectCount,xaxis,yaxis)
        return {
          ...state,
          KPIBoxLoding: false,
          newProjectsChartX: xaxis,
          newProjectsChartY: yaxis,
        };
      }

      if (action.type === DISPLAY_NEWPROJECTS_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          newProjectsChartX: [],
          newProjectsChartY: [],
          showAlert: true,
          setColor: "red"
        };
      }


      if (action.type === DISPLAY_DEPLOYEDCHART_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            deployedChartX: [],
            deployedChartY: []  
        };
    }
    
    if (action.type === DISPLAY_DEPLOYEDPROJECTS_CHART) {
        const xaxis = action.payload.data.result.data.map((id)=>{return id.monthName})
        const yaxis = action.payload.data.result.data.map((id)=>{return id.projectCount})
        console.log("kpi dashboard mileStone",action.payload.data.result.data.projectCount,xaxis,yaxis)
        return {
          ...state,
          KPIBoxLoding: false,
          deployedChartX: xaxis,
          deployedChartY: yaxis,
        };
      }

      if (action.type === DISPLAY_DEPLOYEDCHART_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          deployedChartX: [],
          deployedChartY: [],
          showAlert: true,
          setColor: "red"
        };
      }


      if (action.type === DISPLAY_DEPLOYEDLIST_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            deployedDashboardList: [],
        };
    }
    
    if (action.type === DISPLAY_DEPLOYEDPROJECTS_LIST) {
        // const projectId = action.payload.data.result.map((id)=>{return id.projectId})
        // const type = action.payload.data.result.map((id)=>{return id.type})
        // const product = action.payload.data.result.map((id)=>{return id.product})
        // const partner = action.payload.data.result.map((id)=>{return id.partner})
        // const platform = action.payload.data.result.map((id)=>{return id.platform})
        // const milestone = action.payload.data.result.map((id)=>{return id.milestone})
        // const status = action.payload.data.result.map((id)=>{return id.status})
        // const goliveDate = action.payload.data.result.map((id)=>{return id.goliveDate})
        // console.log("Action Payload:", action.payload);
        // console.log("Result Data:", action.payload.data);
        // console.log("Result Array:", action.payload.data.result);
        
        // console.log("kpi dashboard mileStone",action.payload.data.result.data.projectCount,xaxis,yaxis)
        return {
          ...state,
          KPIBoxLoding: false,
          deployedDashboardList: action.payload.data.result.data
          // D_PROJECTID: projectId,
          // D_TYPE: type,
          // D_PRODUCT: product,
          // D_PARTNER: partner,
          // D_PLATFORM: platform,
          // D_MILESTONE: milestone,
          // D_STATUS:status,
          // D_GOLIVEDATE: goliveDate
        };
      }

      if (action.type === DISPLAY_DEPLOYEDLIST_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          deployedDashboardList: [],
          showAlert: true,
          setColor: "red"
        };
      }
      
      if (action.type === DISPLAY_UPCOMINGLIST_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            upcommingDeliveriesList:[],
 
        };
    }


      if (action.type === DISPLAY_UPCOMINGDELIVERY_LIST) {
        return {
          ...state,
          KPIBoxLoding: false,
          upcommingDeliveriesList: action.payload.data.result.data
        };
      }

      if (action.type === DISPLAY_UPCOMINGLIST_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          upcommingDeliveriesList: [],
          showAlert: true,
          setColor: "red"
        };
      }



      if (action.type === DISPLAY_PRODUCTSFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            productsFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_PRODUCTS_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi dashboard count",action.payload)
        return {
          ...state,
          KPIBoxLoding: false,
          productsFilter: mapData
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


      if (action.type === DISPLAY_TEAMSFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            teamsFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_TEAMS_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi team filter list", data)
        return {
          ...state,
          KPIBoxLoding: false,
          teamsFilter: mapData
        };
      }

      if (action.type === DISPLAY_TEAMSFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          teamsFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }


      if (action.type === DISPLAY_TYPEFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            typeFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_TYPE_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi team filter list", data)
        return {
          ...state,
          KPIBoxLoding: false,
          typeFilter: mapData
        };
      }

      if (action.type === DISPLAY_TYPEFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          typeFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }

      if (action.type === DISPLAY_CHANNELFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            channelFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_CHANNEL_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi team filter list", data)
        return {
          ...state,
          KPIBoxLoding: false,
          channelFilter: mapData
        };
      }

      if (action.type === DISPLAY_CHANNELFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          channelFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }

      if (action.type === DISPLAY_SEGMENTFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            segmentFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_SEGMENT_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi team filter list", data)
        return {
          ...state,
          KPIBoxLoding: false,
          segmentFilter: mapData
        };
      }

      if (action.type === DISPLAY_SEGMENTFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          segmentFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }

      if (action.type === DISPLAY_CATEGORYFILTER_BEGIN){
        return {
            ...state,
            KPIBoxLoding: true,
            categoryFilter: {} 
        };
    }
    
    if (action.type === DISPLAY_CATEGORY_FILTER) {
      const data = action.payload.data;
      const mapData = data.map((id)=>{return {value: id.id,label:id.name}})
        console.log("kpi category filter list", data)
        return {
          ...state,
          KPIBoxLoding: false,
          categoryFilter: mapData
        };
      }

      if (action.type === DISPLAY_CATEGORYFILTER_ERROR) {
        return {
          ...state,
          KPIBoxLoding: false,
          categoryFilter: [],
          showAlert: true,
          setColor: "red"
        };
      }
  };
  
  export default dashboardReducer;
  