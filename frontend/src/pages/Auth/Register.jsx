import { useState } from "react";
import axios from "../../api/axiosInstance";

export default function Register(){
  const [form,setForm] = useState({name:"",email:"",password:"",role:"athlete"});

  const register = async ()=>{
    await axios.post("/auth/register", form);
    alert("Registered Successfully");
  };

  return(
    <div className="auth-container">
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
      <input type="password" placeholder="Password" 
             onChange={(e)=>setForm({...form,password:e.target.value})}/>

      <select onChange={(e)=>setForm({...form,role:e.target.value})}>
        <option value="athlete">Athlete</option>
        <option value="coach">Coach</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={register}>Register</button>
    </div>
  );
}
