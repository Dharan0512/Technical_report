import React,{useContext, useMemo, useReducer} from "react"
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
    HANDLE_CHANGE,
    LOGOUT_USER,
    LOGIN_CLEAR
} from "./loginAction"
import { RemoveUserFromLocalStorage } from "../../utils";
// import loginAction

const initialState = {
    refresh: false,
    isLoading: false,
    showAlert: false,
    alertText: "",
    alertType: "",
    username: "",
    password: "",
    isLogedIn: false,
    userId: 0,
    permissions: [],
    userDetails: {}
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
            "username": user.username,
            "Password": user.password
           }).then((response)=>{
                
               console.log("login data",response.status, response.data.user)
               if(response.status === 200){
                   dispatch({
                       type: LOGIN_USER_SUCCESS,
                       payload: {res: response.data.user}
                    })
                }
           }) 
        } catch (error) {
            console.log("error login context",error)
            dispatch({
                type: LOGIN_USER_ERROR,
                payload: {msg: error.response.data} 
            })
        }finally{
            setTimeout(()=>{
                dispatch({type: LOGIN_CLEAR})
            },1000)
        }
    }


  const logoutUser = () => {
    // dispatch({ type: LOGOUT_USER });
    RemoveUserFromLocalStorage();
  };
  const contextValue = useMemo(() => ({
    ...state,
    handleChange,
    loginUser,
    logoutUser 
  }),[state,handleChange,loginUser,logoutUser])
    return(
        <loginContext.Provider
            value={contextValue}
        >
            {children}
        </loginContext.Provider>
    )
}

export const useLoginContext = () => {
  return useContext(loginContext);
};

export {LoginProvider}
