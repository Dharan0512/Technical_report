import axios from "axios";
import fs from "fs";
import path from "path";
import {fileTypeFromBuffer} from "file-type"
import deleteFileInFolder from "../../helpers/delete-File.js";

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

const getEnrichmentRequest = async (req, res) => {
  const response = await retrieverAuthToken();
  console.log("token", req.url, req.headers, req.query);
  const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests`,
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
};

// status
const getEnrichmentStatusFilterOption = async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    console.log("token", req.url, req.headers, req.query);
    try {
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/statuses`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
          },
        },
        {
          httpsAgent: { rejectUnauthorized: false },
        }
      );
      res.status(200).json(apiResponse.data);
    } catch (error) {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500).json(error);
  }
};
// loa scope
const getEnrichmentLoaStatusFilterOption = async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/loaScope`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
          },
        },
        {
          httpsAgent: { rejectUnauthorized: false },
        }
      );
      res.status(200).json(apiResponse.data);
    } catch (error) {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500).json(error);
  }
};

const getPlaformDetails = async (req, res) => {
  const query = req.query;
  // const query = {nameContains: 'BLU'}
  console.log("query:", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/clients`,
      {
        params: query,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("response", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    res.status(400).json(error);
  }
};

const getPlaformDetailsWithClientID = async (req, res) => {
  const query = req.params.id;
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/clients/${query}`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("response----", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    res.status(400).json(error);
  }
};

const createNewEnrichmentRequest = async (req, res) => {
  const body = JSON.stringify(req.body);
  console.log("body", body);
  try {
    const tokenResponse = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/request`,
      body,
      {
        headers: {
          //  "Content-Type": "application/x-www-form-urlencoded",
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenResponse.access_token}`,
        },
        httpsAgent: false,
      }
    );
    res.status(apiResponse.status).json(apiResponse.data);
  } catch (error) {
    console.log("apiResponse err", error.response.data.errors);
    res.status(400).json(error.response.data.errors);
  }
};

const getViewEnrichmentById = async (req, res) => {
  const queryId = req.params.id;
  console.log("qeury:175", queryId);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${queryId}`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    // console.log("response",apiResponse.data)
    res.status(200).json(apiResponse.data);
  } catch (error) {
    // console.log("error",error.response.data.errors)
    res.status(400).json(error);
  }
};

const getEnrichmentRequestDummy = async (req, res) => {
  const filePath = path.join(
    path.dirname("server/src/modules/enrichment/enrichment.json"),
    "enrichmentDummy.json"
  );
  const file = path.dirname("enrichment");
  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const jsonData = JSON.parse(fileContent);
    // Extract range from headers
    const rangeHeader = req.headers.range;
    console.log("json", rangeHeader);
    if (rangeHeader) {
      const [start, end] = rangeHeader.replace(/bytes=/, "").split("-");
      const startIndex = parseInt(start, 10) || 0;
      const endIndex = parseInt(end, 10) || jsonData.data.length - 1;

      // Extract the specified range of data
      const slicedData = jsonData.data.slice(startIndex, endIndex + 1);
      const responseData = { data: slicedData, count: jsonData.data.length };
      // Send the response with the sliced JSON data
      res.status(200).json(responseData);
    } else {
      // If no range specified, send the entire JSON data
      res.status(200).json(jsonData);
    }
  } catch (error) {
    // Handle errors, such as file not found or invalid JSON
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};

const getEnrichmentAuditLogDummy = async (req, res) => {
  const filePath = path.join(
    path.dirname("server/src/modules/enrichment/enrichment.json"),
    "enrichmentAuditDummy.json"
  );
  const file = path.dirname("enrichment");
  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const jsonData = JSON.parse(fileContent);
    // Extract range from headers
    const rangeHeader = req.headers.range;
    console.log("json", rangeHeader);
    if (rangeHeader) {
      const [start, end] = rangeHeader.replace(/bytes=/, "").split("-");
      const startIndex = parseInt(start, 10) || 0;
      const endIndex = parseInt(end, 10) || jsonData.data.length - 1;

      // Extract the specified range of data
      const slicedData = jsonData.data.slice(startIndex, endIndex + 1);
      const responseData = { data: slicedData, count: jsonData.data.length };
      // Send the response with the sliced JSON data
      res.status(200).json(responseData);
    } else {
      // If no range specified, send the entire JSON data
      res.status(200).json(jsonData);
    }
  } catch (error) {
    // Handle errors, such as file not found or invalid JSON
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};

const getLdapLoginDummy = async (req, res) => {
  console.log("req", req.body);
  const filePath = path.join(
    path.dirname("server/src/modules/enrichment/enrichment.json"),
    "loginDummy.json"
  );
  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const jsonData = JSON.parse(fileContent);
    // Extract range from headers
    // const rangeHeader = req.headers.range;
    if (jsonData) {
      // If no range specified, send the entire JSON data
      res.status(200).json(jsonData);
    }
  } catch (error) {
    // Handle errors, such as file not found or invalid JSON
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};

const createNewApCode = async (req, res) => {
  const body = JSON.stringify(req.body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/applicativePartners`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("response", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    res.status(status).json(errorMsg);
  }
};

const createExistingApCode = async (req, res) => {
  const query = req.body;
  console.log("req.body", req.body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.patch(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${query.id}/addExistingApCode`,
      query,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log(
      "response create Existiing",
      apiResponse.data,
      apiResponse.headers
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);

    res.status(status).json(errorMsg);
  }
};

const displayAPCodeDetails = async (req, res) => {
  const query = req.params;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/applicativePartners/${query.id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("get display ap code", apiResponse.headers);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, error.response);
    res.status(status).json(errorMsg);
  }
};

const getProductsToEnrich = async (req, res) => {
  const query = req.query;
  // const query = 3
  console.log("enrich product query:297", query, req.params);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${query.id}/products`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    // console.log("display enrichment products",apiResponse,apiResponse.headers)
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

const acitvateMessageSetup = async (req, res) => {
  const body = JSON.stringify(req.body);
  console.log("acitvateMessageSetup", body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/messageSetup`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    // console.log("acitvateMessageSetup",error)
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log("errorMsg setup", errorMsg);
    res.status(status).json(errorMsg[0]);
  }
};

const getGroupingExisitingProducts = async (req, res) => {
  // const partnerCode = "API0009832"; //ap code
  // const productId = "15"; //partner codes
  // const requestId = "3"
  const { partnerCode, productId, requestId, AffiliateNameContains } =
    req.query;

  console.log("getExisitingProducts", req.query, req.headers.range);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${requestId}/partners/${partnerCode}/overview/${productId}`,
      {
        params: { AffiliateNameContains: AffiliateNameContains },
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

const deleteGroupExisitingProducts = async (req, res) => {
  const query = req.query;
  try {
    const response = await retrieverAuthToken();
    const AuthToken = response.access_token;
    console.log("response token", query);
    const apiResponse = await axios.delete(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/partners/${query.apCode}/groups/affiliates`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AuthToken}`,
          // range: req.headers.range
        },
        httpsAgent: false,
        params: query,
      }
    );
    console.log("display enrichment products", apiResponse.status);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log(
      "display enrichment products error",
      error.response.data,
      error.response.status
    );
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    // console.log(status,errorMsg)
    res.status(status).json(errorMsg);
  }
};

// block products
const blockEnrichProduct = async (req, res) => {
  //  const requestId = 3;
  //  const {productId,userId,blockedReasonParty,blockedReason,effectiveDate} = req.body
  const body = req.body;
  console.log("body", body);

  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${body.requestId}/products/block`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

// cancel products

const cancelEnrichProduct = async (req, res) => {
  //  const requestId = 3;
  //  const {productId,userId,blockedReasonParty,blockedReason,effectiveDate} = req.body
  const body = req.body;
  console.log("query", body);

  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.delete(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${body.requestId}/products/cancel`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
        data: body,
      }
    );
    console.log("display enrichment products", apiResponse.data);
    const statusCode = apiResponse.status;
    const responseData = apiResponse.data;
    console.log("status text", statusCode, responseData);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(error);
    res.status(status).json(errorMsg);
  }
};

// unblock products
const unblockEnrichProduct = async (req, res) => {
  //  const requestId = 3;
  //  const {productId,userId,blockedReasonParty,blockedReason,effectiveDate} = req.body
  const body = req.body;
  console.log("body", body);

  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${body.requestId}/products/unblock`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

/*
  SwaggerAPI: Group Partner Codes to Message for customer
*/
const groupPartnerCodesforCustomer = async (req, res) => {
  const body = req.body;
  console.log("body", body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/groups/PartnerCodes/Customer`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

const skipGroupPartnerCodesforCustomer = async (req, res) => {
  const body = req.body;
  console.log("body", body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/groups/PartnerCodes/Customer/Skip`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

/*
  SwaggerAPI: Group Partner Codes to Message for platform 
*/
const groupPartnerCodesforPlatform = async (req, res) => {
  const body = req.body;
  console.log("body", body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/groups/PartnerCodes/Platform`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};

// group l1 add partners search api's
/*
  Swaggers url:

*/
const getPartnerDetailsFromLaraList = async (req, res) => {
  const query = req.query;
  console.log("getPartnerDetailsFromLaraList", query, req.headers.range);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/partners`,
      {
        params: query,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("lara partnerDetails", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    // console.log("group l1 partner code error",error)
    res.status(400).json(error);
  }
};

// group l1 add partner group search for dropdown
const getPartnerGroupSearch = async (req, res) => {
  const query = req.query;
  console.log("getPartnerDetailsFromLaraList", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/partners/${PartnerCode}/overview`,
      {
        params: query,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("lara partnerDetails", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    // console.log("group l1 partner code error",error)
    res.status(400).json(error);
  }
};

const getProductGroupDetailsFromLaraListOption = async (req, res) => {
  const query = req.query;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/${query.requestId}/products/grouping/completed`,
      {
        params: query,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("lara partnerDetails", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("lara error", error);
    res.status(400).json(error);
  }
};

const getProductGroupDetailsFromLaraList = async (req, res) => {
  const query = req.query;
  console.log("query", req.query, req.headers.range);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/partners/${query.partnerCode}/overview`,
      {
        params: query,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("lara partnerDetails", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("lara error", error);
    res.status(400).json(error);
  }
};

// comments
// display enrichment req comments based on req id
/*
params: reqId
*/
const displayEnrichmentComments = async (req, res) => {
  const query = req.params;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${query.id}/comments`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
      }
    );
    console.log("comments:", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("comments error:", error);
    res.status(400).json(error);
  }
};
const addEnrcihmentComments = async (req, res) => {
  const body = req.body;
  console.log("body", body);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/comments`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("display enrichment products", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("display enrichment products error", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};
const updateEnrcihmentComments = async (req, res) => {
  const body = req.body;
  const params = req.params;
  console.log("req.body", req.body, req.params);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.patch(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/comments/${params.id}`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log(
      "response create Existiing",
      apiResponse.data,
      apiResponse.headers
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log("update comments error", status, error.response.data.reason);

    res.status(status).json(errorMsg);
  }
};

// BP codes extraction
const getBpCodesExtraction = async (req, res) => {
  const query = req.query;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/partnerExtraction`,
      {
        headers: {
          // "Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          // "Content-Disposition": "attachment","filename": "download.pdf",
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
        params: {
          Name: query.Name,
          Country: query.Country,
          Userid: query.UserId,
          RequestId: query.RequestId,
        },
        responseType: "arraybuffer",
      }
    );
    const contentDisposition = apiResponse.headers["content-disposition"];
    let filename = "download.xlsx"; // default filename
    if (contentDisposition) {
      const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
      const matches = contentDisposition.match(filenameRegex);
      if (matches && matches[1]) {
        filename = matches[1].replace(/['"]/g, "");
      }
    }

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    console.log("download file:", apiResponse.data, filename);
    res.status(200).send(apiResponse.data);
  } catch (error) {
    // const errorMsg = error.response.data.toString('utf8')
    // res.status(400).json({errorMsg: errorMsg.errors})
    res.status(400).send(error.response.data);
  }
};

// POL-POD extraction
const getBpPairsExtraction = async (req, res) => {
  const query = req.query;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/PolpodExtraction`,
      {
        headers: {
          // "Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          // "Content-Disposition": "attachment","filename": "download.pdf",
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
        params: {
          CustomerName: query.Name,
          CustomerApCode: query.CustomerApCode,
          UserId: query.UserId,
          RequestId: query.RequestId,
          PlatformPartnerCode: query.PartnerCode,
          FmcContract: query.FmcContract,
        },
        responseType: "arraybuffer",
      }
    );
    const contentDisposition = apiResponse.headers["content-disposition"];
    let filename = "download.xlsx"; // default filename
    if (contentDisposition) {
      const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
      const matches = contentDisposition.match(filenameRegex);
      if (matches && matches[1]) {
        filename = matches[1].replace(/['"]/g, "");
      }
    }

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    console.log("download file:", apiResponse.data, filename);
    res.status(200).send(apiResponse.data);
  } catch (error) {
    console.log("download file:", error);
    res.status(400).send(error.response.data);
  }
};

// POL-POD extraction for Notify draft

const getBpPairsExtractionNotify = async (req, res) => {
  const query = req.query;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/PolpodExtraction`,
      {
        headers: {
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
        params: {
          CustomerName: query.Name,
          CustomerApCode: query.CustomerApCode,
          UserId: query.UserId,
          RequestId: query.RequestId,
          PlatformPartnerCode: query.PartnerCode,
          FmcContract: query.FmcContract,
          Storage: true,
        }
      }
    );
    const contentDisposition = apiResponse.headers["content-disposition"];
    let filename = "download.xlsx"; // default filename
    if (contentDisposition) {
      const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
      const matches = contentDisposition.match(filenameRegex);
      if (matches && matches[1]) {
        filename = matches[1].replace(/['"]/g, "");
      }
    }

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    console.log("download file:", apiResponse.data, filename);
    res.status(200).send(apiResponse.data);
  } catch (error) {
    console.log("download file:", error);
    res.status(400).send(error.response.data);
  }
};



// onhold enrichment request
const onHoldEnrichment = async (req, res) => {
  const query = req.body;
  const param = req.params;
  console.log("query", query, param);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.patch(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${param.id}/block`,
      query,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log(
      "response create Existiing",
      apiResponse.data,
      apiResponse.headers
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);

    res.status(status).json(errorMsg);
  }
};

// unblock enrichment request
const unBlockEnrichment = async (req, res) => {
  const query = req.body;
  const param = req.params;
  console.log("query", query, param);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.patch(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${param.id}/unblock`,
      query,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log(
      "response create Existiing",
      apiResponse.data,
      apiResponse.headers
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);

    res.status(status).json(errorMsg);
  }
};

// audit log enrichment request
const getAuditLogs = async (req, res) => {
  const query = req.params;
  console.log("query", query);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${query.id}/auditlog`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("get display ap code", apiResponse.headers);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, error.response);
    res.status(status).json(errorMsg);
  }
};

const getEmailLogs = async (req, res) => {
  const query = req.query;
  // const query = req.params
  console.log("query", query, req);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/email-api/v1/queues/emails`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
        params: { module: query.module, mappedId: query.mappedId },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("get display email", apiResponse.headers);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, error.response);
    res.status(status).json(errorMsg);
  }
};
// cancel enrichment request
const cancelEnrichmentRequest = async (req, res) => {
  const body = req.body;
  const params = req.params;
  console.log("call cancell enrichment request", req.body, req.headers);
  try {
    const response = await retrieverAuthToken();
    const AuthToken = response.access_token;
    const apiResponse = await axios.delete(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${params.id}/cancel`,
      {
        data: body,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AuthToken}`,
        },
        httpsAgent: false,
      }
    );
    console.log("display enrichment products", apiResponse);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log(
      "display enrichment products error",
      error.response.data,
      error.response.status
    );
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, errorMsg);
    res.status(status).json(errorMsg);
  }
};
// edit enrichment

const updateEnrichmentRequest = async (req, res) => {
  const body = req.body;
  const params = req.params;
  console.log("req.body", req.body);
  const formatBody = {
    thirdPartyEmail: body.thirdPartyEmail,
    representative: {
      name: body.representativeName,
      email: body.representativeEmail,
    },
    loa: {
      scope: body.loa.value,
      signedDate: body.loaSignedDate,
      creationDate: body.loaCreationDate,
    },
    userId: body.userId,
  };
  console.log("req.body", req.body, req.params, "formatedBody", formatBody);
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.patch(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${params.id}`,
      formatBody,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log(
      "response update enrichment",
      apiResponse.data,
      apiResponse.headers
    );
    res.status(204).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log("error update enrichment", status, error.response.data.reason);

    res.status(status).json(errorMsg);
  }
};

// report generatoin
const getReportProductList = async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/b2bOnboardingProducts`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("get display email", apiResponse.headers);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, error.response);
    res.status(status).json(errorMsg);
  }
};

const getTeamDetailsList = async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/teams`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
          range: req.headers.range,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("get display email", apiResponse.headers);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status, error.response);
    res.status(status).json(errorMsg);
  }
};

const getEnrichmentReports = async (req, res) => {
  const response = await retrieverAuthToken();
  const query = req.query;
  console.log("token", req.url, req.headers, query);
 
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/reports`,
      {
        params: {
          Products: query.Products || null,
          Teams: query.Teams || null,
          CustomerName: query.CustomerName || null,
          PlatformName: query.PlatformName || null,
          LoaScope: query.LoaScope || null,
          FromDate: query.FromDate || null,
          ToDate: query.ToDate || null,
          Scope: query.Scope
        },
        headers: {
          // "Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          // "Content-Disposition": "attachment","filename": "download.pdf",
          Authorization: `Bearer ${response.access_token}`,
        },
        httpsAgent: false,
        responseType: "arraybuffer",
      }
    );
    const contentDisposition = apiResponse.headers["content-disposition"];
    let filename = "download.xlsx"; // default filename
    if (contentDisposition) {
      const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
      const matches = contentDisposition.match(filenameRegex);
      if (matches && matches[1]) {
        filename = matches[1].replace(/['"]/g, "");
      }
    }

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    console.log("download file:",apiResponse, apiResponse.data, filename);
    res.status(200).send(apiResponse.data);
  } catch (error) {
    console.log("download file:", error);
    res.status(400).send(error.response.data);
  }
};

const updateEnrichmentNotification = async (req, res) => {
    const body = JSON.stringify(req.body);
    console.log("updateEnrichmentNotifiaction",req.params)
    const requestId = req.params.id;
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/completedemails/templates/${requestId}`,body,
      {
        headers: {
          "Content-Type": "text/html",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    res.status(200).json(apiResponse.data);
  } catch (error) {
    console.log("response", error);
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    res.status(status).json(errorMsg);
  } 
};

const downloadNotifyAttachment = async (req, res) => {
  const response = await retrieverAuthToken();
  const query = req.query;
  try {
    const apiResponse = await axios.get(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/files`,
      {
        params: query,
        // params: {fileName:"/apps/niya/storage/ApiEnrichment/attachments/CMACGM-cb3707be-3902-436a-9165-526a47a3a1b9-20240508-053349_ebaf7d.pdf"},
        headers: {
          Authorization: `Bearer ${response.access_token}`,
        },
          responseType: "arraybuffer",
      },
    );

    const detectedFileType = await fileTypeFromBuffer(apiResponse.data);

    res.setHeader('Content-Type', detectedFileType.mime);
    res.setHeader('Content-Disposition', `attachment; filename=${query.fileName.split("/")[query.fileName.split("/").length -1]}`);

    console.log("data logs",response.access_token,apiResponse.data.slice(0, 100),detectedFileType,query.fileName.split("/")[query.fileName.split("/").length -1]);
    res.send(apiResponse.data);
  } catch (error) {
    console.log("error", error);
    res.status(error.response.status).json(error.response.data.reason);
  }
};

const uploadNotifyAttachment = async (req, res) => {
  const file = req.file
  try {
    console.log("body:",file);
    // single file config
    const fileStream = fs.createReadStream(file.path);
    fs.readFile(file.path,async (err,data)=>{
      if(err){
        console.log(err)
      }
      console.log("Buffer data",data)
    const blob = new Blob([data], { type: file.mimetype });
    const formData = new FormData();
    // formData.append('attachments', blob, file.originalname);
    formData.append('file', blob, file.originalname);
    console.log("formData",formData)


    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/filesupload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: false },
      }
    );
    console.log("response", apiResponse.data);
    setTimeout(() => {
      deleteFileInFolder("D:\\Ecommerce-react\\NIYA-V2-REACT\\server\\src\\uploads")
    },3000)
    res.status(200).json(apiResponse.data);
  })
  } catch (error) {
    console.log("error",error)
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    res.status(status).json(errorMsg);
  } 
};

const sendEnrichmentNotification = async (req, res) => {
    const body = JSON.stringify(req.body);
    const requestId = 148;
  try {
    const response = await retrieverAuthToken();
    const apiResponse = await axios.post(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apienrichments/Completed/emails`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response.access_token}`,
        },
      },
      {
        httpsAgent: { rejectUnauthorized: true},
      }
    );
    console.log("response", apiResponse.data);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    res.status(status).json(errorMsg);
  } 
}

const deleteEnrichmentRequest = async(req, res)=>{
   const query = req.params;
   const body = req.body
   console.log("query:",req,query)
  try {
    const response = await retrieverAuthToken();
    const AuthToken = response.access_token;
    console.log("response token", query);
    const apiResponse = await axios.delete(
      `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/${query.id}/cancel`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${AuthToken}`,
          // range: req.headers.range
        },
        httpsAgent: false,
        data:body
      }
    );
    console.log("display enrichment products", apiResponse.status);
    res.status(200).json(apiResponse.data);
  } catch (error) {
    const status = error.response.status;
    const errorMsg = error.response.data.errors;
    console.log(status,errorMsg)
    res.status(status).json(errorMsg);
  }
}
export {
  getEnrichmentRequest,
  getEnrichmentRequestDummy,
  getEnrichmentStatusFilterOption,
  getEnrichmentLoaStatusFilterOption,
  getPlaformDetails,
  getPlaformDetailsWithClientID,
  createNewEnrichmentRequest,
  getViewEnrichmentById,
  createNewApCode,
  createExistingApCode,
  displayAPCodeDetails,
  getProductsToEnrich,
  acitvateMessageSetup,
  getGroupingExisitingProducts,
  deleteGroupExisitingProducts,
  blockEnrichProduct,
  cancelEnrichProduct,
  unblockEnrichProduct,
  groupPartnerCodesforCustomer,
  skipGroupPartnerCodesforCustomer,
  groupPartnerCodesforPlatform,
  getPartnerDetailsFromLaraList,
  getPartnerGroupSearch,
  getProductGroupDetailsFromLaraListOption,
  getProductGroupDetailsFromLaraList,
  displayEnrichmentComments,
  addEnrcihmentComments,
  updateEnrcihmentComments,
  getBpCodesExtraction,
  getBpPairsExtraction,
  getBpPairsExtractionNotify,
  onHoldEnrichment,
  getAuditLogs,
  unBlockEnrichment,
  getEnrichmentAuditLogDummy,
  getLdapLoginDummy,
  cancelEnrichmentRequest,
  getEmailLogs,
  updateEnrichmentRequest,
  getReportProductList,
  getTeamDetailsList,
  getEnrichmentReports,
  updateEnrichmentNotification,
  uploadNotifyAttachment,
  downloadNotifyAttachment,
  sendEnrichmentNotification,
  deleteEnrichmentRequest
};
