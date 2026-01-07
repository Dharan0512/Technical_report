import axios from "axios"


// const REACT_APP_API_URL = "http://10.30.99.160:4000"
const localhost = "http://localhost:4000";
const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
const serverHost = axios.create({baseURL: REACT_APP_API_URL, timeout: 30000})

export const dashboardServerHost = axios.create({baseURL: REACT_APP_API_URL,timeout: 50000})

export default serverHost 