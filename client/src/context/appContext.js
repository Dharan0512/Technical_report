import React, { useContext, useReducer, useState } from "react";
import { formatISOdate } from "../utils/formatedDates";
import reducer from "./reducer";
import axios from "axios";
import {
  DISPLAY_PARTNER_INFORMATION,
  DISPLAY_PARTNER_INFORMATION_BEGIN,
  DISPLAY_STATUS,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN,
  DISPLAY_ROAMDMAPCOMMENTS_INFORMATION,
  EDIT_ROADMAPCOMMENTS_BEGIN,
  EDIT_ROADMAPCOMMENTS
} from "./action";
// initial state what can be anything
export const initialState = {
  isLoading: false,
  // view roadmap
  partnerInformation: {},
  roadmapTitle: "",
  productInformation: {},
  roadmapInformation: {},
  carrierIcon: [],
  // view roamap - comments
  roadmapComments: [],
  editComments: "",
  effectiveDate: "",
  editUserId: "",
};
const url = process.env.REACT_LOCAL_URL
let urlId = 10002
// create a context
const AppContext = React.createContext();
const AppProvider = ({ children }) => {
  // reducer is a function that handles the dispatch
  const [state, dispatch] = useReducer(reducer, initialState);

  const displayAlert = () => {
    dispatch({ type: DISPLAY_STATUS });
  };
  const displayPartner = async () => {
    dispatch({
      type: DISPLAY_PARTNER_INFORMATION_BEGIN,
    });
    try {
      // response
      const response = await axios
        .get(`http://localhost:4000/api/projects/roadmaps/show/${urlId}`, {
          crossdomain: true,
        })
        .then((res) => {
          const title = res.data.title;
          const partner = res.data.partner;
          const roadmapInfo = res.data;
          const carrierIcon = res.data.carrier;
          dispatch({
            type: DISPLAY_PARTNER_INFORMATION,
            payload: {
              partner,
              title,
              roadmapInfo,
              carrierIcon,
            },
          });
        })
        .catch((err) => {
          console.log(err);
          return 0;
        });
    } catch (error) {
      console.log("context error",error.response);
    }
  };
  const handleRangeHeader = (count) => {
    let add = count.split("-");
    let firstNum = Number(add[0]) + 20;
    let secoundNum = Number(add[1]) + 20;
    let result = `${firstNum}-${secoundNum}`;
    return result;
  };
  const displayRoadmapComments = async () => {
    dispatch({ type: DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN });
    let count = "0-9"; 
    let response;
    let data = [];
    try {
      while (true) {
        response = await axios.get(`http://localhost:4000/api/projects/roadmaps/comments/${urlId}`,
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
      console.log("commentsErr", error);
    }
  };

  const editRoadmapComments = async (data)=>{
    dispatch({type: EDIT_ROADMAPCOMMENTS_BEGIN})
    try {
      const response = await axios.patch(`http://localhost:4000/api/projects/roadmaps/comments/${data.id}`,{
          comment: data.htmlOutput,
          effectiveDate: formatISOdate(data.effectiveDate),
          userId: 1006, 
      }).then((res)=>{
        if(res.status === 204){
          dispatch({
            type: EDIT_ROADMAPCOMMENTS,
            payload:{
              ...state,
            }
          })
        }
      }).catch((err)=>{console.log(err)})
    } catch (error) {
      // console.log("patherror",error) 
    }
  }
  return (
    <AppContext.Provider
      value={{ ...state, displayAlert, displayPartner, displayRoadmapComments, editRoadmapComments }}
    >
      {/* render Application*/}
      {children}
    </AppContext.Provider>
  );
};
// use it if you make sure
// we access value via this function
// Global context
export const useAppContext = () => {
  return useContext(AppContext);
};

export { AppProvider };

/*
let {shortName, groupCode, partnerCategory, partnerSegment, partnerGaFlag, partnerGeographicalScope} = partnerInformation.partner
<DescriptonList>
          <Description dt={"Partner"} dd={shortName} />
          <Description dt={"UO Code"} dd={groupCode} />
          <Description dt={"Category"} dd={partnerCategory} />
          <Description dt={"Segment"} dd={partnerSegment} />
          <Description dt={"Geographical Scope"} dd={partnerGeographicalScope} />
          {
            partnerGaFlag === "N" ?(
              <Description dt={"Global Account"} status={["red", partnerGaFlag]} />
            ):(
              <Description dt={"Global Account"} status={["green", partnerGaFlag]} />
            )
          }
        </DescriptonList>
*/
