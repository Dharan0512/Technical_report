import React,{useEffect, useState} from 'react'
import { ReactDOM } from 'react'
import { Form }from "react-bootstrap"
import "../../assets/css/Home/login.css"
import { useLoginContext } from '../../context/loginContext/loginContext'


const Login = () => {

  const [values, setValues] = useState({username: "",password: ""});
  const [email, setEmail] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(true);

  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const {loginUser, handleChange, alertText,showAlert} = useLoginContext() 
  
  const errors = {
     uname: "invalid username",
     pass: "invalid password"
   };

  const handleChanges = (e) => {
       if(e.target.name === "username"){
        const inputEmail =  e.target.value;
        // handleChange({name: e.target.name, value: e.target.value})
        setEmail(inputEmail);
        console.log("email",email,inputEmail)
        setIsValidEmail(/^[\w\.-]+@[\w\.-]+\.\w+$/.test(inputEmail));
        setValues({ ...values, [e.target.name]: inputEmail });
      }else if(e.target.name === "password"){
        setValues({ ...values, [e.target.name]: e.target.value });
      }
  };

  const handleSubmit = (e)=>{
        console.log("e",e)
        e.preventDefault() 
        setLoading(true)
        //  loginUser(values)
        console.log("isValidEmail",isValidEmail)
        if(isValidEmail){
          loginUser(values);
        }else{
          console.log("Invalid email format")
        }
  } 

  const renderErrorMessage = (name)=>{
    name === errorMessages.name && (
        <div className='error'>{errorMessages.message}</div>
    )
   }

  const renderForm = (
    <div className='form'>
        <Form onSubmit={handleSubmit}>
            <div className='input-container'>
                <label htmlFor='emailaddress'>Email address</label>
                <input type="text" name='username' placeholder='enter email' onChange={handleChanges} value={values.username} required/>
                {renderErrorMessage("uname")}
            </div>
            <div className='input-container'>
                <label htmlFor="password" >Password</label>
                <input type="password" name='password' placeholder='enter password' onChange={handleChanges} value={values.password} required/>
                {renderErrorMessage("pass")}
            </div>
            <div className='button-container'>
                <button type='submit'>Sign In</button>
            </div>
        </Form>
    </div>
  )

  const formSuccess = (
    <div>
      Welcome...
    </div>
  )

  // useEffect(()=>{
  //   if (showAlert && alertText === 'User Logged in Successfully') {
  //       setIsSubmitted(true);
  //     }
  // },[alertText,showAlert])

  return (
    <>
    <div className="app">
      <div className="login-form">
        <div className="title">Login to your account</div>
        {isSubmitted ? formSuccess : renderForm}
      </div>
    </div>
    </>
  )
}



export default Login