import { useNavigate } from "react-router-dom";

const RemoveUserFromLocalStorage = () => {
    const navigater = useNavigate();
    localStorage.removeItem("auth");
    localStorage.removeItem("userDetails");
    console.log("navi",navigater)
    navigater("/login")
};

const generateToken = ()=>{

}

export {RemoveUserFromLocalStorage}