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
   createNewEnrichment: ()=>{
    return `/api/apienrichment/request`
   },
   getEnrichmentById: (id)=>{
    return `/api/apienrichment/requests/${id}`
   },
   createExistingAPCodeAPI: ()=>{
    return `/api/apienrichment/apcode`
   },
   createNewAPCodeAPI: ()=>{
    return `/api/apienrichment/apcode`
   },
   getAPCodeAPI: (apCode)=>{
    return `/api/apienrichment/apcode/${apCode}`
   },
   getAPIEnrichmentProducts: ()=>{
    return `/api/apienrichment/products`
   },
   activateMessageSetup: ()=>{
     return  `/api/apienrichment/messagesetup`
   },
   getGroupingLevelExisitingList: ()=>{
     return `/api/apienrichment/existing/products`
   },
  //  deleteGroupingLevelExisitingList: (id)=>{
  //    return  `/apienrichment/existing/deleteProducts/${id}`  
  //  },
   blockEnrichmentProductAPI: (id)=>{
    return `/api/apienrichment/products/block/${id}`
   },
   customerGroupingCode: (id)=>{
    return `/api/apienrichment/grouping/customer`
   },
   customerSkipGroupingCode:()=>{
    return `/api/apienrichment/grouping/customer/skip`
   },
   platformGroupingCode: (id)=>{
    return `/api/apienrichment/grouping/platform`
   },
   GetLaraPartnerDetails: (query,type)=>{
      console.log("query codes customer Name",query,type)
      // return `api/apienrichment/partners`
      return `api/apienrichment/existing/partners/search`
    }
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
    },
    // get Country details api
   
}
