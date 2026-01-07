import { configureStore } from "@reduxjs/toolkit";
// import loginReducer from "../context/loginContext/loginReducer";
import loginReducer from "./slices/loginSlice"


export const store = configureStore({
    reducer:{
        login:loginReducer,
    }
})