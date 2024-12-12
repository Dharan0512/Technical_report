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