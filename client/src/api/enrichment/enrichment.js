export const enrichmentApi = {
   getAllenrichmentRequest : (urlId)=>{
    return `/api/apiEnrichment`
   },
   getPlaformDetailsByCID: (id)=>{
    return `/api/apienrichment/clients/${id}`
   },
   getAllenrichmentDummy : (urlId)=>{
    return `/api/apienrichmentdummy`
   },

}

export const enrichmentFilterListApi = {
   optionLoaScopeFilter: ()=>{
      return `api/projects/loastatuses`
    },
    optionStatusFilter: ()=>{
      return  `api/projects/statuses`
    },
    optionPlatformDetailsList: (query,type)=>{
      if(type === "name"){
        const str = query.split(" ")
        const queryStr = str[0].length<=2?str[1]:str[0]
        return `api/apienrichment/clients?nameContains=${queryStr}`
      }
      if(type === "bpcode"){
        return `api/apienrichment/clients?businessPartnerCode=${query}`
      }
    }
}
