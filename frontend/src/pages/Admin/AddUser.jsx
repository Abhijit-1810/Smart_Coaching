import { useState } from "react";
import axios from "../../api/axiosInstance";

export default function AddUser(){

  const [form, setForm] = useState({
    name:"", email:"", password:"", role:"coach"
  });

  const handleSubmit = async () => {
    await axios.post("/auth/register", form);
    alert("User created successfully!");
    setForm({name:"",email:"",password:"",role:"coach"});
  };

  return (
    <div style={{padding:"30px"}}>
      <h2>➕ Add New User</h2>

      <input placeholder="Full Name" value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})} /><br/><br/>
      
      <input placeholder="Email" value={form.email}
        onChange={(e)=>setForm({...form,email:e.target.value})} /><br/><br/>

      <input placeholder="Password" type="password" value={form.password}
        onChange={(e)=>setForm({...form,password:e.target.value})} /><br/><br/>

      <select value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})}>
        <option value="coach">Coach</option>
        <option value="athlete">Athlete</option>
        <option value="admin">Admin</option>
      </select><br/><br/>

      <button style={{background:"green",color:"#fff"}} onClick={handleSubmit}>
        Create User
      </button>
    </div>
  );
}
