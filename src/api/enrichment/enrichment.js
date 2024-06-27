export const enrichmentApi = {
   getAllenrichmentRequest : (urlId)=>{
    return `/v2/apiEnrichment`
   },
   getPlaformDetailsByCID: (id)=>{
    return `/v2/apienrichment/clients/${id}`
   },
   getAllenrichmentDummy : (urlId)=>{
    return `/v2/apienrichmentdummy`
   },
   createNewEnrichment: ()=>{
    return `/v2/apienrichment/request`
   },
   getEnrichmentById: (id)=>{
    return `/v2/apienrichment/requests/${id}`
   },
   createExistingAPCodeAPI: ()=>{
    return `/v2/apienrichment/apcode`
   },
   createNewAPCodeAPI: ()=>{
    return `/v2/apienrichment/apcode`
   },
   getAPCodeAPI: (apCode)=>{
    return `/v2/apienrichment/apcode/${apCode}`
   },
   getAPIEnrichmentProducts: ()=>{
    return `/v2/apienrichment/products`
   },
   activateMessageSetup: ()=>{
     return  `/v2/apienrichment/messagesetup`
   },
   getGroupingLevelExisitingList: ()=>{
     return `/v2/apienrichment/existing/products`
   },
  //  deleteGroupingLevelExisitingList: (id)=>{
  //    return  `/apienrichment/existing/deleteProducts/${id}`  
  //  },
   blockEnrichmentProductAPI: (id)=>{
    return `/v2/apienrichment/products/block/${id}`
   },
   unblockEnrichmentProductAPI: (id)=>{
    return `/v2/apienrichment/products/unblock/${id}` 
   },
   cancelEnrichmentProductAPI: ()=>{
    return `/v2/apienrichment/products/cancel`
   },
   customerGroupingCode: (id)=>{
    return `/v2/apienrichment/grouping/customer`
   },
   customerSkipGroupingCode:()=>{
    return `/v2/apienrichment/grouping/customer/skip`
   },
   platformGroupingCode: (id)=>{
    return `/v2/apienrichment/grouping/platform`
   },
   GetLaraPartnerDetails: (query,type)=>{
      console.log("query codes customer Name",query,type)
      // return `api/apienrichment/partners`
      return `v2/apienrichment/existing/partners/search`
    },

    getRetrieveProductGroupList: (partnerCode)=>{
      return `/v2/apienrichment/existing/productgroup/${partnerCode}`
    },
    getEnrichmentCommentsAPI: (id)=>{
      return `/v2/apienrichment/comments/${id}`
    },
    createEnrichmentCommentsAPI: ()=>{
      return `/v2/apienrichment/comments`
    },
    updateEnrichmentCommentsAPI: (id)=>{
      return `/v2/apienrichment/comments/${id}`
    },
    enrichmentExtractBpCodesAPI: ()=>{
      return `/v2/apienrichment/codes/extraction`
    },
    onHoldEnrichmentRequestAPI: (id)=>{
      return `/v2/apienrichment/onhold/${id}`
    },
    unBlockEnrichmentRequestAPI: (id)=>{
      return `/v2/apienrichment/unblock/${id}`
    },
    enrichmentAuditLogAPI: (id)=>{
      return `/v2/apienrichment/auditLog/${id}`
    },
    cancelEnrichmentRequestAPI: (id)=>{
    return `/v2/apienrichment/cancel/${id}`
   },
    getEnrichmentEmailLogsAPI: ()=>{
      return `/v2/apienrichment/emaillog`
    },
    updateEnrichmentRequestAPI: (id)=>{
      return `/v2/apienrichment/request/update/${id}`
    },
    teamsListAPI: ()=>{
      return `/v2/apienrichment/teams`
    },
    sendTemplateRequestAPI: (id)=>{
      return `/v2/apienrichment/notification/${id}`
    },
    // dummy audit logs
    dummyAuditLogsAPI: ()=>{
      return `/v2/apienrichmentdummy/auditLog`
    },
    uploadNotifyAttachmentAPI: ()=>{
      return `/v2/apienrichment/notify/upload`
    },
    getNotifyAttachmentAPI: ()=>{
      return `/v2/apienrichment/pairs/notify/extraction`
    },
    sendNotifyDraftAPI:()=>{
      return `/v2/apienrichment/notify/send`
    },
    deleteEnrichmentRequestAPI:(id)=>{
      return `/v2/apienrichment/request/delete/${id}`
    }
}

export const enrichmentReportsApi = {
  getProductsList : ()=>{
    return `api/apienrichment/reports/productslist`
  },
  getEnrichmentReportAPI: ()=>{
    return `api/apienrichment/reports`
  }
}

export const enrichmentFilterListApi = {
  optionTeamStatusFilter: ()=>{
    return `api/projects/teams`
  },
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
    // retrieve from product group filter option
    optionProductGroupFilter: ()=>{
      return `/api/apienrichment/existing/productgroup/search`
    }
   
}
