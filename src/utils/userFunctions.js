import { useNavigate } from "react-router-dom";

const RemoveUserFromLocalStorage = () => {
    const navigater = useNavigate();
    localStorage.removeItem("auth");
    localStorage.removeItem("userDetails");
    navigater("/login")
};

export {RemoveUserFromLocalStorage}