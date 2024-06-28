import React,{useEffect, useState} from 'react'
import { Button, Form, Row, Spinner }from "react-bootstrap"
import { IconInfoCircleFilled, IconAlertOctagonFilled, IconAlertTriangleFilled, IconCheckCircleFilled, IconXCircleFilled, IconAlertCircleFilled, IconCircleCheckFilled } from '@tabler/icons-react'
import {Link,useNavigate} from "react-router-dom"
import {toast} from 'react-toastify'
import { useEmailValidator } from '../../utils/validators/index';
import "../../assets/css/Home/login.css"
import { useLoginContext } from '../../context/loginContext/loginContext'
import useIdleTimeout from '../../CustomHooks/useIdleTimeout'
const AUTOCLOSE = 3000;
const notifyError = (str)=>{toast.error(str,{position: "top-center",theme:"colored",autoClose: AUTOCLOSE})}
const Login = () => {

  const [values, setValues] = useState({username: "",password: ""});
  const { isValid } = useEmailValidator(values.username);
  const [email, setEmail] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isValidSubmit, setLoading] = useState(false);
  const [information, setInformation] = useState({
    blue: ["blue", <IconInfoCircleFilled />, "info message", "null"],
    red: ["red", <IconAlertOctagonFilled />, "error message", "is-invalid"],
    yellow: [
      "orange",
      <IconAlertTriangleFilled />,
      "warning message",
      "is-warning",
    ],
    green: ["green", <IconCircleCheckFilled />, "valid message", "null"],
  });

  const {loginUser, isLoading, handleChange, alertText,showAlert,isLogedIn, logoutUser, userDetails} = useLoginContext() 
  let navigate = useNavigate();
  const errors = {
     uname: "invalid username",
     pass: "invalid password"
   };

  const handleChanges = (e) => {
       if(e.target.name === "username"){
        const inputEmail =  e.target.value;
        // handleChange({name: e.target.name, value: e.target.value})
        setEmail(inputEmail);
        
        setValues({ ...values, [e.target.name]: inputEmail });
      }else if(e.target.name === "password"){
        setValues({ ...values, [e.target.name]: e.target.value });
      }
    };

  const renderErrorMessage = (name) => {
    return name === errors[name] && (
      <div className='error'>{errors[name]}</div>
    );
  };

  const handleSubmit = async (e)=>{
        e.preventDefault() 
        setLoading(true)
        setIsSubmitted(true)
        // loginUser(values)
        console.log("isValidEmail",isValidEmail,"isValidCheck",isValid)
        if(isValid){
          loginUser(values);
        }else{
          console.log("Invalid email format")
        }
  } 


  const renderForm = (
    <div className='form'>
        <Form onSubmit={handleSubmit}>
            <div className='input-container'>
                <label htmlFor='emailaddress'>Email address</label>
                <input className='form-control' type="text" name='username' placeholder='enter email' onChange={handleChanges} value={values.username} required/>
                {renderErrorMessage("uname")}
                {/* {emailError && <div className='error'>{emailError}</div>} */}
                {/* {emailError === "Invalid email format." && <div>{emailError}</div>} */}
                  {(!isValid && !isLogedIn && isSubmitted) && <div className='error'>Invalid email format.{isLogedIn ?"true":"false"}</div>}
                  {/* {!isLogedIn&& <div className='error'>Invalid email format.{isLogedIn?"true":"false"}</div>} */}
            </div>
            <div className='input-container'>
                <label htmlFor="password" >Password</label>
                <input className='form-control' type="password" name='password' placeholder='enter password' onChange={handleChanges} value={values.password} required />
                {renderErrorMessage("pass")}
            </div>
            {/* <div className='button-container'>
                <button type='submit'>Sign In<span className='loader'></span></button>
            </div> */}
             <div className="d-flex justify-content-center">
                  <Button
                    type="submit"
                    // onClick={downloadExcel}
                    className="mt-4"
                  >
                    <span className="px-2">
                      Login
                    </span>
                        {isLoading ? <Spinner animation="border" /> : null}
                  </Button>
                </div>
        </Form>
    </div>
  )


  useEffect(()=>{
    console.log("login useEffect is working",showAlert,isLogedIn)
    if (showAlert && isLogedIn) {
        setIsSubmitted(true);
        // notify("User Login Successfully");
        localStorage.setItem("auth","Active")
        localStorage.setItem("userDetails",JSON.stringify(userDetails))
      }
      if(showAlert && !isLogedIn){
        console.log("login alertText",alertText)
        // notify(alertText);
        notifyError(alertText)
      }
      // if(alertText === "Invalid email format."){
      //   setEmailError(alertText)
      //   notifyError(alertText)
      // }
  },[alertText,showAlert])

  return (
    <>
    <div className="app">
      <div className="login-form">
        <Row className='px-5'>
          <div className="title">Login to your account</div>
        </Row>
        {isSubmitted && isValid && isLogedIn ?  navigate("/v2/dashboard") : renderForm}
      </div>
    </div>
    </>
  )
}



export default Login