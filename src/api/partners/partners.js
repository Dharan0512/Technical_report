export const partnersApi = {
    getAllPartnerList : ()=>{
        return `/api/partners`
    }
}

export const partnerFilterApi = {
    getPartnerFilterListAPI : ()=>{
        return `api/partners/filter/partners`
    },
    getCategoryFilterListAPI: ()=>{
        return `api/partners/filter/categories`
    }
}