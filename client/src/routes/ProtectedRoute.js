import React,{useState,useEffect} from 'react'
import {Routes, Route,useNavigate, Outlet } from 'react-router-dom';
import {permissions} from './Roles';
import { useLoginContext } from '../context/loginContext/loginContext';

// Assume you have a function getCurrentUserRole() that returns the current user's role
// and a roles object as defined in the previous example

export const ProtectedRoute = ({requiredRoles,children,perms}) => {
//   const currentUserRole = getCurrentUserRole();
  const {permissions,userId,isLoading} = useLoginContext()
  const [isAuthorized, setIsAuthorized] = useState(false);
  const navigate = useNavigate()

   useEffect(() => {
    if (!isLoading) {
      setIsAuthorized(requiredRoles.some(role => perms.includes(role)));
    }
  }, [isLoading]);
  // const currentUserRole = permissions;

  // Check if the current user's role is included in the requiredRoles
  // const isAuthorized = requiredRoles.includes(currentUserRole);
  // const isAuthorized =  permissions.some(role => requiredRoles.includes(role)) || userId;
  console.log("isAuthorized",isAuthorized,requiredRoles,permissions,userId)
  if (!isAuthorized) {
    return navigate('/login');
  }
    if (isLoading) {
    return <div>Loading...</div>;
  }
  
  return children
    // <Route>
      {/* <Outlet> */}
      {/* </Outlet> */}
    {/* </Route> */}
};

