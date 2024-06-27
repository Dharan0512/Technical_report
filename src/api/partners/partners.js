export const partnersApi = {
    getAllPartnerList : ()=>{
        return `/v2/partners`
    }
}

export const partnerFilterApi = {
    getPartnerFilterListAPI : ()=>{
        return `v2/partners/filter/partners`
    },
    getCategoryFilterListAPI: ()=>{
        return `v2/partners/filter/categories`
    }
}