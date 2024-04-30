import axios from "axios";

const LoggerPrefix = {
    CALLBACK: "CALLBACK",
    LOGOUT: "LOGOUT"
}

const setRedirectURL = (req, res, next)=>{
    console.log(req.query)
    let redirectUrl = "/";

    redirectUrl = req.query.redirectUrl || "/";
    console.log(redirectUrl)
    res.send("working")
}

// const callback = (req, res, next)=>{
//     passport.authenticate("0auth2",{},(err,user)=>{
//         try {
//            if(err){
//                 // error handling
//                 res.send("0")
//            } 
//            if(!user){
//                 // error handling
//                 res.send("0")
//            }
//            if(!user.hasCatalogAccount){
//                 res.send("account error url")
//             }
//             //res.redirect("/")
//             res.send("success")
//         } catch (error) {
//             // error handling modules
//             res.send("error")
//         }
//     })
//     console.log("call back controller");
//     res.status(404).json({message : "error"});
// }

const generateAuthToken = async(req,res)=>{
     let credientals = {
    grant_type: "client_credentials",

    client_id: "beapp-niya",

    client_secret:
      "pZOPkjV9zZwrvoghrq7rLwQlrK0pb7X1oX3NDI53VDlIjEWCZG5OFS9GOiFEPO47JY",

    scope:
      "customerprofile:read:fe customerpayment:read:be niyaemail:read:be niyaemail:write:be",
  };
  let token; 
  try {
    const apiResponse = await axios.post(
      "https://auth-pre.cma-cgm.com/as/token.oauth2",
      credientals,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        // httpsAgent: httpsAgents,
      }
    ).then((response)=>{
        token = response.data
        // return response.data;

    });
  } catch (error) {
    console.log("authToken error",error)
    token = {access_token: null,token_type: null, expires_in: 0};
  }
  return token
}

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

const ldapLoginApi = async(req, res)=>{
  const body = JSON.stringify(req.body);

  try {
    const response = await  retrieverAuthToken();
    const apiResponse = await axios.post(`https://niya-api-uat.cma-cgm.com/technical/management/v1/logins`,body,{
      headers:{
        "Content-Type": "application/json",
        Authorization: `Bearer ${response.access_token}`
      }
    },{
      httpsAgent: {rejectUnauthorized: false}
    })
    console.log("apiresponse",apiResponse.data)
    res.status(200).json(apiResponse.data)
  } catch (error) {
    console.log("err response",error.code,error.response.data)
    if(error.code === "ENOTFOUND"){
      const errorMsg = ["No internet connection"]
     res.status(503).json(errorMsg) 
    }else{
      const status = error.response.status
      const errorMsg = error.response.data.errors
      res.status(status).json(errorMsg)
    }
  }
} 

// module.exports = {
//     setRedirectURL,
//     callback,
//     generateAuthToken
// }
export {
    generateAuthToken,
    ldapLoginApi
}