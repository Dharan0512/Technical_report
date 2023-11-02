// Get roadmap map by id;

const getRoadmapById = async (req, res)=>{
     try {
    const response = await retrieverAuthToken();
    try {
      const authToken =
        "eyJhbGciOiJSUzI1NiIsImtpZCI6InNpZ25pbmctYXV0aC1wcmUtMjAyMiIsIng1dCI6Illyc0tYanAxeW56OWhLVEc1TmVsTUw3Qk96MCIsInBpLmF0bSI6IjIifQ.eyJzY29wZSI6WyJuaXlhZW1haWw6cmVhZDpiZSIsImN1c3RvbWVycGF5bWVudDpyZWFkOmJlIiwibml5YWVtYWlsOndyaXRlOmJlIiwiY3VzdG9tZXJwcm9maWxlOnJlYWQ6ZmUiXSwiY2xpZW50X2lkIjoiYmVhcHAtbml5YSIsImV4cCI6MTY4ODczNjU0M30.ekHG5qFZlvPV-_4Hgc_zHSOn0HHtJzd8xSwYXLvvt8tQ3vCXVuDgS_d94rA8-aTf6VfKoqQIuvD-d1qNk19FQk9nvql8jDuqYO-6sqNuTvCuysjsZ01jFQz5s47CH7hrxV9ZxXIWC29a8CAVvZdtmc7n5--5ntfwWoRV5lZFT18Mm4U-kgQgPW-DkgFLM-_ZermcANbn-5ZkbtqP9E173wyXZ950KqP6829c6XxlTeuAN94dxWxLlrCZ83sIz6dgTRZsJvMnLhn36AMIGN-OpD6bHYs7gNWBwVqJ01wTu7jsoB18YsLPk3xugg0ir8TXwsWycWqfXMaXjhaUccrW7A";
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/${req.params.id}`,
        {
          headers: {
            //   Authorization: `Bearer ${response.access_token}`,
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
          },
        },
        {
          httpsAgent: { rejectUnauthorized: false },
        }
      );
      // console.log(apiResponse)
      res.status(200).json(apiResponse.data);
    } catch (error) {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500).json(error);
  }
}

const getRoadmapComments = async (req, res)=>{
     try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/${req.params.id}/comments`,
        {
          headers: {
            "Content-Type": "applicatoin/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
            range: req.headers.range,
          },
        },
        {
          httpsAgents: { rejectUnauthorized: false },
        }
      );
      //  200 - data completed
      //  206 - data still pending
      res.status(apiResponse.status).json(apiResponse.data);
    } catch (error) {
      // console.log(error);
    }
  } catch (error) {
    // console.log(error);
  }
}

// add roadmap comments
const addRoadmapComment = async(req, res)=>{
    const comments = req.body;
  // console.log(comments);
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios
        .post(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/comments`,
          comments,
          {
            headers: {
              "Content-Type": "application/json",
              // 'Accept':"application/json-patch+json",
              Authorization: `Bearer ${response.access_token}`,
            },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log(error);
    }
  } catch (error) {
    // console.log(error);
  }
}

// edit roadmap Comments
const editRoadmapComment = async ( req, res)=>{
    // console.log("patch comment", req.body);
  const editComment = req.body;
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/comments/${req.params.id}`,
          editComment,
          {
            headers: {
              "Content-Type": "application/json",
              // 'Accept':"application/json-patch+json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          // console.log("res", response.status);
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("err");
    }
  } catch (error) {
    // console.log("errs");
  }
}

// extend Roadmap
const extendRoadmap = async(req, res)=>{
     const editbody = req.body;
  try {
    const response = await retrieverAuthToken();
    try {
      const authResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/extends/${req.params.id}`,
          editbody,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("proxy err", error.response);
    }
  } catch (error) {
    // console.log("proxy", error);
  }
}

const updateRoadmapStatus = async(req, res)=>{
const updateBody = req.body;
  // console.log(updateBody)
  try {
    const response = await retrieverAuthToken();
    try {
      const updateResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/statuses/${req.params.id}`,
          updateBody,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          // console.log(response.status, response.data)
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("proxy err",error.response.status, error.response.data.error);
      res.status(error.response.status).json({message: error.response.data.error})
      // res.status(error.response.status)
    }
  } catch (error) {
    // console.log("proxy", error.response);
  }
}

const onholdRoadmapStatus = async( req , res)=>{
    const holdBody = req.body
  try {
    const response = await retrieverAuthToken();
    try {
      const holdResponse = await axios.patch(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/holds/${req.params.id}`,holdBody,
      {
          headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
      },
       {
            httpsAgents: { rejectUnauthorized: false },
          }
      ).then((response)=>{
        res.status(response.status).json(response.data)
      })  
    } catch (error) {
      //  console.log("onHolderr",error)
    }
  } catch (error) {
    console.log("authResponse",error) 
  }
}

const cancelRoadmapStatus = async( req, res)=>{
    const cancelBody = req.body
  // console.log(cancelBody)
  try {
    const tokenResponse = await retrieverAuthToken();
    try {
      const cancelResponse = await axios.patch(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/cancels/${req.params.id}`,cancelBody,
      {
          headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
      },
       {
            httpsAgents: { rejectUnauthorized: false },
          }
      ).then((response)=>{
        res.status(response.status).json(response.data)
      })  
    } catch (error) {
      //  console.log("cancel",error.response.data)
       res.status(error.response.status).json({message: error.response.data.error})
    }
  } catch (error) {
    // console.log("authResponse",error) 
  }
}

// Project List
  // type
const typeFilterProjectList = async (req, res)=>{
  try {
     const tokenResponse = await retrieverAuthToken()
    try {
      const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/types",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      // console.log("project list type", response.data)
      res.status(response.status).json(response.data)
     })
    } catch (error) {
      // res.status(error.response.status)
    }
  } catch (error) {
      // console.log("server token err",error)
  }
}

const prioritiesFilterProjectList = async (req, res)=>{
  try {
   const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/priorities",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      // console.log("project list priorities", response.data)
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("server token err",error) 
  }
}

const productFilterProjectList = async (req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/products",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
}

const channelFilterProjectList = async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/channels",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
}

const statusFilterProjectList = async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/statuses",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
}


const milestoneFilterProjectList = async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
    try {
      const apiProjectMilestone = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/milestones",{
        headers:{
          "Content-Type":"application/json",
          Authorization: `Bearer ${tokenResponse.access_token}`
        },

      },{
        httpsAgents: {rejectUnauthorized: false}
      }).then((response)=>{
        res.status(response.status).json(response.data)
      })
    } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
      // console.log("proxy err",error)
  }
}

const messageTypeFilterProjectList = async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
    try {
      const apiProjectMessagetypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/messagetypes",{
        headers:{
          "Content-Type":"application/json",
          Authorization: `Bearer ${tokenResponse.access_token}`
        },

      },{
        httpsAgents: {rejectUnauthorized: false}
      }).then((response)=>{
        res.status(response.status).json(response.data)
      })
    } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
      // console.log("proxy err",error)
  }
}

// partner & platform filters,
const partnerPlatformFilterProjectList = async(req, res)=>{
  const query = req.query
  // console.log("partner filter param",query)
  try {
    const tokenResponse = await retrieverAuthToken() 
    try {
     const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/partners?filter=${query.filter}&filterType=${query.filterType}`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      res.status(error.response.status).json(error.data)
    }
  } catch (error) {
    // console.log("proxy err",error)
  }
}

// projectListByID
const projectListByID = async(req, res)=>{
  const roadmapId = req.params;
  const query = req.query;
  // console.log("roadmapId",roadmapId,query)
  const formatUrl = `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/projects/${roadmapId.id}`;
  // console.log("formatURl",formatUrl)
  try {
   const tokenResponse = await retrieverAuthToken() 
   try {
    const apiProjectList = await axios.get(formatUrl,{
      params: query,
      headers:{
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
    },{
      httpsAgents: {rejectUnauthorized: false}
    }).then((response)=>{
      res.status(response.status).json(response.data)
    }) 
   } catch (error) {
      // console.log("api err",error) 
      res.status(error.response.status).json(error.data)
   }
  } catch (error) {
    // console.log("proxy err",error)
    res.status(500).json({ error: "An internal server error occurred." });
  }
}
export {
    getRoadmapById,
    getRoadmapComments,
    addRoadmapComment,
    editRoadmapComment,
    extendRoadmap,
    updateRoadmapStatus,
    onholdRoadmapStatus,
    cancelRoadmapStatus,
    // projectlist
    typeFilterProjectList,
    prioritiesFilterProjectList,
    productFilterProjectList,
    channelFilterProjectList,
    statusFilterProjectList,
    milestoneFilterProjectList,
    messageTypeFilterProjectList,
    partnerPlatformFilterProjectList,
    projectListByID
}