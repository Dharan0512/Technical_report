export const partnersApi = {
    getAllPartnerList : ()=>{
        return `/api/partners`
    },
    createNewPartnerAPI: ()=>{
        return `/api/partners/new`
    },
    createNewPartnerManualAPI: ()=>{
        return `/api/partners/manual/new`
    },
    getParterSuggestionCreateFormAPI: ()=>{
        return `/api/partners/new`
    }
}

export const partnerFilterApi = {
    getPartnerFilterListAPI : ()=>{
        return `api/partners/filter/partners`
    },
    getCategoryFilterListAPI: ()=>{
        return `api/partners/filter/categories`
    },
    getSegmentFilterListAPI: ()=>{
        return `api/partners/filter/segments`
    },
    getLOIFilterListAPI:()=>{
        return `/api/projects/filtercolumn/dropdowns`
    }
}