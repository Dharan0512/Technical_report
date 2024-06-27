export const onboardingApi = {
    getOnboardingListAPI: (urlId)=> {
        return `api/onboarding/`
    },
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