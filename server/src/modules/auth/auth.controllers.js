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
// module.exports = {
//     setRedirectURL,
//     callback,
//     generateAuthToken
// }
export {
    generateAuthToken
}