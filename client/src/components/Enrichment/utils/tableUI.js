 const handleLeads = (data) => {
  console.log("handleLeads",data)
    return data.map((char, index) => {
      if (data.length >= 2) {
        if (index <= 1) {
          return (
            <>
              <span className="avatar avatar-sm round icon-eye">
                {`${char[0][0]}...`}
              </span>
            </>
          );
        }
      } else {
        return (
          <>
            <span className="avatar avatar-sm round">
              {`${char[0][0]}`}
            </span>
          </>
        );
      }
    });
  };

const handleStatus = (data)=>{
  console.log("handleStatus",data)
   switch(data){
      case "New":
        return(
          <>
            <span class="status status-blue"><small>{data}</small></span>
          </>
        )
        break;
      case "Prod Setup In Progress":
        return(
          <>
            <span class="status status-yellow"><small>{data}</small></span>
          </>
        )
        break;
      case "In-progress":
        return(
          <>
            <span class="status status-yellow">{data}</span>
          </>
        )
        break;
      default:
        return(<>{data}</>)
    }
}  


export {handleLeads,handleStatus}