import React, { useEffect } from "react";
import { useAppContext } from "../../context/appContext";
import { Store } from 'react-notifications-component'
import { useRoadmapContext } from "../../context/roadmapContext/roadmapContext";
import { duration } from "moment";
import "react-notifications-component/dist/theme.css";


export const Alert = (type="info", title, message, duration)=>{
  
  const validTypes = ['success', 'danger', 'info', 'default', 'warning'];

  if (!validTypes.includes(type)) {
    console.error(`Invalid notification type: ${type}`);
    return;
  }
  Store.addNotification({
    title: title,
    message: message,
    type: type, // 'success', 'danger', 'info', 'default', 'warning'
    container: "top-right", // 'top-left', 'top-right', 'bottom-left', 'bottom-right'
    insert:"top",
    animationIn: ["animate_animated", "animate_fadeIn"],
    animationOut: ["animate_animated", "animate_fadeOut"],
    dismiss: {
      duration: duration,
      onScreen: false,
      showIcon: true,
    },
    width: 350
    // content: () => (
    //   <NotificationBar
    //     title="Title"
    //     message="Notification Message"
    //     type="info"
    //   />
    // ),
  });
}
export const InfoAlert = (title, message, duration = 2000) => {
    return Alert("info", title, message, duration);
};

export const SuccessAlert = (title, message, duration = 2000) => {
    return Alert("success", title, message, duration);
};

export const WarningAlert = (title, message, duration = 2000) => {
    return Alert("warning", title, message, duration);
};

export const ErrorAlert = (title, message, duration = 2000) => {
    return Alert("danger", title, message, duration);
};

// export const NewAlert = ()=>{
//   const {alertType, alertText} = useRoadmapContext()
//   // return <div className={`alert alert-${alertType}`}>{alertText}</div>;
//   const duration = 2000
//   return Alert(alertType,"Message",alertText,duration)
// }

export const CustomAlert = ({alertType,alertMessage,alertText,alertDuration})=>{
  console.log("custom Alert logs")
  return Alert(alertType,alertMessage,alertText,alertDuration);
}