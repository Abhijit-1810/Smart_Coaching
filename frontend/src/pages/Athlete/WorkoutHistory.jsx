import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function WorkoutHistory(){
  const [logs, setLogs] = useState([]);

  const fetchLogs = async ()=>{
    const athleteId = localStorage.getItem("userId");
    const res = await axios.get(`/workout-log/${athleteId}`);
    setLogs(res.data);
  };

  useEffect(()=>{ fetchLogs(); },[]);

  return(
    <div style={{padding:"30px"}}>
      <h2>📊 Workout History</h2>

      <table border="1" cellPadding="10" style={{width:"100%",marginTop:"20px"}}>
        <thead>
          <tr>
            <th>Training Plan</th>
            <th>Performance Notes</th>
            <th>Coach Feedback</th>
            <th>Fatigue</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {logs.map(log=>(
            <tr key={log._id}>
              <td>{log.planId?.title}</td>
              <td>{log.performance}</td>
              <td>{log.feedback}</td>
              <td>{log.fatigueLevel}/10</td>
              <td>{new Date(log.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {logs.length === 0 && <p>No workout logs submitted yet 🕒</p>}
    </div>
  );
}
