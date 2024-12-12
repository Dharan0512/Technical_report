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
   HANDLE_INPUT_CHANGE,

   GET_COCKPIT_PARTNER_LIST_BEGIN,
   GET_COCKPIT_PARTNER_LIST_SUCCESS,
   GET_COCKPIT_PARTNER_LIST_ERROR,

   GET_ONBOARDING_PRODUCTS_BEGIN,
   GET_ONBOARDING_PRODUCTS_SUCCESS,
   GET_ONBOARDING_PRODUCTS_ERROR,

   GET_ONBOARDING_PACKAGE_LIST_BEGIN,
   GET_ONBOARDING_PACKAGE_LIST_SUCCESS,
   GET_ONBOARDING_PACKAGE_LIST_ERROR,

   CREATE_NEW_ONBOARDING_REQUEST_BEGIN,
   CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
   CREATE_NEW_ONBOARDING_REQUEST_ERROR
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

    if(action.type === GET_COCKPIT_PARTNER_LIST_BEGIN){
        return {
        ...state,
        cockpitPartnerDetailsLoading: true,
        cockpitPartnerDetailsPRODList: [],
        cockpitPartnerDetailsUATList: [],
        cockpitPartnerDetailsPRODListCount: 0,
        cockpitPartnerDetailsUATListCount: 0,
        }
    }

  if(action.type === GET_COCKPIT_PARTNER_LIST_SUCCESS){
        return {
        ...state,
        cockpitPartnerDetailsLoading: false,
        cockpitPartnerDetailsPRODList: action.payload.data.onboardingPlatformDetails[0],
        cockpitPartnerDetailsUATList: action.payload.data.onboardingPlatformDetails[1],
        cockpitPartnerDetailsListCount: action.payload.data.count,
        }
  }

  if(action.type === GET_COCKPIT_PARTNER_LIST_ERROR){
    return {
      ...state,
        cockpitPartnerDetailsLoading: false,
        cockpitPartnerDetailsPRODList: [],
        cockpitPartnerDetailsUATList: [],
        cockpitPartnerDetailsListCount: 0,
    }
  }

  if(action.type === GET_ONBOARDING_PRODUCTS_BEGIN){
    return{
        ...state,
        isOnboardingProductsListLoading: true,
        onboardingProductsList: [] 
    }
  }
  if(action.type === GET_ONBOARDING_PRODUCTS_SUCCESS){
    return{
        ...state,
        isOnboardingProductsListLoading: false,
        onboardingProductsList: action.payload.data.products
    }
  }
  if(action.type === GET_ONBOARDING_PRODUCTS_ERROR){
    return{
        ...state,
        isOnboardingProductsListLoading: false,
        onboardingProductsList: []
    }
  }

  if(action.type === GET_ONBOARDING_PACKAGE_LIST_BEGIN){
    return{
        ...state,
        isOnboardingProductsPackageListLoading: true,
        onboardingPackageList: [] 
    }
  }
  if(action.type === GET_ONBOARDING_PACKAGE_LIST_SUCCESS){
    return{
        ...state,
        isOnboardingProductsPackageListLoading: false,
        onboardingPackageList: action.payload.data
    }
  }
  if(action.type === GET_ONBOARDING_PACKAGE_LIST_ERROR){
    return{
        ...state,
        isOnboardingProductsPackageListLoading: false,
        onboardingPackageList: []
    }
  }


  if(action.type === CREATE_NEW_ONBOARDING_REQUEST_BEGIN){
       return{
            ...state,
            isNewOnboardingRequestLoading: true,
        }
  }
  if(action.type === CREATE_NEW_ONBOARDING_REQUEST_SUCCESS){
       return{
            ...state,
            isNewOnboardingRequestLoading: false,
            newOnboardingRequestId: action.payload.data.requestId
        }
  }
  if(action.type === CREATE_NEW_ONBOARDING_REQUEST_ERROR){
       return{
            ...state,
            isNewOnboardingRequestLoading: false,
            newOnboardingRequestId: null,
            showAlert: true,
            alertMsg: action.payload.errorMsg
        }
  }
}

export default onBoardingReducer