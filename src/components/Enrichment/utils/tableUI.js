 import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
 
 const handleLeads = (data,zindex) => {
    return data.map((char, index) => {
      if (data.length >= 2) {
        if (index <= 1) {
          return (
            <>
              <span className="avatar avatar-sm round icon-eye" style={{zIndex:zindex}}>
                {`${char[0][0]}...`}
              </span>
            </>
          );
        }
      } else {
        return (
          <>
            <span className="avatar avatar-sm round icon-eye"  style={{zIndex:zindex}}>
              {`${char[0][0]}`}
            </span>
          </>
        );
      }
    });
  };

const handleStatus = (data)=>{
   switch(data){
      case "To be Started":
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
            <span class="status status-yellow"><small>{data}</small></span>
          </>
        )
        break;
      case "In-Progress":
        return(
          <>
            <span class="status status-yellow"><small>{data}</small></span>
          </>
        )
        break;
      case "Completed":
        return(
          <>
            <span class="status status-green"><small>{data}</small></span>
          </>
        )
        break;
      case "Cancelled":
        return(
          <>
            <span class="status status-red"><small>{data}</small></span>
          </>
        )
        break;
      case "No setup Required":
        return(
          <>
            <span class="status status-yellow"><small>{data}</small></span>
          </>
        )
        break;
      case "No setup Required":
        return(
          <>
            <span class="status status-yellow"><small>{data}</small></span>
          </>
        )
        break;
      case "Go Live":
        return(
          <>
            <span class="status status-green"><small>{data}</small></span>
          </>
        )
        break;
      case "Blocked":
        return(
          <>
            <span class="status status-orange"><small>{data}</small></span>
          </>
        )
        break;
      case "On-hold":
        return(
          <>
            <span class="status status-orange"><small>{data}</small></span>
          </>
        )
        break;
      default:
        return(<>{data}</>)
    }
}  



const handleReqIconStatus = ({status})=>{
  let icon;
  let color;

  switch (status) {
    case 'No setup Required':
    case 'Cancelled':
      icon = faCircleXmark;
      color = 'red';
      break;
    case 'New':
    case 'Blocked':
      icon = faCircleCheck;
      color = status === 'Blocked' ? 'rgb(214, 57, 57)' : 'rgb(32, 107, 196)';
      break;
    default:
      icon = faCircleCheck;
      color = status === 'Prod Setup In Progress' ? 'orange' : 'green';
      break;
  }

  return (
    <FontAwesomeIcon
      icon={icon}
      color={color}
      size="lg"
    />
  );
};





export {handleLeads,handleStatus,handleReqIconStatus}