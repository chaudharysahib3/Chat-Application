// import Cookies from 'js-cookie';
// import React, {createContext, useState, useContext, useEffect} from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({children})=>{
//     const [isAuthenticated, setIsAuthenticated] = useState(false);
    
//     //Update authentication State
//     const setAuthenticated = (value) =>{
//         setIsAuthenticated(value);
//     };
//     //Check if auth token exists
//     const checkAuth=()=>{
//         const token=Cookies.get("authToken");
//         console.log("Checking authentication");
//         if(token) {
//           console.log("Token exists. Setting authenticated to true.");
//           setAuthenticated(true);
//         } else{
//           console.log("Token does not exist. Setting authenticated to false.");
//           setAuthenticated(false);
//         }
//     }

//     //Logout function
//     const logout=()=>{
//         Cookies.remove("authToken");
//         setAuthenticated(false);
//     }

//      useEffect(() => {
//      checkAuth();
//     }, []);

//     return (
//         <AuthContext.Provider value={{ isAuthenticated, setAuthenticated, checkAuth, logout}}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth=()=>{
//     return useContext(AuthContext);
// }


import React, { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setAuthenticated] = useState(false);

  const checkAuth = () => {
    const token = Cookies.get("authToken");
    setAuthenticated(!!token);
  };

  const logout = () => {
    Cookies.remove("authToken");
    setAuthenticated(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setAuthenticated, checkAuth, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};