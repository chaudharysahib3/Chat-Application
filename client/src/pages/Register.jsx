import {useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";
import { toast } from "react-hot-toast";

const Register=()=>{
    const [data,setData]=useState({
        email:"", firstName:"", lastName:"", password:""
    });

    const handleChange=(e)=>{
        setData({...data, [e.target.name]: e.target.value})
    };

    const handleSubmit=async(e)=>{
        e.preventdefault();

        try {
          const url="/api/user/register";
          const {data:res} = await axios.post(url, data);
          console.log(res.message);
          toast.success(res.message);
        } catch (error){
           if (
        error.response &&
        error.response.status >= 300 &&
        error.response.status <= 500
      ) {
        toast.error(error.response.data.message);
      }
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                <label>Your email</label>
                <input
                  onChange={handleChange}
                  value={data.email}
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                />
              </div>
              <div>
                <label>Your email</label>
                <input
                  onChange={handleChange}
                  value={data.email}
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                />
              </div>
               <div>
                <label>Password</label>
                <input
                  onChange={handleChange}
                  value={data.password}
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  required
                />
              </div>
                <div>
                <input type="checkbox" required />
                <label>
                  I accept the <a href="#">Terms and Conditions</a>
                </label>
              </div>
               <button type="submit">Create an account</button>

              <p>
                Already have an account?{" "}
                <Link to="/login">Login here</Link>
              </p>
            </form>
        </div>
    );
};

export default Register;