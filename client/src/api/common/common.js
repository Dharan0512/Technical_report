export const commonfilterListApi = {
     optionSearchFilter: (query="*",type)=>{
      //   return `api/projects/partners?filter=${query}&filterType=${type}`
        return `api/projects/partners?filter=${query}&filterType=${type}&WithPartnerCode=Y`
     },
     optionPartnerSearchFilter: (query="*",type)=>{
          return `api/projects/partners?filter=${query}&filterType=${type}`
     },
     optionPartnerSearchFilterForBPcode: (query="*",type)=>{
          return `api/projects/partners/code?filter=${query}&filterType=${type}`
     }
}

