import axios from "axios"

// const REACT_APP_API_URL = "http://10.30.99.160:4000";
const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
const localhost = "http://placeholder1:4000/api";
const serverHost = axios.create({baseURL: REACT_APP_API_URL});
export default serverHost 