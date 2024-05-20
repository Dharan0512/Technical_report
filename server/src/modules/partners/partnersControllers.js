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

const getAllPartnersList = async(req, res)=>{
    const response = await retrieverAuthToken();
    const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/partners/details`,
      {
        params: query,
        headers: {
          //  "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("data", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("error", error);
    res.status(error.response.status).json(error.response.data.reason);
  }
}

const getPartnersFilterList = async(req, res)=>{
    const response = await retrieverAuthToken();
    const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/partners/details/projects`,
      {
        params: query,
        headers: {
          //  "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("data", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("error", error);
    res.status(error.response.status).json(error.response.data.reason);
  }
}

const getCategoryFilterList = async(req, res)=>{
    const response = await retrieverAuthToken();
    const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/partners/categories`,
      {
        params: query,
        headers: {
          //  "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("data", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("error", error);
    res.status(error.response.status).json(error.response.data.reason);
  }
}

const getSegmentFilterList = async(req, res)=>{
    const response = await retrieverAuthToken();
    const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/swagger/index.html#tag/Projects/operation/GetAllProjectSegments`,
      {
        params: query,
        headers: {
          //  "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("data", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("error", error);
    res.status(error.response.status).json(error.response.data.reason);
  }
}
export {
    getAllPartnersList,
    getPartnersFilterList,
    getCategoryFilterList,
    getSegmentFilterList
}