export function handleHeaderWidth(data, tableType) {
  switch (tableType) {
    case "ONBOARD_EXISTING_PRD":
      switch (data) {
        case "REQ":
          return { width: "5%" };
        case "API":
          return { width: "13%" };
        case "LEAD":
          return { width: "9%" };
        case "PROJECT":
          return { width: "6%" };
        case "OFFER":
          return { width: "11%" };
        case "STATUS":
          return { width: "16%" };
        case "MESSAGE":
          return { width: "8%" };
        case "GROUPING":
          return { width: "8%" };
        case "SCOPE":
          return { width: "8%" };
        case "NOTIFY":
          return { width: "8%" };
        case " ":
          return { width: "8%" };
        default:
          return { width: "9%" };
      }
    case "ONBOARD_EXISTING_UAT":
      switch (data) {
        case "REQ":
          return { width: "5%" };
        case "API":
          return { width: "13%" };
        case "LEAD":
          return { width: "9%" };
        case "PROJECT":
          return { width: "5%" };
        case "OFFER":
          return { width: "11%" };
        case "STATUS":
          return { width: "16%" };
        case "MESSAGE":
          return { width: "8%" };
        case "GROUPING":
          return { width: "8%" };
        case "SCOPE":
          return { width: "8%" };
        case "NOTIFY":
          return { width: "8%" };
        case "UAT":
          return { width: "8%" };
        default:
          return { width: "8%" };
      }
    case "ENRICHMENT":
      switch (data) {
        // enrichment
        case "ID":
          return { width: "5%" };
        case "LEAD":
          return { width: "5%" };
        case "PARTNER NAME":
          return { width: "16%" };
        case "PLATFORM NAME":
          return { width: "16%" };
        case "LOA SCOPE":
          return { width: "8%" };
        case "STATUS":
          return { width: "10%" };
        case "LOA DATE":
          return { width: "10%" };
        case "UPDATED AT":
          return { width: "10%" };
        case "NOTIFIED":
          return { width: "6%" };
        case "VIEW":
          return { width: "5%" };
        default:
          return "";
      }
    case "ONBOARDING":
      switch (data) {
        case "ID":
          return { width: "10%" };
        case "CRM ID":
          return { width: "10%" };
        case "PARTNER":
          return { width: "15%" };
        case "TYPE":
          return { width: "10%" };
        case "COUNTRY":
          return { width: "10%" };
        case "ECOMMERCE RO":
          return { width: "10%" };
        case "REQUESTED ON":
          return { width: "10%" };
        case "STATUS":
          return { width: "10%" };
        case "UPDATED":
          return { width: "10%" };
        case "":
          return { width: "4%" };
        default:
          return "";
      }

    case "PARTNERS":
      switch (data) {
        // partner
        case "NAME":
          return { width: "16%" };
        case "PARTNER TYPE":
          return { width: "10%" };
        case "CATEGORY":
          return { width: "10%" };
        case "PARTNER CODE":
          return { width: "10%" };
        case "UO CODE":
          return { width: "10%" };
        case "LOF":
          return { width: "10%" };
        case "SEGMENT":
          return { width: "10%" };
        case "GA":
          return { width: "6%" };
        case "SA":
          return { width: "6%" };
        case "ACTIVE":
          return { width: "6%" };
        case " ":
          return { width: "7%" };
        default:
          return { width: "7%" };
      }
    case "DASHBOARD":
      switch (data) {
        case "LEAD":
          return { width: "6.25%" };
        case "TYPE":
          return { width: "6.25%" };
        case "PRTY":
          return { width: "6.25%" };
        case "PRODUCT":
          return { width: "6.25%" };
        case "CHANNEL":
          return { width: "6.25%" };
        case "FORMAT":
          return { width: "6.25%" };
        case "PLATFORM":
          return { width: "6.25%" };
        case "CARRIER":
          return { width: "6.25%" };
        case "PARTNER":
          return { width: "6.25%" };
        case "TITLE":
          return { width: "6.25%" };
        case "TAGS":
          return { width: "6.25%" };
        case "REGION":
          return { width: "6.25%" };
        case "STATUS":
          return { width: "6.25%" };
        case "MILESTONE":
          return { width: "6.25%" };
        case "UPDATED":
          return { width: "6.25%" };
        case "VIEW":
          return { width: "6.25%" };
        default:
          return { zindex: "0", width: "6.25%" };
      }
    case "Enrichment":
      switch (data) {
        case "ID":
          return { width: "5%" };
        case "LEAD":
          return { width: "8%" };
        case "PARTNER NAME":
          return { width: "16%" };
        case "PLATFORM NAME":
          return { width: "16%" };
        case "LOA SCOPE":
          return { width: "10%" };
        case "STATUS":
          return { width: "8%" };
        case "LOA DATE":
          return { width: "11%" };
        case "UPDATED AT":
          return { width: "11%" };
        case "NOTIFIED":
          return { width: "5%" };
        case "VIEW":
          return { width: "5%" };
        default:
          return { width: "12%" };
      }
    case "AUDIT":
      switch (data) {
        case "EVENT ID":
          return { width: "5%" };
        case "EVENT CATEGORY":
          return { width: "15%" };
        case "EVENT":
          return { width: "25%" };
        case "IP":
          return { width: "10%" };
        case "USER":
          return { width: "4%" };
        case "CREATED AT":
          return { width: "10%" };
        case "DATA":
          return { width: "25%" };
        case "ID":
          return { width: "5%" };
        case "SUBJECT":
          return { width: "10%" };
        case "EMAIL TO":
          return { width: "10%" };
        case "SENT":
          return { width: "5%" };
        case "UPDATED AT":
          return { width: "5%" };
        default:
          break;
      }
    case "COCKPIT_EQUIVALENTS":
      switch (data) {
        case "PARTNER":
          return { width: "20%" };
        case "AP CODE":
          return { width: "20%" };
        case "BP CODE":
          return { width: "20%" };
        case "CATEGORY":
          return { width: "20%" };
        case "STATUS":
          return { width: "15%" };
        case "":
          return { width: "1%" };
        default:
          return { width: "4%" };
      }
    case "Existing Grouping":
      switch (data) {
        case "":
          return { width: "2%" };
        case "PARTNER CODE":
          return { width: "10%" };
        case "NAME":
          return { width: "10%" };
        case "ADDRESS":
          return { width: "10%" };
        case "TOWN":
          return { width: "10%" };
        case "COUNTRY":
          return { width: "5%" };
        default:
          break;
      }
    case "Onboarding": {
      switch (data) {
        case "ID":
          return { width: "5%" };
        // case "CRMID":
        //     return {"width": "9%"}
        case "TYPE":
          return { width: "13%" };
        case "CHANNEL":
          return { width: "9%" };
        case "PARTNER":
          return { width: "19%" };
        case "COUNTRY":
          return { width: "11%" };
        case "RO":
          return { width: "7%" };
        case "REQUESTED ON":
          return { width: "8%" };
        case "STATUS":
          return { width: "11%" };
        case "UPDATED AT":
          return { width: "11%" };
        case "VIEW":
          return { width: "4%" };
        default:
          break;
      }
    }
    case "EDI": {
      switch (data) {
        case "LEAD":
          return { width: "5%" };
        case "TYPE":
          return { width: "5%" };
        case "PRTY":
          return { width: "5%" };
        case "PRODUCT":
          return { width: "5%" };
        case "CHANNEL":
          return { width: "5%" };
        case "FORMAT":
          return { width: "5%" };
        case "PLATFORM":
          return { width: "5%" };
        case "CARRIER":
          return { width: "5%" };
        case "TITLE":
          return { width: "5%" };
        case "TAGS":
          return { width: "1%" };
        case "REGION":
          return { width: "1%" };
        case "STATUS":
          return { width: "1%" };
        case "MILESTONE":
          return { width: "1%" };
        case "UPDATED":
          return { width: "1%" };
        case "VIEW":
          return { width: "1%" };
        default:
          break;
      }
    }
    case "Partner": {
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
          return { width: "16%" };
        case "PARTNER TYPE":
          return { width: "10%" };
        case "CATEGORY":
          return { width: "10%" };
        case "PARTNER CODE":
          return { width: "10%" };
        case "UO CODE":
          return { width: "10%" };
        case "SEGMENT":
          return { width: "10%" };
        case "GA":
          return { width: "6%" };
        case "SA":
          return { width: "6%" };
        case "ACTIVE":
          return { width: "6%" };
        default:
          return { width: "7%" };
      }
    }
    case "Enrichment_Platform_Products": {
      switch (data) {
        case "NAME":
          return { width: "20%" };
        case "AP CODE":
          return { width: "15%" };
        case "EMAIL":
          return { width: "15%" };
        case "STATUS":
          return { width: "10%" };
        case "":
          return { width: "5%" };
      }
    }
    case "Projects List Page": {
      switch (data) {
        case "ID":
          return { minWidth: "50px", width: "40px", maxWidth: "60px" };
        case "LEAD":
          return { minWidth: "50px", width: "40px", maxWidth: "60px" };
        case "CRM ID":
          return { minWidth: "50px", maxWidth: "80px" };
        case "TITLE":
          return { minWidth: "60px", width: "70px", maxWidth: "300px" };
        case "TYPE":
          return { minWidth: "80px", width: "40px", maxWidth: "120px" };
        case "PRIORITY":
          return { minWidth: "80px",width: "40px", maxWidth: "120px" };
        case "PRODUCT":
          return { minWidth: "100px", width: "60px",maxWidth: "200px" };
        case "CHANNEL":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "CHANNEL TYPE":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "FORMAT":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "PLATFORM":
          return { minWidth: "100px",width: "70px", maxWidth: "200px" };
        case "PARTNER":
          return { minWidth: "100px",width: "70px", maxWidth: "200px" };
        case "CATEGORY":
          return { minWidth: "100px",width: "50px", maxWidth: "200px" };
        case "SEGMENT":
          return { minWidth: "100px",width: "40px", maxWidth: "200px" };
        case "CARRIER":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "REGION":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "TAGS":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "EDI/API TRACK":
          return { minWidth: "100px",width: "40px", maxWidth: "200px" };
        case "STATUS":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "MILESTONE":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "TEAM":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "PARTNER TYPE":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "PARTNER CODE":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "UO CODE":
          return { minWidth: "100px", width: "50px", maxWidth: "200px" };
        case "SA":
          return { minWidth: "100px", width: "30px", maxWidth: "200px" };
        case "MILESTONE AT":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "WEATHER":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "UPDATED AT":
          return { minWidth: "100px", width: "40px", maxWidth: "200px" };
        case "VIEW":
          return { minWidth: "40px", width: "10px",maxWidth: "2%" };
        default:
          return { minWidth: "40px", maxWidth: "60px",width:"60px" };
      }
    }
    case "Onboarding Product Setup List Page": {
      switch (data) {
        case "id":
          return { minWidth: "50px", width: "40px", maxWidth: "60px" };
        case "api Id":
          return { minWidth: "150px", width: "120px", maxWidth: "200px" };
        case "name":
          return { minWidth: "150px", width: "100px", maxWidth: "200px" };
        case "product Id":
          return { minWidth: "50px", width: "60px", maxWidth: "80px" };
        case "setup":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "scope":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "project":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "uat":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "project Lead":
          return { minWidth: "100px", width: "80px", maxWidth: "120px" };
        case "version":
          return { minWidth: "50px", width: "50px", maxWidth: "60px" }
        case "package":
          return { minWidth: "100px", width: "60px", maxWidth: "100px" };
        case " ":
          return { minWidth: "30px", width: "50px",maxWidth: "50px" }
      }

    }
    case "Onboarding Message Setup List Page": {
       switch (data) {
        case "id":
          return { minWidth: "50px", width: "40px", maxWidth: "60px" };
        case "Channel":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "Product":
          return { minWidth: "150px", width: "100px", maxWidth: "200px" };
        case "Application":
          return { minWidth: "50px", width: "60px", maxWidth: "80px" };
        case "Direction":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "Message":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "Group Code":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "Group Description":
          return { minWidth: "100px", width: "80px", maxWidth: "150px" };
        case "EINV Sending Mode":
          return { minWidth: "100px", width: "80px", maxWidth: "120px" };
        case "Carrier":
          return { minWidth: "100px", width: "80px", maxWidth: "120px" };
        case " ":
          return { minWidth: "30px", width: "50px",maxWidth: "50px" }
      }
    }

  }
}
