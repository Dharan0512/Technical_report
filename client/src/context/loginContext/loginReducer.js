import {
    DISPLAY_ALERT,
    CLEAR_ALERT,
    LOGIN_USER_BEGIN,
    LOGIN_USER_SUCCESS,
    LOGIN_USER_ERROR,
    HANDLE_CHANGE
} from "./loginAction"

//if need:
// import { initialState } from "./loginContext"


const loginReducer = (state, action) =>{

    if (action.type === LOGIN_USER_BEGIN) {
        return { ...state, isLoading: true };
    }

    if (action.type === LOGIN_USER_SUCCESS) {
        console.log("reducer",action.payload.res)
        return {
            ...state,
            showAlert: true,
            alertType: "success",
            // alertText: "User Logged in Successfully",
            isLogedIn: true, 
            userId: action.payload.res.id,
            permissions: action.payload.res.permissions,
            isLoading: false,
            userDetails: {username: action.payload.name}
        };
    }

    if (action.type === LOGIN_USER_ERROR) {
        console.log("login context error",action.payload.msg)
        return {
            ...state,
            showAlert: true,
            alertType: "warning",
            alertText: action.payload.msg[0],
        };
    }

    if(action.type === HANDLE_CHANGE){
        return {
            ...state,
            [action.payload.name] : action.payload.value
        }
    }
}

export default loginReducer