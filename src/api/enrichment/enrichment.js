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
   duplicateEnrichmentAPI:()=>{
    return `/api/apienrichment/duplicate/request`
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
   unblockEnrichmentProductAPI: (id)=>{
    return `/api/apienrichment/products/unblock/${id}` 
   },
   cancelEnrichmentProductAPI: ()=>{
    return `/api/apienrichment/products/cancel`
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
      // return `api/apienrichment/partners`
      return `api/apienrichment/existing/partners/search`
    },

    getRetrieveProductGroupList: (partnerCode)=>{
      return `/api/apienrichment/existing/productgroup/${partnerCode}`
    },
    getEnrichmentCommentsAPI: (id)=>{
      return `/api/apienrichment/comments/${id}`
    },
    createEnrichmentCommentsAPI: ()=>{
      return `/api/apienrichment/comments`
    },
    updateEnrichmentCommentsAPI: (id)=>{
      return `/api/apienrichment/comments/${id}`
    },
    enrichmentExtractBpCodesAPI: ()=>{
      return `/api/apienrichment/codes/extraction`
    },
    onHoldEnrichmentRequestAPI: (id)=>{
      return `/api/apienrichment/onhold/${id}`
    },
    unBlockEnrichmentRequestAPI: (id)=>{
      return `/api/apienrichment/unblock/${id}`
    },
    enrichmentAuditLogAPI: (id)=>{
      return `/api/apienrichment/auditLog/${id}`
    },
    cancelEnrichmentRequestAPI: (id)=>{
    return `/api/apienrichment/cancel/${id}`
   },
    getEnrichmentEmailLogsAPI: ()=>{
      return `/api/apienrichment/emaillog`
    },
    updateEnrichmentRequestAPI: (id)=>{
      return `/api/apienrichment/request/update/${id}`
    },
    teamsListAPI: ()=>{
      return `/api/apienrichment/teams`
    },
    sendTemplateRequestAPI: (id)=>{
      return `/api/apienrichment/notification/${id}`
    },
    // dummy audit logs
    dummyAuditLogsAPI: ()=>{
      return `/api/apienrichmentdummy/auditLog`
    },
    uploadNotifyAttachmentAPI: ()=>{
      return `/api/apienrichment/notify/upload`
    },
    getNotifyAttachmentAPI: ()=>{
      return `/api/apienrichment/pairs/notify/extraction`
    },
    sendNotifyDraftAPI:()=>{
      return `/api/apienrichment/notify/send`
    },
    skipNotifyEmailAPI: ()=>{
      return `/api/apienrichment/notify/skip`
    },
    getNotifyDomainListAPI:()=>{
      return `/api/apienrichment/notify/domains`
    },
    deleteEnrichmentRequestAPI:(id)=>{
      return `/api/apienrichment/request/delete/${id}`
    },
    updateEnrichmentProductLayerAPI: (id)=>{
      return `/api/apienrichment/products/update/${id}`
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
