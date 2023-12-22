import axios from "axios";
import fs from 'fs'
import path from "path"

const retrieverAuthToken = async (req, res, next) => {
  let credientals = {
    grant_type: "client_credentials",

    client_id: "beapp-niya",

    client_secret: "pZOPkjV9zZwrvoghrq7rLwQlrK0pb7X1oX3NDI53VDlIjEWCZG5OFS9GOiFEPO47JY",

    scope: "customerprofile:read:fe customerpayment:read:be niyaemail:read:be niyaemail:write:be niyaecustomers:read:be niyaecustomers:write:be",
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

const getEnrichmentRequest = async (req, res)=>{
    try {
        const response = await retrieverAuthToken();
        console.log("token",req.url, req.headers, req.query)
        const query = req.query;
        try {
            const apiResponse = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests`,{
                params: query,
                headers:{
                     "Content-Type": "application/x-www-form-urlencoded",
                      Authorization: `Bearer ${response.access_token}`,
                      range: req.headers.range,
                },
            },
            {
                httpsAgent: {rejectUnauthorized: false}
            }
            )
            res.status(200).json(apiResponse.data)
        } catch (error) {
            res.status(400).json(error)
        }
    } catch (error) {
            res.status(500).json(error)
    }
}

// status
const getEnrichmentStatusFilterOption = async (req, res)=>{
   try {
        const response = await retrieverAuthToken();
        console.log("token",req.url, req.headers, req.query)
        try {
            const apiResponse = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/statuses`,{
                headers:{
                     "Content-Type": "application/x-www-form-urlencoded",
                      Authorization: `Bearer ${response.access_token}`,
                },
            },
            {
                httpsAgent: {rejectUnauthorized: false}
            }
            )
            res.status(200).json(apiResponse.data)
        } catch (error) {
            res.status(400).json(error)
        }
    } catch (error) {
            res.status(500).json(error)
    }
}
// loa scope
const getEnrichmentLoaStatusFilterOption = async (req, res)=>{
    try {
        const response = await retrieverAuthToken();
        try {
            const apiResponse = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/requests/loaScope`,{
                headers:{
                     "Content-Type": "application/x-www-form-urlencoded",
                      Authorization: `Bearer ${response.access_token}`,
                },
            },
            {
                httpsAgent: {rejectUnauthorized: false}
            }
            )
            res.status(200).json(apiResponse.data)
        } catch (error) {
            res.status(400).json(error)
        }
    } catch (error) {
            res.status(500).json(error)
    }
}

const getPlaformDetails = async(req, res)=>{
  const query = req.query
  console.log("query:",query)
  try {
     const response = await retrieverAuthToken(); 
     const apiResponse = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/clients`,
     {
      params:query,
      headers:{
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": `Bearer ${response.access_token}`
      },
     },{
        httpsAgent: {rejectUnauthorized: false}
      }
     )
     console.log("response",apiResponse.data)
     res.status(200).json(apiResponse.data)
  } catch (error) {
     res.status(400).json(error)
  }
}

const getPlaformDetailsWithClientID = async(req, res)=>{
  const query = req.params.id
  try {
     const response = await retrieverAuthToken(); 
     const apiResponse = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/apiEnrichment/clients/${query}`,{
      headers:{
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${response.access_token}`
      }
     },{
        httpsAgent: {rejectUnauthorized: false}
      }
     )
     console.log("response",apiResponse.data)
     res.status(200).json(apiResponse.data)
  } catch (error) {
    res.status(400).json(error)
  }
}


const getEnrichmentRequestDummy = async(req, res)=>{
  const filePath = path.join(path.dirname("server/src/modules/enrichment/enrichment.json"),'enrichmentDummy.json');
  const file = path.dirname("enrichment")
    try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const jsonData = JSON.parse(fileContent);
    // Extract range from headers
    const rangeHeader = req.headers.range;
    console.log("json",rangeHeader)
    if (rangeHeader) {
      const [start, end] = rangeHeader.replace(/bytes=/, '').split('-');
      const startIndex = parseInt(start, 10) || 0;
      const endIndex = parseInt(end, 10) || jsonData.data.length - 1;

      // Extract the specified range of data
      const slicedData = jsonData.data.slice(startIndex, endIndex + 1);
      const responseData = {"data":slicedData,"count": jsonData.data.length}
      // Send the response with the sliced JSON data
      res.status(200).json(responseData);
    } else {
      // If no range specified, send the entire JSON data
      res.status(200).json(jsonData);
    }
  } catch (error) {
    // Handle errors, such as file not found or invalid JSON
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
}




export {getEnrichmentRequest,getEnrichmentRequestDummy,getEnrichmentStatusFilterOption,getEnrichmentLoaStatusFilterOption,
getPlaformDetails,getPlaformDetailsWithClientID}
