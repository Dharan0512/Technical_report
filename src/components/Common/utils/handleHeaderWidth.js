export function handleHeaderWidth(data,tableType){
    switch(tableType){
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
                    case "PARTNER CODE":
                        return {"width": "25%"}  
                    case "PARTNER NAME":
                        return {"width": "25%"}  
                    case "CATEGORY":
                        return {"width": "15%"}  
                    case "STATUS":
                        return {"width": "20%"}  
                    case "":
                        return {"width": "5%"}  
                    default:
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
       }
    }