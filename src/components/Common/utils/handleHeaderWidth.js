export function handleHeaderWidth(data,tableType){
    switch(tableType){
        case "ONBOARD_EXISTING_PRD" || "ONBOARD_EXISTING_UAT":
            switch (data) {
                case "REQ":
                    return {"width": "6%"}
                case "API":
                    return {"width": "14%"}
                case "LEAD":
                    return {"width": "12%"}
                case "PROJECT":
                    return {"width": "10%"}
                case "OFFER":
                    return {"width": "15%"}
                case "STATUS":
                    return {"width": "9%"}
                case "MESSAGE":
                    return {"width": "9%"}
                case "GROUPING":
                    return {"width": "9%"}
                case "SCOPE":
                    return {"width": "9%"}
                case "NOTIFY":
                    return {"width": "9%"}
                case " ":
                    return {"width": "9%"}
                default:
                    return {"width":"9%"}
            }
        case "ONBOARD_EXISTING_UAT":
            switch (data) {
                case "REQ":
                    return {"width": "6%"}
                case "API":
                    return {"width": "14%"}
                case "LEAD":
                    return {"width": "12%"}
                case "PROJECT":
                    return {"width": "10%"}
                case "OFFER":
                    return {"width": "15%"}
                case "STATUS":
                    return {"width": "13%"}
                case "MESSAGE":
                    return {"width": "8%"}
                case "GROUPING":
                    return {"width": "8%"}
                case "SCOPE":
                    return {"width": "8%"}
                case "NOTIFY":
                    return {"width": "8%"}
                case "UAT":
                    return {"width": "8%"}
                default:
                    return {"width":"8%"}
            }
        case "ENRICHMENT":
            switch (data) {
            // enrichment 
                case "ID":
                    return {"width": "5%"} 
                case "LEAD":
                    return {"width": "5%"} 
                case "PARTNER NAME":
                    return {"width": "16%"} 
                case "PLATFORM NAME":
                    return {"width": "16%"} 
                case "LOA SCOPE":
                    return {"width": "8%"} 
                case "STATUS":
                    return {"width": "10%"} 
                case "LOA DATE":
                    return {"width": "10%"} 
                case "UPDATED AT":
                    return {"width": "10%"} 
                case "NOTIFIED":
                    return {"width": "6%"} 
                case "VIEW":
                    return {"width": "5%"} 
                default:
                    return "";
                
            }
        case "PARTNERS":
            switch (data) {
                // partner 
                case "NAME":
                    return {"width": "16%"} 
                case "PARTNER TYPE":
                    return {"width": "10%"} 
                case "CATEGORY":
                    return {"width": "10%"} 
                case "PARTNER CODE":
                    return {"width": "10%"} 
                case "UO CODE":
                    return {"width": "10%"} 
                case "SEGMENT":
                    return {"width": "10%"} 
                case "GA":
                    return {"width": "6%"} 
                case "SA":
                    return {"width": "6%"} 
                case "ACTIVE":
                    return {"width": "6%"} 
                case " ":
                    return {"width": "7%"} 
                default:
                    return "";
            }
        case "DASHBOARD":
            switch (data) {
                case "LEAD":
                    return {"width": "3%"} 
                case "TYPE":
                    return {"width": "5%"} 
                case "PRTY":
                    return {"width": "5%"} 
                case "PRODUCT":
                    return {"width": "8%"} 
                case "CHANNEL":
                    return {"width": "3%"} 
                case "FORMAT":
                    return {"width": "5%"} 
                case "PLATFORM":
                    return {"width": "10%"} 
                case "CARRIER":
                    return {"width": "8%"} 
                case "PARTNER":
                    return {"width": "10%"} 
                case "TITLE":
                    return {"width": "7%"} 
                case "TAGS":
                    return {"width": "7%"} 
                case "REGION":
                    return {"width": "5%"} 
                case "STATUS":
                    return {"width": "10%"} 
                case "MILESTONE":
                    return {"width": "12%"} 
                case "UPDATED":
                    return {"width": "16%"} 
                case "VIEW":
                    return {"width": "5%"} 
                default:
                    return {zindex:"0",width:"5%"};
            }
        case "Enrichment":
            switch (data) {
                case "ID":
                    return {"width": "5%"}
                case "LEAD":
                    return {"width": "8%"}
                case "PARTNER NAME":
                    return {"width": "16%"}
                case "PLATFORM NAME":
                    return {"width": "16%"}
                case "LOA SCOPE":
                    return {"width": "10%"}
                case "STATUS":
                    return {"width": "8%"}
                case "LOA DATE":
                    return {"width": "11%"}
                case "UPDATED AT":
                    return {"width": "11%"}
                case "NOTIFIED":
                    return {"width": "5%"}
                case "VIEW":
                    return {"width": "5%"}
                default:
                    return {"width":"12%"}
        }
        case "AUDIT":
            switch (data) {
                case "EVENT ID":
                    return {"width": "5%"}  
                case "EVENT CATEGORY":
                    return {"width": "15%"}  
                case "EVENT":
                    return {"width": "25%"}  
                case "IP":
                    return {"width": "10%"}  
                case "USER":
                    return {"width": "4%"}  
                case "CREATED AT":
                    return {"width": "10%"}  
                case "DATA":
                    return {"width": "25%"}  
                case "ID":
                    return {"width": "5%"}  
                case "SUBJECT":
                    return {"width": "10%"}  
                case "EMAIL TO":
                    return {"width": "10%"}  
                case "SENT":
                    return {"width": "5%"}  
                case "UPDATED AT":
                    return {"width": "5%"}  
                default:
                    break;
            }
        case "COCKPIT_EQUIVALENTS":
            switch (data) {
                    case "PARTNER":
                        return {"width": "20%"}  
                    case "AP CODE":
                        return {"width": "20%"}  
                    case "BP CODE":
                        return {"width": "20%"}  
                    case "CATEGORY":
                        return {"width": "20%"}  
                    case "STATUS":
                        return {"width": "15%"}  
                    case "":
                        return {"width": "1%"}  
                    default:
                        return {"width": "4%"}  
            }
        case "Existing Grouping":
            switch (data) {
                case "":
                    return {"width": "2%"}  
                case "PARTNER CODE":
                    return {"width": "2%"}  
                case "NAME":
                    return {"width": "10%"}  
                case "ADDRESS":
                    return {"width": "10%"}  
                case "TOWN":
                    return {"width": "10%"}  
                case "COUNTRY":
                    return {"width": "5%"}  
                default:
                    break;
            }
        case "Onboarding":{
            switch (data) {
                case "ID":
                    return {"width": "5%"}  
                // case "CRMID":
                //     return {"width": "9%"}  
                case "TYPE":
                    return {"width": "13%"}  
                case "CHANNEL":
                    return {"width": "9%"}  
                case "PARTNER":
                    return {"width": "19%"}  
                case "COUNTRY":
                    return {"width": "11%"}  
                case "RO":
                    return {"width": "7%"}  
                case "REQUESTED ON":
                    return {"width": "8%"}  
                case "STATUS":
                    return {"width": "11%"}  
                case "UPDATED AT":
                    return {"width": "11%"}  
                case "VIEW":
                    return {"width": "4%"}  
                default:
                    break;
            }
        }
        case "EDI":{
            switch (data) {
                case "LEAD":
                    return {"width": "5%"}  
                case "TYPE":
                    return {"width": "5%"}  
                case "PRTY":
                    return {"width": "5%"}  
                case "PRODUCT":
                    return {"width": "5%"}  
                case "CHANNEL":
                    return {"width": "5%"}  
                case "FORMAT":
                    return {"width": "5%"}  
                case "PLATFORM":
                    return {"width": "5%"}  
                case "CARRIER":
                    return {"width": "5%"}  
                case "TITLE":
                    return {"width": "5%"}  
                case "TAGS":
                    return {"width": "1%"}  
                case "REGION":
                    return {"width": "1%"}  
                case "STATUS":
                    return {"width": "1%"}  
                case "MILESTONE":
                    return {"width": "1%"}  
                case "UPDATED":
                    return {"width": "1%"}  
                case "VIEW":
                    return {"width": "1%"}  
                default:
                    break;
            }
        }
        case "Partner":{
            switch (data) {
                // case "NAME":
                //     return {"width": "10%"}  
                // case "PARTNER TYPE":
                //     return {"width": "10%"}  
                // case "CATEGORY":
                //     return {"width": "10%"}  
                // case "PARTNER CODE":
                //     return {"width": "10%"}  
                // case "UO CODE":
                //     return {"width": "10%"}  
                // case "SEGMENT":
                //     return {"width": "10%"}  
                // case "GA":
                //     return {"width": "5%"}  
                // case "SA":
                //     return {"width": "10%"}  
                // case "ACTIVE":
                //     return {"width": "10%"}  
                // default:
                //     return {"width": "10%"}
                    
                case "NAME":
                    return {"width": "16%"} 
                case "PARTNER TYPE":
                    return {"width": "10%"} 
                case "CATEGORY":
                    return {"width": "10%"} 
                case "PARTNER CODE":
                    return {"width": "10%"} 
                case "UO CODE":
                    return {"width": "10%"} 
                case "SEGMENT":
                    return {"width": "10%"} 
                case "GA":
                    return {"width": "6%"} 
                case "SA":
                    return {"width": "6%"} 
                case "ACTIVE":
                    return {"width": "6%"} 
                default:
                    return {"width": "7%"} 
            }
        }
        case "Enrichment_Platform_Products":{
            switch (data) {
                case "NAME":
                    return {"width": "20%"} 
                case "AP CODE": 
                    return {"width": "15%"} 
                case "EMAIL":
                    return {"width": "15%"} 
                case "STATUS":
                    return {"width": "10%"} 
                case "":
                    return {"width": "5%"} 
            }
        }
        
       }
    }