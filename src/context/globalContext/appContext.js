import axios from "axios"

const REACT_APP_API_URL = "http://10.30.99.160:4000/api"
const localhost = "http://localhost:4000/api";
const serverHost = axios.create({baseURL: localhost})

export default serverHost 