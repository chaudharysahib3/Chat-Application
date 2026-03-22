import {useState, useEffect} from "react";
import axios from "axios";
import{Link, useNavigate} from "react-router-dom";
import {toast} from "react-hot-toast";
import {useAuth} from "../context/authContext";

const Login =()=>{
    const [data, setData]=useState({email:"", password:""});

    const navigate=useNavigate();
    const {isAuthenticated, setAuthenticated}=useAuth;

    const handleChange=(e)=>{
        setData({...data, [e.targt.name]: e.target.value});
    };

    useEffect(()=>{
       if(isAuthenticated) {
        navigate('/');
       }
    },[isAuthenticated]);

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const url="/api/user/login";
            const response=await axios.post(url, data,{
                withCredentials:true,
            });

            if(response.status===200){
                toast.success(response.data.message);
                setAuthenticated(true);
            }
        }catch(error) {
           if (
        error.response &&
        error.response.status >= 400 &&
        error.response.status <= 500
      ) {
        toast.error(error.response.data.message);
      }
        }
    }
    return(
        <section>
            <h1>Sign into the account</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Your Email</label>
                    <input type="email"
                    name="email"
                    value={data.email}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <input type="password"
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <input type="checkbox" required/>
                    <label>Remember me</label>
                </div>

                <button type="submit">Sign in</button>

                <p>
                   Don’t have an account yet? <Link to="/register">Sign up</Link>
                </p>
            </form>
        </section>
    );
};
export default Login;