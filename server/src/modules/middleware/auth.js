import {generateAuthToken} from "../auth/auth.controllers.js"
const authToken = async (req, res, next)=>{
    const auth = await generateAuthToken() 
    // console.log("auth code",auth)
    req.headers.authorization = `${auth.token_type}${auth.access_token}`
    next()
}
export default authToken 