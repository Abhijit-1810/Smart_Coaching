import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function AthletePlans() {
  const [plans, setPlans] = useState([]);

  const loadPlans = async ()=>{
    try{
      const res = await axios.get("/plans"); // returns all plans
      const role = localStorage.getItem("role");
      const id = localStorage.getItem("userId");

      // Filter only plans where athleteId matches logged athlete
      const filtered = res.data.filter(p => p.athleteId?._id === id);
      setPlans(filtered);

    }catch(e){
      alert("Unable to fetch plans");
    }
  };

  useEffect(()=>{ loadPlans(); },[]);

  return (
    <div style={{padding:"30px"}}>
      <h2>📅 My Training Plans</h2>

      <table border="1" cellPadding="10" style={{width:"100%",marginTop:"20px"}}>
        <thead>
          <tr>
            <th>Plan Title</th>
            <th>Workouts Assigned</th>
            <th>Coach</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {plans.map(p=>(
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>{p.workouts.length} Workouts</td>
              <td>{p.coachId?.name}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {plans.length===0 && <p>No Plans Assigned Yet 🕒</p>}
    </div>
  );
}
