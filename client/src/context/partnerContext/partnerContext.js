import React, { useContext, useMemo } from "react";
import partnerReducer from "./partnerReducer"
import axios from "axios";
import { commonfilterListApi } from "../../api/common";
import {} from "./partnerAction"
export const initialState = {};

const localhostEnv = process.env.REACT_APP_API_URL;
// const localhost = "http://localhost:4000";
const axiosInstance = axios.create({ baseURL: localhostEnv });

const PartnerContext = React.createContext();

const PartnerProvider = ({ children }) => {
    const [state, dispatch] = useReducer(partnerReducer, initialState);

    const contextValue = useMemo(() => ({
        ...state,
    }),[
        ...state,
    ])
    return(
        <PartnerContext.Provider value={contextValue}>
            {children}
        </PartnerContext.Provider>
    )
}

export const usePartnerContext = ()=>{
    return useContext(PartnerContext);
}

export { PartnerProvider }