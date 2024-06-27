import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'

const NewOnboardingForm = ({onClose}) => {

  const navigate = useNavigate();
  const [stepCount, setStepCount] = useState(0);
  

  return (
    <div>NewOnboardingForm</div>
  )
}

export default NewOnboardingForm