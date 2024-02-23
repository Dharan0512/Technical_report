export const commonfilterListApi = {
     optionSearchFilter: (query="*",type)=>{
      //   return `api/projects/partners?filter=${query}&filterType=${type}`
        return `api/projects/partners?filter=${query}&filterType=${type}&WithPartnerCode=Y`
     },
     optionPartnerSearchFilter: (query="*",type)=>{
          console.log("query common api",query,type="Platform")
          return `api/projects/partners?filter=${query}&filterType=${type}`
          // return `api/projects/partners`
     },
     optionPartnerSearchFilterForBPcode: (query="*",type)=>{
          return `api/projects/partners/code?filter=${query}&filterType=${type}`
     }
}

