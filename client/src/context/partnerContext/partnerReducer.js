import {
    GET_ALL_PARTNERS_LIST_BEGIN,
    GET_ALL_PARTNERS_LIST,
    GET_ALL_PARTNERS_LIST_ERROR
} from "./partnerAction"
const partnerReducer = (state, action) => {
    if(action.type === GET_ALL_PARTNERS_LIST_BEGIN){
        console.log("partners loader:",action.payload.data)
        return{
            ...state,
            isPartnerListLoading: true,
            partnerDetailsList: [],
            partnerDetailsListCount: 0
        }
    }



    if(action.type === GET_ALL_PARTNERS_LIST){
        console.log("reducer partners list:",action.payload)
        return{
            ...state,
            isPartnerListLoading: false,
            partnerDetailsList: action.payload.data.data,
            partnerDetailsListCount:action.payload.data.count
        }
    }


    
    if(action.type === GET_ALL_PARTNERS_LIST_ERROR){
        return{
            ...state,
            isPartnerListLoading: false,
            setColor: "red",
            showAlert: true,
            partnerDetailsList: [action.payload.errorMsg]
        }
    }
}

export default partnerReducer