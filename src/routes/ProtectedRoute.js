import React,{useState,useEffect} from 'react'
import {Routes, Route,useNavigate, Outlet } from 'react-router-dom';
import {permissions} from './Roles';
import { useLoginContext } from '../context/loginContext/loginContext';
import { getLocalStorageItems } from '../components/Common/utils';
// Assume you have a function getCurrentUserRole() that returns the current user's role
// and a roles object as defined in the previous example

export const ProtectedRoute = ({requiredRoles,children,perms}) => {
//   const currentUserRole = getCurrentUserRole();
  // const {permissions,userId,isLoading} = useLoginContext()
  const navigate = useNavigate()
  const isAuth = localStorage.getItem("auth");
  // const userDetails = getLocalStorageItems("userDetails")
  const userDetails = localStorage.getItem("userDetails")


  console.log("isAuthorized",isAuth,userDetails)

 
  // if the isAuth and userDetails is not found navigate to login
  if ((isAuth !== "Active" && isAuth === null) || userDetails === null) {
    return navigate('/v2/login');
  }
  return children

};

