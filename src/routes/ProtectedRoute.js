import { useEffect } from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
// Assume you have a function getCurrentUserRole() that returns the current user's role
// and a roles object as defined in the previous example

const ProtectedRouteOld = ({requiredRoles,children,perms}) => {
//   const currentUserRole = getCurrentUserRole();
  // const {permissions,userId,isLoading} = useLoginContext()
  const navigate = useNavigate()
  const isAuth = localStorage.getItem("auth");
  // const userDetails = getLocalStorageItems("userDetails")
  const userDetails = localStorage.getItem("userDetails")


 
  // if the isAuth and userDetails is not found navigate to login
  if ((isAuth !== "Active" && isAuth === null) || userDetails === null) {
    return navigate('/v2/login');
  }
  return children

};


export const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuth = localStorage.getItem("auth");
  const userDetails = localStorage.getItem("userDetails");

  useEffect(() => {
    // If not authenticated, save intended path and redirect to login
    if (isAuth !== "Active" || userDetails === null) {
      console.log("storage path in protected route",location.pathname);
      localStorage.setItem("redirectPath", location.pathname);
      navigate('/v2/login', { replace: true });
    }
  }, [isAuth, userDetails, location.pathname, navigate]);

  // If user is authenticated, allow access
  if (isAuth === "Active" && userDetails !== null) {
    return children;
  }

  // While redirecting, return null or loading
  return null;
};


