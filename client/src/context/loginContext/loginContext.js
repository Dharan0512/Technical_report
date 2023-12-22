import React,{useContext, useReducer} from "react"
import axios from "axios";
import serverHost from "../globalContext/appContext";
import loginReducer from "../loginContext/loginReducer"
import { login } from "../../api/login";
import {
    CLEAR_ALERT,
    DISPLAY_ALERT,
    LOGIN_USER_BEGIN,
    LOGIN_USER_SUCCESS,
    LOGIN_USER_ERROR,
    HANDLE_CHANGE
} from "./loginAction"
// import loginAction

const initialState = {
    refresh: false,
    isLoading: false,
    showAlert: false,
    alertText: "",
    alertType: "",
    username: "",
    password: "",
}

const loginContext = React.createContext();
const axiosInstance = serverHost
const LoginProvider = ({children})=>{
    const [state, dispatch] = useReducer(loginReducer, initialState);

    const clearAlert = () => {
        setTimeout(() => {
            dispatch({ type: CLEAR_ALERT });
        }, 3000);
    };

    const handleChange = ({name, value})=>{
        dispatch({
            type: HANDLE_CHANGE,
            payload: {name,value}
        })
    }

    const loginUser = async (user)=>{
        console.log("login Context",user)
        dispatch({type: LOGIN_USER_BEGIN})
        try {
           const responseData = await axiosInstance.post(login.loginUrl(),{
            "Username": user.username,
            "Password": user.password
           }).then((response)=>{
                
               console.log("login data",response.status, response.data.response.message)
               if(response.status === 200){
                   dispatch({
                       type: LOGIN_USER_SUCCESS,
                       payload: {msg: response.data.response.message}
                    })
                }
                else if(response.status === 400){
                   dispatch({
                       type: LOGIN_USER_SUCCESS,
                       payload: {msg: response.data.description}
                    })
                }
           }) 
        } catch (error) {
            
            dispatch({
                type: LOGIN_USER_ERROR,
                payload: {msg: error.response.data.msg} 
            })
        }
        clearAlert()
    }

    return(
        <loginContext.Provider
            value={{
                ...state,
                handleChange,
                loginUser
            }}
        >
            {children}
        </loginContext.Provider>
    )
}

export const useLoginContext = () => {
  return useContext(loginContext);
};

export {LoginProvider}
