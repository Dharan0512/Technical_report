import {useNavigate} from 'react-router-dom';
// Assume you have a function getCurrentUserRole() that returns the current user's role
// and a roles object as defined in the previous example

export const ProtectedRoute = ({requiredRoles,children,perms}) => {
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

