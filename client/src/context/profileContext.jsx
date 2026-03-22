// import React, {useState, useEffect, createContext, useContext} from "react";
// import {useAuth} from "./authContext";
// import axios from "axios";

// const ProfileContext=createContext();

// export const ProfileProvider=({children})=>{
//     const {isAuthenticated}=useAuth();
//     const [userDetails, setUserDetails]=useState(null);

//     useEffect(()=>{
//         const fetchUserDetails=async()=>{
//             try{
//                 const response=await axios.get("/api/user/profile");
//                 setUserDetails(response.data);
//             } catch (error) {
//                 console.log("Error fetching user details in profile",error);
//             }
//         };
//         if (isAuthenticated){
//             fetchUserDetails();
//         }
//     }, [isAuthenticated]);
//     return (
//         <ProfileContext.Provider value={{ isAuthenticated, userDetails}}>
//             {children}
//         </ProfileContext.Provider>
//     )
// }

// export const useProfile=()=>{
//     return useContext(ProfileContext);
// }




import React, { useState, useEffect, createContext, useContext } from "react";
import { useAuth } from "./authContext";
import axios from "axios";

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.get("/api/user/profile");
        setUserDetails(response.data);
      } catch (error) {
        console.log("Error fetching user details:", error);
      }
    };

    if (isAuthenticated) {
      fetchUserDetails();
    }
  }, [isAuthenticated]);

  return (
    // <ProfileContext.Provider value={{ userDetails }}>
    //   {children}
    // </ProfileContext.Provider>
    <>
    {children}
    </>
  );
};

export const useProfile = () => {
  return useContext(ProfileContext);
};