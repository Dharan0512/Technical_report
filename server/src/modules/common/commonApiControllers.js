import axios from "axios";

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

const getPartnersAndPlatformFiltersOption = async (req, res)=>{
    const query = req.query
    // const query = {nameContains: 'BLU'} 
  console.log("partner filter param",query)
  
  try {
    const tokenResponse = await retrieverAuthToken() 
    console.log("token",tokenResponse)
    try {
    //  const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners/${query.filter}?withPartnerCode=Y`,
      const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners?withPartnerCode=Y&PartnerName=${query.filter}`,
    //  const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners/${query.filter}`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        // console.log("response",response)
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      console.log("err",error.data)
      res.status(error.response.status).json(error.data)
    }
  } catch (error) {
    console.log("proxy err",error)
  }
}

const getPartnersAndPlatformFiltersOptionWithBpCode = async (req, res)=>{
    const query = req.query
    // const query = {nameContains: 'BLU'} 
  console.log("partner filter param",query)
  
  try {
    const tokenResponse = await retrieverAuthToken() 
    console.log("token",tokenResponse)
    try {
      const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners?withPartnerCode=Y&BpCode=${query.filter}`,
    //  const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners/${query.filter}`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        console.log("response",response)
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      console.log("err",error)
      res.status(error.response.status).json(error.data)
    }
  } catch (error) {
    console.log("proxy err",error)
  }
}




export {getPartnersAndPlatformFiltersOption,getPartnersAndPlatformFiltersOptionWithBpCode}
