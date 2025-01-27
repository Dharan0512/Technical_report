export const onboardingApi = {
    getOnboardingListAPI: (urlId)=> {
        return `api/onboarding/`
    },
    getOnboardingPartnerDetailsFromCockpit:()=>{
        return `api/onboarding/cockpit/partnerdetails`
    },
    getOnboardingProductsAPI: ()=>{
        return `api/onboarding/products`
    },
    getOnboardingPackageListAPI: ()=>{
        return `api/onboarding/packageList`
    },
    createNewOnboardingAPI: ()=>{
        return `api/onboarding/request`
    },
    viewOnboardingAPI: (id)=>{
        return `/api/onboarding/requests/${id}`
    },
    getAPCodeAPI: (id,env)=>{
        return `/api/onboarding/apcode/${id}?environment=${env}`
    },
    createNewAPCodeAPI: ()=>{
        return `/api/onboarding/apcode`
    },
    createAPCodeWithExistingAPI:()=>{
        return `/api/onboarding/existing/apcode`
    },
    createCockpitClientAPI:()=>{
       return `/api/onboarding/cockpitClient`
    },
    createCockpitClientWithExistingAPI:()=>{
       return `/api/onboarding/existing/cockpitClient`
    },
    getCockpitClientAPI: (id,env)=>{
        return `/api/onboarding/cockpitClient/${id}?environment=${env}`
    },
    getRequestedProductsIdAPI: (id,env)=>{
        return `/api/onboarding/requested/products/${id}?environment=${env}`
    },
    productsMessageSetupAPI: ()=>{
        return `/api/onboarding/requests/messagesetups`
    },
    createProductsGroupingAPI: ()=>{
        return `/api/onboarding/requests/grouping`
    },
    getExistingGroupingPartnerCodeList:()=>{
        return `/api/onboarding/existing/products`
    },
    productsScopeAPI: ()=>{
        return `/api/onboarding/requests/scope`
    },
    getProductsScopeAPI: ()=>{
        return `/api/onboarding/requests/scope`
    },
    createOnboardingCommentsAPI: ()=>{
        return `/api/onboarding/comments`
    },
    getOnboardingCommentsAPI:(id)=>{
        return `/api/onboarding/comments/${id}`
    },
    updateOnboardingCommentsAPI:(id)=>{
      return `/api/onboarding/comments/${id}`
    }


}

export const onboardingFilterApi ={
    getCountryFilterAPI: ()=>{
        return  `api/onboarding/filter/countries`
    },
    getEComROFilterAPI: ()=>{
        return  `api/onboarding/filter/ecomRo`
    },
    getOnboardingStatusFilterAPI: ()=>{
        return  `api/onboarding/filter/onboardingStatus`
    },
    getOnboardingPartnerFilterAPI: ()=>{
        return `api/onboarding/filter/partners`
    }
}