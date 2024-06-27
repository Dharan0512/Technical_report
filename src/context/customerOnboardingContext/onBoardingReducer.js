import{
   GET_TYPE_FILTER_BEGIN,
   GET_TYPE_FILTER_ERROR,
   GET_TYPE_FILTER_SUCCESS, 

   GET_ONBOARDING_LIST_BEGIN,
   GET_ONBOARDING_LIST_SUCCESS,
   GET_ONBOARDING_LIST_ERROR,

   GET_COUNTRY_FILTER_LIST_BEGIN,
   GET_COUNTRY_FILTER_LIST_SUCCESS,
   GET_COUNTRY_FILTER_LIST_ERROR,

   GET_ECOMRO_FILTER_LIST_BEGIN,
   GET_ECOMRO_FILTER_LIST_SUCCESS,
   GET_ECOMRO_FILTER_LIST_ERROR,

   GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN,
   GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS,
   GET_ONBOARDING_STATUS_FILTER_LIST_ERROR,


   GET_PARTNER_SUGGESTIONS_LIST_BEGIN,
   GET_PARTNER_SUGGESTIONS_LIST_SUCCESS,
   GET_PARTNER_SUGGESTIONS_LIST_ERROR,

   GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN,
   GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS,
   GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR,

   HANDLE_FILTER_CHANGE,
   HANDLE_FILTER_CHANGE_CLEAR,
   HANDLE_INPUT_CHANGE
} from "./onBoardingAction"

const onBoardingReducer = (state, action) => {

  if (action.type === HANDLE_FILTER_CHANGE) {
    const key = Object.keys(action.payload);
    let value;
    if (action.payload[key].value) {
      value = action.payload[key].value;
    } else {
      value = action.payload[key].map((id) => id.value).join(",");
    }
    //   const value = action.payload[key].value
    console.log("handle filter reducer", action.payload, key, value);
    return {
      ...state,
      onboardingFilterQuery: {
        ...state.onboardingFilterQuery,
        [key]: value,
      },
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE_CLEAR) {
      const key = Object.keys(action.payload)[0];
      let queryList = { ...state.onboardingFilterQuery };
      const { [key]: removedKey, ...updatedObj } = queryList;
      console.log("handle filter reducer clear", action.payload, key,updatedObj);

    return {
      ...state,
      onboardingFilterQuery: updatedObj,
    };
  }

  if(action.type === HANDLE_INPUT_CHANGE){
    console.log("handle input change reducer:",action.payload)
    const key=Object.keys(action.payload)  
    return{
      ...state,
      onboardingFilterQuery: {
        ...state.onboardingFilterQuery,
        [key]: action.payload[key]
      }
    }
  }

  if(action.type === GET_PARTNER_SUGGESTIONS_LIST_BEGIN){
       return{
            ...state,
            onboardingPartnerFilterSuggestionsList:[],
            isOnboardingFilterLoading: true
        }
  }
  if(action.type === GET_PARTNER_SUGGESTIONS_LIST_SUCCESS){
       return{
            ...state,
            onboardingPartnerFilterSuggestionsList:action.payload.data,
            isOnboardingFilterLoading: false 
        }
  }
  if(action.type === GET_PARTNER_SUGGESTIONS_LIST_ERROR){
       return{
            ...state,
            onboardingPartnerFilterSuggestionsList:[],
            isOnboardingFilterLoading:false 
        }
  }

  if(action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN){
       return{
            ...state,
            partnerTypeFilterSuggestionsList:[],
            isOnboardingFilterLoading: true
        }
  }
  if(action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS){
       return{
            ...state,
            partnerTypeFilterSuggestionsList:action.payload.data,
            isOnboardingFilterLoading: false 
        }
  }
  if(action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR){
       return{
            ...state,
            partnerTypeFilterSuggestionsList:[],
            isOnboardingFilterLoading:false 
        }
  }

    if(action.type === GET_TYPE_FILTER_BEGIN){
        return{
           ...state,
        }
    }
    if(action.type === GET_TYPE_FILTER_SUCCESS){
        return{
           ...state,

        }
    }
    if(action.type === GET_TYPE_FILTER_ERROR){
        return{
           ...state,

        }
    }

    // onboarding list
    if(action.type === GET_ONBOARDING_LIST_BEGIN){
        return{
           ...state,
           isOnboardingListLoading: true,
           onboardingListData:[]

        }
    }
    if(action.type === GET_ONBOARDING_LIST_SUCCESS){
        console.log("onboarding list data:",action.payload.data.data)
        return{
           ...state,
           isOnboardingListLoading: false,
           onboardingListData:action.payload.data.data,
           onboardingListDataCount:action.payload.data.count

        }
    }
    if(action.type === GET_ONBOARDING_LIST_ERROR){
        return{
           ...state,
           isOnboardingListLoading: false,

        }
    }

    //onboarding countries filter
    if(action.type === GET_COUNTRY_FILTER_LIST_BEGIN){
        return{
            ...state,
            countryFilterSuggestionsList:[],
            isOnboardingFilterLoading: true
        }
    }
    if(action.type === GET_COUNTRY_FILTER_LIST_SUCCESS){
        return{
            ...state,
            countryFilterSuggestionsList:action.payload.data,
            isOnboardingFilterLoading: false
        }
    }
    if(action.type === GET_COUNTRY_FILTER_LIST_ERROR){
        return{
            ...state,
            countryFilterSuggestionsList:[],
            isOnboardingFilterLoading: false
        }
    }

        //onboarding ecomRo filter
    if(action.type === GET_ECOMRO_FILTER_LIST_BEGIN){
        return{
            ...state,
            eComROFilterSuggestionsList:[],
            isOnboardingFilterLoading: true
        }
    }
    if(action.type === GET_ECOMRO_FILTER_LIST_SUCCESS){
        return{
            ...state,
            eComROFilterSuggestionsList:action.payload.data,
            isOnboardingFilterLoading: false
        }
    }
    if(action.type === GET_ECOMRO_FILTER_LIST_ERROR){
        return{
            ...state,
            eComROFilterSuggestionsList:[],
            isOnboardingFilterLoading: false
        }
    }
    
     if(action.type === GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN){
        return{
            ...state,
            onboardingStatusFilterSuggestionsList:[],
            isOnboardingFilterLoading: true
        }
    }
    if(action.type === GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS){
        return{
            ...state,
            onboardingStatusFilterSuggestionsList:action.payload.data.data,
            isOnboardingFilterLoading: false
        }
    }
    if(action.type === GET_ONBOARDING_STATUS_FILTER_LIST_ERROR){
        return{
            ...state,
            onboardingStatusFilterSuggestionsList:[],
            isOnboardingFilterLoading: false
        }
    }
}

export default onBoardingReducer