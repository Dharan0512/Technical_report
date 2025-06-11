import React, { useEffect, useState, useRef } from "react";
import { Button, Form, Row, Spinner } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useEmailValidator } from "../../utils/validators/index";
// import "../../assets/css/Home/login.css"
import "../../assets/css/Home/xMasLogin.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useLoginContext } from "../../context/loginContext/loginContext";
import styled from "styled-components";
import { useDispatch,useSelector } from "react-redux";
import { loginUser,resetLoginState  } from "../../store/slices/loginSlice";

const AUTOCLOSE = 3000;
const notifyError = (str) => {
  toast.error(str, {
    position: "top-center",
    theme: "colored",
    autoClose: AUTOCLOSE,
  });
};
const Login = () => {
  const [values, setValues] = useState({ username: "", password: "" });
  const { isValid } = useEmailValidator(values.username);
  const isAuth = localStorage.getItem("auth");
  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isValidSubmit, setLoading] = useState(false);
  const idRef = useRef(null);
  const location = useLocation();

  // redux
  const dispatch = useDispatch();
  const loginStates = useSelector(state => state)
  // context api
  // const {
    // loginUser,
    // isLoading,
    // handleChange,
    // alertText,
    // showAlert
    // isLogedIn,
    // logoutUser,
    // userDetails,
  // } = useLoginContext();
  const {isLoading,showAlert,alertText,isLogedIn,userDetails
} = loginStates?.login;
  let navigate = useNavigate();
  const errors = {
    uname: "invalid username",
    pass: "invalid password",
  };

  const handleChanges = (e) => {
    if (e.target.name === "username") {
      const inputEmail = e.target.value;
      // handleChange({name: e.target.name, value: e.target.value})
      setEmail(inputEmail);

      setValues({ ...values, [e.target.name]: inputEmail });
    } else if (e.target.name === "password") {
      setValues({ ...values, [e.target.name]: e.target.value });
    }
  };

  const renderErrorMessage = (name) => {
    return name === errors[name] && <div className="error">{errors[name]}</div>;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setIsSubmitted(true);
    // loginUser(values)
    if (isValid) {
      // loginUser(values);
      // dispatch(loginUser(values))
      const resultAction = await dispatch(loginUser(values));

      // Only reset the state after success or error
      if (
        loginUser.fulfilled.match(resultAction) ||
        loginUser.rejected.match(resultAction)
      ) {
        setTimeout(() => {
          dispatch(resetLoginState());
        }, 3000);
      }
    } else {
      // console.log("Invalid email format")
    }
  };

  const renderForm = (
    <div className="form_container rounded bg-white">
      <Form onSubmit={handleSubmit}>
        <div className="input-container mt-6">
          <label htmlFor="emailaddress">Email address</label>
          <input
            className="form-control"
            type="text"
            name="username"
            placeholder="enter email"
            onChange={handleChanges}
            value={values.username}
            required
          />
          {renderErrorMessage("uname")}
          {/* {emailError && <div className='error'>{emailError}</div>} */}
          {/* {emailError === "Invalid email format." && <div>{emailError}</div>} */}
          {!isValid && !isLogedIn && isSubmitted && (
            <div className="error">
              Invalid email format.{isLogedIn ? "true" : "false"}
            </div>
          )}
          {/* {!isLogedIn&& <div className='error'>Invalid email format.{isLogedIn?"true":"false"}</div>} */}
        </div>
        <div className="input-container mt-3">
          <label htmlFor="password">Password</label>
          <input
            className="form-control"
            type="password"
            name="password"
            placeholder="enter password"
            onChange={handleChanges}
            value={values.password}
            required
          />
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
            <span className="px-2">Login</span>
            {isLoading ? <Spinner animation="border" /> : null}
          </Button>
        </div>
      </Form>
    </div>
  );

  const xMasRenderForm = (
    <div>
      <div className="wrappers">
        <div className="containers main">
          <div className="row">
            <div className="col-md-6 side-image">
              {/* <img src="images/white.png" alt="Side Image" /> */}
            </div>
            <div className="col-md-6 right">
              <div className="input-box">
                <header>Login</header>
                <Form onSubmit={handleSubmit}>
                  <div className="input-field">
                    <input
                      type="text"
                      className="input"
                      id="email"
                      ref={idRef}
                      name="username"
                      // placeholder="Enter email"
                      onChange={handleChanges}
                      value={values.username}
                      required
                      autoComplete="off"
                    />
                    <label
                      htmlFor="email"
                      className={values.username ? "open" : ""}
                    >
                      Email
                    </label>
                    {renderErrorMessage("uname")}
                    {!isValid && !isLogedIn && isSubmitted && (
                      <div className="error mt-1">
                        Invalid email format.{isLogedIn ? "true" : "false"}
                      </div>
                    )}
                  </div>
                  <div className="input-field">
                    <input
                      type="password"
                      className="input"
                      id="pass"
                      name="password"
                      // placeholder="Enter password"
                      onChange={handleChanges}
                      value={values.password}
                      required
                    />
                    <label
                      htmlFor="pass"
                      className={values.password ? "open" : ""}
                    >
                      Password
                    </label>
                    {renderErrorMessage("pass")}
                  </div>
                  <div className="input-field">
                    <Button
                      type="submit"
                      className={
                        !(values.username && values.password)
                          ? "before-submit"
                          : "submit"
                      }
                      variant={
                        values.username && values.password
                          ? "primary"
                          : "outline"
                      }
                    >
                      <span className="px-3">
                        <span>Login</span>
                        {isLoading ? (
                          <span className="px-1">
                            <Spinner
                              animation="border"
                              size="sm"
                              className="ms-0"
                            />{" "}
                          </span>
                        ) : (
                          <span className="px-1"></span>
                        )}
                      </span>
                    </Button>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const newRenderForm = (
    <div>
      <div className="wrappers">
        <div className="container main">
          <div className="row">
            <div className="col-md-6 side-image">
              {/* <img src="images/white.png" alt="Side Image" /> */}
            </div>
            <div className="col-md-6 right">
              <div className="input-box">
                <header>Login</header>
                <Form onSubmit={handleSubmit}>
                  <div className="input-field">
                    <input
                      type="text"
                      className="input"
                      id="email"
                      ref={idRef}
                      name="username"
                      // placeholder="Enter email"
                      onChange={handleChanges}
                      value={values.username}
                      required
                      autoComplete="off"
                    />
                    <label
                      htmlFor="email"
                      className={values.username ? "open" : ""}
                    >
                      Email
                    </label>
                    {renderErrorMessage("uname")}
                    {!isValid && !isLogedIn && isSubmitted && (
                      <div className="error">Invalid email format.</div>
                    )}
                  </div>
                  <div className="input-field">
                    <input
                      type="password"
                      className="input"
                      id="pass"
                      name="password"
                      // placeholder="Enter password"
                      onChange={handleChanges}
                      value={values.password}
                      required
                    />
                    <label
                      htmlFor="pass"
                      className={values.password ? "open" : ""}
                    >
                      Password
                    </label>
                    {renderErrorMessage("pass")}
                  </div>
                  <div className="input-field">
                    <Button
                      type="submit"
                      className={
                        !(values.username && values.password)
                          ? "before-submit"
                          : "submit"
                      }
                      variant={
                        values.username && values.password
                          ? "primary"
                          : "outline"
                      }
                    >
                      <span className="px-3">
                        <span>Login</span>
                        {isLoading ? (
                          <span className="px-1">
                            <Spinner
                              animation="border"
                              size="sm"
                              className="ms-0"
                            />{" "}
                          </span>
                        ) : (
                          <span className="px-1"></span>
                        )}
                      </span>
                    </Button>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const redirectLoginPath = () => {
    const storedRedirectPath = localStorage.getItem("redirectPath");
    // const redirect = new URLSearchParams(location.search).get("redirect");
    const finalRedirect = storedRedirectPath || "/v2/dashboard";
    // localStorage.removeItem("redirectPath");
    return isAuth === "Active" && navigate(finalRedirect, { replace: true });
  };

  useEffect(() => {
    if (showAlert && isLogedIn) {
      setIsSubmitted(true);
      // notify("User Login Successfully");
      localStorage.setItem("auth", "Active");
      localStorage.setItem("userDetails", JSON.stringify(userDetails));

      const storedRedirectPath = localStorage.getItem("redirectPath");
      const redirect = new URLSearchParams(location.search).get("redirect");
      const finalRedirect = storedRedirectPath || "/v2/dashboard";
      console.log("login redirect path", storedRedirectPath, redirect);
      isAuth === "Active" && navigate(finalRedirect, { replace: true });
      // localStorage.removeItem("redirectPath");
    }
    if (showAlert && !isLogedIn) {
      // notify(alertText);
      notifyError(alertText);
    }
    document.title = `Niya | CMA CGM Group`
  }, [alertText, showAlert,userDetails]);

  useEffect(() => {
    // Auto-focus the ID field if data exists
    if (values.username && idRef.current) {
      idRef.current.focus();
    }
  }, [values.username]);

  // isAuth === "Active" && navigate("/v2/dashboard")

  return (
    <>
      <Wrapper>
        <div className="app">
          {/* <div className="login-form" style={{marginTop:"8vh"}}> */}
          <div className="login-form">
            {isSubmitted && isValid && isLogedIn
              ? redirectLoginPath()
              : newRenderForm}
          </div>
        </div>
      </Wrapper>
    </>
  );
};

const Wrapper = styled.div`
  .input-field input:focus {
    outline: none;
    background-color: transparent;
    border-bottom: 1px solid #063294; /* Retain focus border */
  }

  .input-field input:focus ~ label {
    color: #063294; /* Optional: Change label color */
  }

  .input-field input:valid {
    border-bottom: 1px solid #063294;
    color: #063294; /* Optional: Adjust text color */
  }

  .app {
    font-family: "Roboto", sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;
    /* height: 100vh; */
    margin-top: 9vh;
    /* margin-left: 1rem; */
    /* background-color: #f8f9fd; */
  }
  .wrappers {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%; /* Ensure responsiveness */
  }
  .main {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .row {
    width: 900px;
    height: 480px;
    border-radius: 10px;
    margin-top: 25px;
    background: #fff;
    padding: 0px;
    box-shadow: 5px 5px 10px 1px rgba(0, 0, 0, 0.2);
    max-width: 100%; /* Make it responsive on smaller screens */
  }
  .text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .text p {
    color: #fff;
    font-size: 20px;
  }
  i {
    font-weight: 400;
    font-size: 15px;
  }
  .right {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }
  .input-box {
    width: 330px;
    box-sizing: border-box;
  }
  img {
    width: 35px;
    position: absolute;
    top: 30px;
    left: 30px;
  }
  .input-box header {
    font-weight: 700;
    text-align: center;
    margin-bottom: 45px;
  }
  .input-field {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 0 10px 0 10px;
  }
  .input {
    height: 45px;
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    outline: none;
    margin-bottom: 20px;
    color: #40414a;
  }
  .input-box .input-field label {
    position: absolute;
    top: 0px;
    left: 10px;
    pointer-events: none;
    transition: 0.5s;
  }
  .input-field input:focus ~ label {
    top: 0px;
    font-size: 13px;
  }
  .input-field input:valid ~ label {
    top: -10px;
    font-size: 13px;
    color: #5d5076;
  }
  .input-field .input:focus,
  .input-field .input:valid {
    border-bottom: 1px solid #743ae1;
  }
  .before-submit {
    border: none;
    outline: none;
    height: 45px;
    background: #ececec;
    border-radius: 5px;
    transition: 0.4s;
  }
  .submit {
    border: none;
    outline: none;
    height: 45px;
    // background: #ececec;
    border-radius: 5px;
    transition: 0.4s;
  }

  //  .submit:hover{
  //     background: rgba(37, 95, 156, 0.937);
  //     color: #fff;
  //  }

  span a {
    text-decoration: none;
    font-weight: 700;
    color: #000;
    transition: 0.5s;
  }
  span a:hover {
    text-decoration: underline;
    color: #000;
  }

  @media only screen and (max-width: 768px) {
    .side-image {
      border-radius: 10px 10px 0 0;
    }
    img {
      width: 35px;
      position: absolute;
      top: 20px;
      left: 47%;
    }
    .text {
      position: absolute;
      top: 70%;
      text-align: center;
    }
    .text p,
    i {
      font-size: 16px;
    }
    .row {
      max-width: 420px;
      width: 100%;
    }
  }
`;

const WrapperNew = styled.div`
  .input-field input:focus {
    outline: none;
    background-color: transparent;
    border-bottom: 1px solid #063294; /* Retain focus border */
  }

  .input-field input:focus ~ label {
    color: #063294; /* Optional: Change label color */
  }

  .input-field input:valid {
    border-bottom: 1px solid #063294;
    color: #063294; /* Optional: Adjust text color */
  }

  .app {
    font-family: "Roboto", sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;
    /* height: 100vh; */
    margin-top: 9vh;
    /* margin-left: 1rem; */
    /* background-color: #f8f9fd; */
  }
  .wrappers {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%; /* Ensure responsiveness */
  }
  .main {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .row {
    width: 900px;
    height: 550px;
    border-radius: 10px;
    background: #fff;
    padding: 0px;
    box-shadow: 5px 5px 10px 1px rgba(0, 0, 0, 0.2);
    max-width: 100%; /* Make it responsive on smaller screens */
  }
  .text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .text p {
    color: #fff;
    font-size: 20px;
  }
  i {
    font-weight: 400;
    font-size: 15px;
  }
  .right {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }
  .input-box {
    width: 330px;
    box-sizing: border-box;
  }
  img {
    width: 35px;
    position: absolute;
    top: 30px;
    left: 30px;
  }
  .input-box header {
    font-weight: 700;
    text-align: center;
    margin-bottom: 45px;
  }
  .input-field {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 0 10px 0 10px;
  }
  .input {
    height: 45px;
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    outline: none;
    margin-bottom: 20px;
    color: #40414a;
  }
  .input-box .input-field label {
    position: absolute;
    top: 10px;
    left: 10px;
    pointer-events: none;
    transition: 0.5s;
  }
  .input-field input:focus ~ label {
    top: -10px;
    font-size: 13px;
  }
  .input-field input:valid ~ label {
    top: -10px;
    font-size: 13px;
    color: #5d5076;
  }
  .input-field .input:focus,
  .input-field .input:valid {
    border-bottom: 1px solid #743ae1;
  }
  .before-submit {
    border: none;
    outline: none;
    height: 45px;
    background: #ececec;
    border-radius: 5px;
    transition: 0.4s;
  }
  .submit {
    border: none;
    outline: none;
    height: 45px;
    // background: #ececec;
    border-radius: 5px;
    transition: 0.4s;
  }

  //  .submit:hover{
  //     background: rgba(37, 95, 156, 0.937);
  //     color: #fff;
  //  }

  span a {
    text-decoration: none;
    font-weight: 700;
    color: #000;
    transition: 0.5s;
  }
  span a:hover {
    text-decoration: underline;
    color: #000;
  }

  @media only screen and (max-width: 768px) {
    .side-image {
      border-radius: 10px 10px 0 0;
    }
    img {
      width: 35px;
      position: absolute;
      top: 20px;
      left: 47%;
    }
    .text {
      position: absolute;
      top: 70%;
      text-align: center;
    }
    .text p,
    i {
      font-size: 16px;
    }
    .row {
      max-width: 420px;
      width: 100%;
    }
  }
`;

export default Login;
