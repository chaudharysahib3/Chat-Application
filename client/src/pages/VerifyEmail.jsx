import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/authContext";

const VerifyEmail=()=>{
    const {id, token}=useParams();
    const [loading, setLoading]=useState(false);
    const {isAuthenticated, checkAuth}=useAuth();
    const navigate=useNavigate();

    useEffect(()=> {
    checkAuth();
    if(isAuthenticated){
        navigate("/");
    }
    },[]);

    useEffect(()=>{
        const fetchData=async ()=>{
          try{
              setLoading(true);
              const response=await axios.get(`/api/user/${id}/verify/${token}`);
              toast.success(response.data.message);
          } catch (error){
             toast.error(error.response?.data?.message || "Verification failed");
          } finally{
            setLoading(false);
          }
        };
        fetchData();
    },[id, token])
    return(
        <div>
            {loading && <p>Loading...</p>}
            {!loading && <p>Verification Completed</p>}
            {!loading && !isAuthenticated && (
                <Link to="/login">Login</Link>
            )}
        </div>
    );
};

export default VerifyEmail;