import {
    GET_ALL_PARTNERS_LIST_BEGIN,
    GET_ALL_PARTNERS_LIST,
    GET_ALL_PARTNERS_LIST_ERROR,
    GET_PARTNERS_FILTER_LIST_BEGIN,
    GET_PARTNERS_FILTER_LIST,
    GET_PARTNERS_FILTER_LIST_ERROR,
    GET_CATEGORIES_FILTER_BEGIN,
    GET_CATEGORIES_FILTER_LIST,
    GET_CATEGORIES_FILTER_ERROR,
    HANDLE_FILTER_CHANGE,
    HANDLE_FILTER_CHANGE_CLEAR,
} from "./partnerAction"
const partnerReducer = (state, action) => {

   if(action.type === HANDLE_FILTER_CHANGE){
      const key = Object.keys(action.payload)
      const value = action.payload[key].value
      console.log("handle filter reducer",action.payload,key,value)
      return {
        ...state,
        projectsFilterQuery:{
          ...state.projectsFilterQuery,
          [key]:value
        },
      }
    }

    if(action.type === HANDLE_FILTER_CHANGE_CLEAR){
      return {
        ...state,
        projectsFilterQuery:{}
      }
    }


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

    if(action.type === GET_PARTNERS_FILTER_LIST_BEGIN){
        return{
            ...state,
        }
    }
    if(action.type === GET_PARTNERS_FILTER_LIST){
        return{
            ...state,
            partnerFilterSuggestionsList: action.payload.data
        }
    }
    if(action.type === GET_PARTNERS_FILTER_LIST_ERROR){
        return{
            ...state,
            partnerFilterSuggestionsList: [action.payload.errorMsg]
        }
    }
    if(action.type === GET_CATEGORIES_FILTER_BEGIN){
        return {
            ...state
        }
    }

    if(action.type === GET_CATEGORIES_FILTER_LIST){
        return {
            ...state,
            categoryFilterSuggestionsList: action.payload.data

        }
    }
    if(action.type === GET_CATEGORIES_FILTER_ERROR){
        return {
            ...state,
            categoryFilterSuggestionsList: [action.payload.errorMsg]

        }
    }
}

export default partnerReducer