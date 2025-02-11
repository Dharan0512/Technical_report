import React,{useEffect} from 'react'
import { toast } from 'react-toastify'

const AUTOCLOSE = 3000;
const notify = (message, type = null) => {
  if (type === "red") {
    toast.error(message, { theme: "colored", autoClose: AUTOCLOSE });
  } else {
    toast.success(message, { theme: "colored", autoClose: AUTOCLOSE });
  }
};
const OnboardingReports = () => {

    
  return (
    <div>OnboardingReports</div>
  )
}

export default OnboardingReports