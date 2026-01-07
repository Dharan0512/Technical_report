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
    updateNewOnboardingAPI: (id)=>{
        return `api/onboarding/request/${id}`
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
    updateCockpitClientAPI:(id)=>{
        return `/api/onboarding/update/cockpitClient/${id}`
    },
    getRequestedProductsIdAPI: (id,env)=>{
        return `/api/onboarding/requested/products/${id}?environment=${env}`
    },
    productsMessageSetupAPI: ()=>{
        return `/api/onboarding/requests/messagesetups`
    },
    createPartnersGroupingAPI: ()=>{
        return `/api/onboarding/requests/grouping`
    },
    getExistingGroupingPartnerCodeList:()=>{
        return `/api/onboarding/existing/products`
    },
    deleteExistingGroupedPartnerCodeList:()=>{
        return `/api/onboarding/existing/products`
    },
    skipGroupingWithExistingPartnerCode:()=>{
        return `/api/onboarding/existing/products/skip`
    },
    productsScopeAPI: ()=>{
        return `/api/onboarding/requests/scope`
    },
    getProductsScopeAPI: ()=>{
        return `/api/onboarding/requests/products/scopes`
    },
    createGroupPartnersCodeWithMessage: ()=>{
        return `/api/onboarding/grouping/customer`
    },
    createOnboardingCommentsAPI: ()=>{
        return `/api/onboarding/comments`
    },
    getOnboardingCommentsAPI:(id)=>{
        return `/api/onboarding/comments/${id}`
    },
    updateOnboardingCommentsAPI:(id)=>{
      return `/api/onboarding/comments/${id}`
    },
    getLaraPartnerDetailsAPI:(id)=>{
        return `/api/onboarding/existing/search/partners`
    },
    optionProductGroupFilterAPI:()=>{
        return `/api/onboarding/existing/productgroup/search`
    },
    postProductUATAPI:()=>{
        return `/api/onboarding/requests/product/uatComplete`
    },
    getRequestsReasonTypeOptionAPI:()=>{
        return `/api/onboarding/requests/reasontype/options`
    },
    getOnboardingAuditLogsAPI:()=>{
        return `/api/onboarding/requests/logs/audit`
    },
    getOnboardingEmailLogsAPI:()=>{
        return `/api/onboarding/requests/logs/email`
    },
    onboardProductsBlock:()=>{
        return `/api/onboarding/products/block`
    },
    onboardProductsUnBlock:()=>{
        return `/api/onboarding/products/unblock`
    },
    onboardProductsCancel:()=>{
        return `/api/onboarding/products/cancel`
    },
    onboardRequestsBlock:()=>{
        return `/api/onboarding/requests/block`
    },
    onboardRequestsUnBlock:()=>{
        return `/api/onboarding/requests/unblock`
    },
    onboardRequestsCancel:()=>{
        return `/api/onboarding/requests/cancel`
    },
    onboardProductsUATSetup:()=>{
        return `/api/onboarding/requests/product/uatCompleted`
    },
    getOnboardingReportsAPI: ()=>{
        return `/api/onboarding/reports`
    },
    notifySkipOnboardProductsAPI:()=>{
        return `/api/onboarding/products/notify/skip`
    },
    getOnboardingNotifyTemplateAPI:(productId,requestId,userId)=>{
        return `/api/onboarding/notification/${requestId}?ids=${productId}&userId=${userId}`
    },
    getOnboardingNotifyTemplateProductsAPI:(requestId,userId)=>{
        return `/api/onboarding/notification/products/${requestId}?userId=${userId}`
    },
    uploadOnboardingNotifyAttachmentAPI: ()=>{
      return `/api/onboarding/notify/upload`
    },
    sendNotifyDraftAPI:()=>{
      return `/api/onboarding/notify/send`
    },
    getOnboardingAcknowledgementTemplateAPI:(requestId,userId)=>{
        return `/api/onboarding/acknowledge/notification/${requestId}?userId=${userId}`
    },
    notifySkipAcknoweldgementAPI:()=>{
        return `/api/onboarding/acknowledge/notification/skip`
    },
    sendAcknowledgeNotifyDraftAPI:()=>{
      return `/api/onboarding/acknowledge/notify/send`
    },
 

}

export const onboardingProductSetupAPI = {
    getOnboardingProductDetailsAPI: (id,env)=>{
        return `/api/onboarding/productsetups`
    },
    createOnboardingProductAPI: (id,env)=>{
        return `/api/onboarding/productsetups`
    },
    optionSearchFilterList: ()=>{
        return `api/onboarding/productsetups/filters`
    },
    deleteOnboardingProductSetupAPI: (id)=>{
        return `/api/onboarding/productsetups/${id}`
    },
    updateOnboardingProductSetupAPI: (id)=>{
        return `/api/onboarding/productsetups/${id}`
    }

}

export const onboardingLaraMessageSetupAPI = {
    getOnboardingLaraMessageSetupsDetailsAPI: (id,env)=>{
        return `/api/onboarding/larasetups`
    },
    createOnboardingLaraMessageSetupsAPI: (id,env)=>{
        return `/api/onboarding/larasetups`
    },
    optionSearchFilterList: ()=>{
        return `api/onboarding/larasetups/filters`
    },
    deleteOnboardingProductSetupAPI: (id)=>{
        return `/api/onboarding/larasetups/${id}`
    },
    updateOnboardingLaraMessageSetupAPI: (id)=>{
        return `/api/onboarding/larasetups/${id}`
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
        // return `api/projects/partners`
    },
    getOnboardingCreateFormPartnerFilterAPI: ()=>{
        return `api/projects/partners`
    }
}