import React, { useContext, useReducer, useState } from "react";
import axios from "axios";
import { formatISOdate, formatUTC } from "../../utils/formatedDates";
import { roadmapApi, roadmapProjectListApi } from "../../api/roadmap";
import {
  DISPLAY_PARTNER_INFORMATION,
  DISPLAY_PARTNER_INFORMATION_BEGIN,
  DISPLAY_STATUS,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION,
  EDIT_ROADMAPCOMMENTS_BEGIN,
  EDIT_ROADMAPCOMMENTS,
  HANDLE_CHANGE,
  HANDLE_PROJECT_FILTER,
  ADD_ROADMAPCOMMENTS_BEGIN,
  ADD_ROADMAPCOMMENTS,
  EDIT_EXTENDROADMAP_BEGIN,
  EDIT_EXTENDROADMAP,
  EDIT_EXTENDROADMAP_ERROR,
  EDIT_UPDATEROADMAPSTATUS_BEGIN,
  EDIT_UPDATEROADMAPSTATUS,
  EDIT_UPDATEROADMAPSTATUS_ERROR,
  EDIT_ONHOLDROADMAPSTATUS_BEGIN,
  EDIT_ONHOLDROADMAPSTATUS,
  EDIT_ONHOLDROADMAPSTATUS_ERROR,
  EDIT_CANCELROADMAPSTATUS_BEGIN,
  EDIT_CANCELROADMAPSTATUS,
  EDIT_CANCELROADMAPSTATUS_ERROR,
  CLEAR_VALUES,
  GET_PROJECTLIST_OPTION_BEGIN,
  GET_PROJECTLIST_OPTION,
  GET_PROJECTLIST_OPTION_ERROR,
  GET_PROJECTLIST_FILTEROPTION_BEGIN,
  GET_PROJECTLIST_FILTEROPTION,
  GET_PROJECTLIST_FILTEROPTION_ERROR,
  GET_PROJECTLIST_DATA_BEGIN,
  GET_PROJECTLIST_DATA,
  GET_PROJECTLIST_DATA_ERROR,
  GET_ROADMAPLIST_DATA_BEGIN,
  GET_ROADMAPLIST_DATA,
  GET_ROADMAPLIST_DATA_ERROR,
  GET_ROADMAPLIST_DATA2_BEGIN,
  GET_ROADMAPLIST_DATA2,
  GET_ROADMAPLIST_DATA2_ERROR,
  HANDLE_PROJECT_FILTER_CLEAR,
} from "./roadmapAction";
import roadmapReducer from "./roadmapReducer";
import serverHost from "../globalContext/appContext";

export const initialState = {
  isLoading: false,
  showAlert: false,
  // test
  showCommentAlert: false,
  showStatusAlert: false,
  // test loader
  showReqAlert: false,
  isPartnerLoading: false,
  isRoadmapProjectListLoading: false,
  isProjectFilterLoading: false,
  isCommentLoading: false,
    // Roamdmap List data
  isRoadmapListLoading: false,
  alertText: "",
  alertType: "",
  // view roadmap
  partnerInformation: {},
  title: "",
  productInformation: {},
  roadmapInformation: {},
  carrierIcon: [],
  // view roamap - comments
  roadmapComments: [],
  editComments: "",
  effectiveDate: "",
  editUserId: "",
  selectedDate: null,
  selectStatusId: null,
  isModal: false,
  extendStatusCode: null,
  // project list filters
  projectFilterType: [],
  projectFilterPriorites: [],
  projectFilterProducts: [],
  projectFilterChannel: [],
  projectFilterStatus: [],
  roadmapFilterStatus: [],
  projectFilterMilestone: [],
  projectFilterMessageType: [],
  projectFilterWeather: [],
  projectFilterPartner: [],
  projectFilterPlaform: [],
  projectListQuery: {},
  // some data in create form
  createFormChannelTypeOption: [],
  createFormCountryListOption: [],
  createFormCarrierListOption: [],
  createFormProductList: [],
  createFormPlaformList: [],
  createFormTeamList: [],
  createIntegrationTypeList: [],
  // roadmap Project list data
  roadmapProjectList: [],
  roadmapProjectListCount: null,
  // roadmap dataList for list & ganttChart
  roadmapDataList: [],
  roadmapDataListCount: 0,
  showGanttError: ""
  
};

const localhost = "http://localhost:4000";
// const REACT_APP_API_URL = "http://10.30.99.160:4000"
const REACT_APP_API_URL = process.env.REACT_APP_API_URL; 
const localhostEnv = process.env.REACT_APP_API_URL;


const axiosInstance = axios.create({baseURL: REACT_APP_API_URL})
// const axiosInstance = serverHost
const RoadmapContext = React.createContext();
const RoadmapProvider = ({ children }) => {
  const [state, dispatch] = useReducer(roadmapReducer, initialState);
  // console.log("projectListQuery From Context ", state.projectListQuery);
  const displayAlert = () => {
    dispatch({ type: DISPLAY_STATUS });
  };
  const handleChange = ({ name, value }) => {
    // console.log("handle name", name, "handle Value", value);
    dispatch({
      type: HANDLE_CHANGE,
      payload: { name, value },
    });
  };

  const handleChangeFilter = ({ value, type }) => {
    // filterType - type
    // value - 'ND'
    // console.log("handleChangeFilter","type",type,"value",value)
    if (value !== "" && value !== "-") {
    // console.log("value handleChangeFilter","type",type,"value",value)
      dispatch({
        type: HANDLE_PROJECT_FILTER,
        payload: { ...state, type, value },
      });
    }
    if (value === "" || value === "-") {
    // console.log("clear handleChangeFilter","type - ",type,"value -",value)
      dispatch({
        type: HANDLE_PROJECT_FILTER_CLEAR,
        payload: { ...state, type, value },
      });
    }
  };

  // GET Request
  const displayRoadmap = async ({ urlId }) => {
    dispatch({
      type: DISPLAY_PARTNER_INFORMATION_BEGIN,
    });
    try {
      // response
      const apiResponse = await axios
        .get(roadmapApi.getRoadmapData(REACT_APP_API_URL, urlId), {
          crossdomain: true,
        })
        .then((res) => {
          const titles = res.data.title;
          const partner = res.data.partner;
          const roadmapInfo = res.data;
          const carrierIcon = res.data.carrier;
          dispatch({
            type: DISPLAY_PARTNER_INFORMATION,
            payload: {
              partner,
              titles,
              roadmapInfo,
              carrierIcon,
            },
          });
        })
        .catch((err) => {
          // console.log(err);
        });
    } catch (err) {
      // error
      // console.log(err.response);
    }
  };
  const displayRoadmapComments = async ({ urlId }) => {
    const handleRangeHeader = (count) => {
      let add = count.split("-");
      let firstNum = Number(add[0]) + 20;
      let secoundNum = Number(add[1]) + 20;
      let result = `${firstNum}-${secoundNum}`;
      return result;
    };
    dispatch({ type: DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN });
    let count = "0-9";
    let response;
    let data = [];
    try {
      while (true) {
        response = await axios.get(
          roadmapApi.getRoadmapComments(REACT_APP_API_URL, urlId),
          {
            headers: { range: count },
            crossdomain: true,
          }
        );
        //   accumulate in previous api response
        data = [...data, ...response.data];

        if (response.status === 206) {
          count = handleRangeHeader(count);
        } else if (response.status === 200) {
          break;
        } else {
          // console.log("Unexpected response status:", response.status);
          break;
        }
      }

      dispatch({
        type: DISPLAY_ROAMDMAPCOMMENTS_INFORMATION,
        payload: {
          data,
        },
      });
    } catch (error) {
      // console.log("commentsErr", error);
    }
  };

  //POST Request
  const addRoadmapComments = async (data) => {
    // console.log("newComment", data);
    dispatch({ type: ADD_ROADMAPCOMMENTS_BEGIN });
    try {
      const response = await axios
        .post(roadmapApi.addRoadmapComments(REACT_APP_API_URL), {
          projectRoadmapId: data.urlId,
          projectType: "GEN",
          comment: data.htmlOutput,
          effectiveDate: data.selectedDate
            ? data.selectedDate
            : formatUTC(new Date()),
          roadmapStatusId: data.statusId,
          userId: 1006,
        })
        .then((res) => {
          // console.log("addcomments context", res.data, res.status);
          if (res.status === 201) {
            dispatch({
              type: ADD_ROADMAPCOMMENTS,
              payload: {
                ...state,
              },
            });
          }

          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);
        })
        .catch((err) => {
          // console.log("add comments error", err);
        });
    } catch (error) {
      // ERROR
    }
  };
  const editRoadmapComments = async (data) => {
    // console.log("id", data, data.finalDate);
    dispatch({ type: EDIT_ROADMAPCOMMENTS_BEGIN });
    try {
      const response = await axios
        .patch(
          roadmapApi.editRoadmapComments(REACT_APP_API_URL, data.id),
          {
            comment: data.htmlOutput,
            effectiveDate: data.finalDate,
            userId: 1006,
            crossdomain: true,
          }
        )
        .then((res) => {
          if (res.status === 204) {
            dispatch({
              type: EDIT_ROADMAPCOMMENTS,
              payload: {
                ...state,
              },
            });
          }
          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 100);
        })
        .catch((err) => {
          // console.log(err);
        });
    } catch (error) {
      console.log("patherror", error);
    }
  };

  const extendRoadmap = async (roadmap) => {
    // console.log("Extend roadmap", roadmap);
    dispatch({ type: EDIT_EXTENDROADMAP_BEGIN });
    try {
      const response = await axios
        .patch(roadmapApi.extendRoadmap(REACT_APP_API_URL, roadmap.id), {
          // comment: "Roadmap extended test",
          estimatedEndDate: roadmap.date,
          comment: roadmap.htmlOutput,
          // estimatedEndDate: "2023-12-06",
          userId: 1006,
          crossdomain: true,
        })
        .then((res) => {
          dispatch({
            type: EDIT_EXTENDROADMAP,
            payload: {
              ...state,
              extendStatusCode: res.status,
            },
          });
          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);
        })
        .catch((err) => {
          const errorMessage = err.response.data;
          // console.log("errorMessage", err);
          dispatch({
            type: EDIT_EXTENDROADMAP_ERROR,
            payload: {
              ...state,
              errorMessage,
            },
          });

          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);

          // console.log("server err", err);
        });
    } catch (error) {
      console.log("resolve err", error);
    }
  };

  // patch request
  const updateRoadmapStatus = async (roadmap) => {
    dispatch({ type: EDIT_UPDATEROADMAPSTATUS_BEGIN });
    try {
      const response = await axios
        .patch(roadmapApi.updateStatus(REACT_APP_API_URL, roadmap.id), {
          comment: roadmap.htmlOutput,
          statusId: roadmap.statusId,
          userId: 1006,
          updatedAt: roadmap.updatedAt,
          crossdomain: true,
        })
        .then((res) => {
          if (res.status === 204) {
            dispatch({
              type: EDIT_UPDATEROADMAPSTATUS,
              payload: {
                ...state,
              },
            });

            setTimeout(() => {
              dispatch({
                type: CLEAR_VALUES,
                payload: {
                  ...state,
                },
              });
            }, 1000);
          }
        })
        .catch((err) => {
          const errorMessage = err.response.data.message;

          dispatch({
            type: EDIT_UPDATEROADMAPSTATUS_ERROR,
            payload: {
              ...state,
              errorMessage,
            },
          });

          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);
          console.log("server err", err);
        });
    } catch (error) {
      // ERROR
      console.log("resolve err", error);
    }
  };

  const onholdRoadmapStatus = async (roadmap) => {
    // console.log("on-Hold roadmap context", roadmap);
    dispatch({ type: EDIT_ONHOLDROADMAPSTATUS_BEGIN });
    try {
      const response = await axios
        .patch(roadmapApi.onHoldStatus(REACT_APP_API_URL, roadmap.id), {
          reasonParty: roadmap.reasonParty,
          reason: roadmap.htmlOutput,
          updatedAt: roadmap.updatedAt,
          userId: 1006,
        })
        .then((res) => {
          // console.log("On-hold Status api", res);
          dispatch({
            type: EDIT_ONHOLDROADMAPSTATUS,
            payload: {
              ...state,
            },
          });

          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);
        })
        .catch((err) => {
          const errorMessage = err.response.data.message;
          dispatch({
            type: EDIT_ONHOLDROADMAPSTATUS_ERROR,
            payload: {
              ...state,
              errorMessage,
            },
          });
          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 1000);
          // console.log("resolve err", err);
        });
    } catch (err) {
      // console.log("resolve err", err);
    }
  };

  const cancelRoadmapStatus = async (roadmap) => {
    // console.log("cancelled roadmap context", roadmap);
    dispatch({ type: EDIT_CANCELROADMAPSTATUS_BEGIN });
    try {
      const response = await axios
        .patch(roadmapApi.cancelStatus(REACT_APP_API_URL, roadmap.id), {
          reasonParty: roadmap.reasonParty,
          reason: roadmap.htmlOutput,
          updatedAt: roadmap.updatedAt,
          userId: 1006,
        })
        .then((res) => {
          // console.log("Cancelled Status api", res);
          if (res.status === 204) {
            dispatch({
              type: EDIT_CANCELROADMAPSTATUS,
              payload: {
                ...state,
              },
            });
          }
        })
        .catch((err) => {
          // console.log("cancel err", err);
          const errorMessage = err.response.data.message;
          dispatch({
            type: EDIT_CANCELROADMAPSTATUS_ERROR,
            payload: {
              ...state,
              errorMessage,
            },
          });

          setTimeout(() => {
            dispatch({
              type: CLEAR_VALUES,
              payload: {
                ...state,
              },
            });
          }, 100);

          // console.log("resolve err", err);
        });
    } catch (err) {
      // console.log("resolve err", err);
    }
  };

  // project list Filters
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
        // projectMilestone,
        // createChannelTypeOption,
        // createCountryListOption,
        // createCarrierListOption,
        createProjectListOption,
        // createProjectIntegrationTypeList,
        // projectMessageType,
        // projectWeather,
      ] = await Promise.all([
        // axios.get(roadmapProjectListApi.optionProjectType(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectPriorities(localhost)),
        axiosInstance.get(roadmapProjectListApi.optionProjectProducts(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectChannel(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectStatus(localhost)),
        axiosInstance.get(roadmapProjectListApi.optionRoadmapStatus(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectMilestones(localhost)),
        // create form option
        // axios.get(roadmapProjectListApi.optionChannelType(localhost)),
        // axios.get(roadmapProjectListApi.optionCountryList(localhost)),
        // axios.get(roadmapProjectListApi.optionCarrierList(localhost)),
        axiosInstance.get(roadmapProjectListApi.optionTeamsList(localhost)),
        // axios.get(roadmapProjectListApi.optionIntegrationTypeList(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectMessageType(localhost)),
        // axios.get(roadmapProjectListApi.optionProjectWeather(localhost))
      ]);

      // const type = projectTypeResponse.data;
      // const priorities = projectPriorities.data;
      const allProductsList = projectProducts.data;
      // const channel = projectChannel.data;
      // const status = projectStatus.data;
      const roadmapStatuses = roadmapStatus.data;
      // const milestones = projectMilestone.data;
      // const channelType = createChannelTypeOption.data;
      // const countryList = createCountryListOption.data;
      // const carrierList = createCarrierListOption.data;
      const teamList = createProjectListOption.data;
      // const integrationType = createProjectIntegrationTypeList.data;
      // const messageType = projectMessageType.data
      // const weather = projectWeather.data
      
       const products = allProductsList.filter(obj => obj.hasOwnProperty('parentId')) 
      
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
          // milestones,
          // channelType,
          // countryList,
          // carrierList,
          teamList,
          // integrationType,
          // messageType,
          // weather
        },
      });
      
    } catch (error) {
      // console.log("error", error);
    }
  };

  // TODO: Project list filters : Partners & Platform
  const ProjectSearchFilter = async (query, type) => {
    // console.log("searchFilter", query, type);
    dispatch({ type: GET_PROJECTLIST_FILTEROPTION_BEGIN });
    try {
      const filterResponse = await axiosInstance.get(
        roadmapProjectListApi.optionSearchFilter(query, type)
      );
      const partnerFilter = filterResponse.data;
      dispatch({
        type: GET_PROJECTLIST_FILTEROPTION,
        payload: {
          ...state,
          partnerFilter,
        },
      });

      // console.log(filterResponse.data, "filterResponse");
    } catch (error) {
      console.log("error", error);
    }
  };

  // project list
  const projectListDataApi = async (query, urlId) => {
    dispatch({ type: GET_PROJECTLIST_DATA_BEGIN });
    try {
      const response = await axios
        .get(roadmapProjectListApi.optionProjectData(localhost, urlId), {
          params: query,
        })
        .then((res) => {
          const data = res.data;
          dispatch({
            type: GET_PROJECTLIST_DATA,
            payload: {
              ...state,
              data,
            },
          });
        })
        .catch((err) => {
          // console.log("catch err", err);
        });
    } catch (error) {
      // console.log("project list error", error);
      dispatch({ type: GET_PROJECTLIST_DATA_ERROR });
    }
  };




  // gantt chart & roadmapList
  const roadmapListDataApi = async (query={},range="0-49")=>{

     const handleRangeHeader = (count) => {
      // console.log("add", count);
      let add = count.split("-");
      let firstNum = Number(add[0]) + 10;
      let secoundNum = Number(add[1]) + 10;
      let result = `${firstNum}-${secoundNum}`;
      return result;
    };
    dispatch({ type: GET_ROADMAPLIST_DATA_BEGIN });
    let count = "0-49"
    let response;
    let data = [] 
    let errors;
    // try {
        response = await axiosInstance.get(roadmapApi.getRoadmapDataList(REACT_APP_API_URL),{params: query || {},crossdomain: true,headers:{range: range}}).then((response)=>{
          
          // console.log("response api ",response)
          if(response.status === 200 || response.status === 206){
  
          data = response.data.data
          count = response.data.count
  
            dispatch({
              type: GET_ROADMAPLIST_DATA,
              payload: {
                ...state,
                data,
                count
              }
            });
          
        }
        }).catch((error) =>{
          // console.log("error",error)
          if(error?.response.status === 400 || error.status === 404){
            // console.log("error api",error.response.data.error[0], error.response.status)
            errors = error.response.data.error[0]
              dispatch({ type: GET_ROADMAPLIST_DATA_ERROR, payload:{...state,errors} });
          }else{
            errors = error.response.data.error[0]
            // console.log("project list error", error.response.data.error, error.response.status);
            dispatch({ type: GET_ROADMAPLIST_DATA_ERROR, payload:{...state, errors} });
          }
          setTimeout(()=>{
            dispatch({ type: CLEAR_VALUES });
          },3000)

    })
  }

  const roadmapGanttChartAPI = async (query={})=>{
      const handleRangeHeader = (count) => {
      // console.log("add", count);
      let add = count.split("-");
      let firstNum = Number(add[0]) + 10;
      let secoundNum = Number(add[1]) + 10;
      let result = `${firstNum}-${secoundNum}`;
      return result;
    };
    dispatch({ type: GET_ROADMAPLIST_DATA2_BEGIN });
    let data = []
    let count = "0-29"

    try {
      const response = await axios.get(roadmapApi.getRoadmapDataList(REACT_APP_API_URL),{params: query || {},crossdomain: true,headers:{range: count}})
      data = [...data,...response.data]
      if(response.status === 206){
        count = handleRangeHeader(count)
      }
      if(response.status === 200){
        count = "0-29"
      }
      dispatch({
        type: GET_ROADMAPLIST_DATA2,
        payload: {
          ...state,
          data,
        }
      });
    } catch (error) {
        // console.log("project list error", error);
        dispatch({ type: GET_ROADMAPLIST_DATA2_ERROR });
    }
  }
  return (
    <RoadmapContext.Provider
      value={{
        ...state,
        displayAlert,
        displayRoadmap,
        displayRoadmapComments,
        editRoadmapComments,
        handleChange,
        addRoadmapComments,
        extendRoadmap,
        updateRoadmapStatus,
        onholdRoadmapStatus,
        cancelRoadmapStatus,
        // project list
        // filter type
        projectListFilterOption,
        ProjectSearchFilter,
        //projectList data
        projectListDataApi,
        handleChangeFilter,
        // roadmapdatalist
        roadmapListDataApi,
        roadmapGanttChartAPI,
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmapContext = () => {
  return useContext(RoadmapContext);
};
export { RoadmapProvider };
