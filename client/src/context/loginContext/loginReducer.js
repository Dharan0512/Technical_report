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
        return {
            ...state,
            showAlert: true,
            alertType: "success",
            alertText: action.payload.msg,
        };
    }

    if (action.type === LOGIN_USER_ERROR) {
        return {
            ...state,
            showAlert: true,
            alertType: "warning",
            alertText: action.payload.msg,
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