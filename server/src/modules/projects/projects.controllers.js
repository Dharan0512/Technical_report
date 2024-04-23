import axios from "axios";
import fs from "fs";
import path from "path";

const retrieverAuthToken = async (req, res, next) => {
  let credientals = {
    grant_type: "client_credentials",

    client_id: "beapp-niya",

    client_secret:
      "pZOPkjV9zZwrvoghrq7rLwQlrK0pb7X1oX3NDI53VDlIjEWCZG5OFS9GOiFEPO47JY",

    scope:
      "customerprofile:read:fe customerpayment:read:be niyaemail:read:be niyaemail:write:be niyaecustomers:read:be niyaecustomers:write:be",
    // scope: "niyaecustomers:read:be niyaecustomers:write:be",
  };

  try {
    const apiResponse = await axios.post(
      "https://auth-pre.cma-cgm.com/as/token.oauth2",
      credientals,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return apiResponse.data;
  } catch (error) {
    return "can't fetch";
  }
};

const getAllProjectsDetails = async (req, res)=>{
    const query = req.query
  // console.log("partner filter param",query)
    const tokenResponse = await retrieverAuthToken() 
    try {
    //  const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/partners?filter=${query.filter}&filterType=${query.filterType}`,
     const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/Projects`,
     {
      params: query,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`,
        range: req.headers.range
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
        console.log("err",error)
      res.status(error.response.status).json(error.data)
    }
}

export {
    getAllProjectsDetails
}