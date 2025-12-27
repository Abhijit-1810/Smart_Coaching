import { useState, useContext } from "react";
import axios from "../../api/axiosInstance";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async ()=>{
    try{
      const res = await axios.post("/auth/login",{email,password});
      loginUser({token:res.data.token, role:res.data.role}); 

      if(res.data.role==="coach") navigate("/coach");
      else if(res.data.role==="admin") navigate("/admin");
      else navigate("/athlete");

    }catch(err){
      alert("Invalid Credentials",err);
    }
  };

  return(
    <div className="auth-container">
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
      <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
