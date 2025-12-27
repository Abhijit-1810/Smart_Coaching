import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip,
  BarChart, Bar, Legend, ResponsiveContainer
} from "recharts";

export default function ProgressCharts(){

  const [logs,setLogs] = useState([]);

  const loadLogs = async ()=>{
    const athleteId = localStorage.getItem("userId");
    const res = await axios.get(`/workout-log/${athleteId}`);

    // convert for chart format
    const formatted = res.data.map(l => ({
      date: new Date(l.createdAt).toLocaleDateString(),
      fatigue: l.fatigueLevel,
      performance: l.performance.length // simple score based on text size (or later numeric score)
    }));

    setLogs(formatted);
  }

  useEffect(()=>{ loadLogs(); },[]);

  return(
    <div style={{padding:"30px"}}>
      <h2>📊 Performance & Fatigue Analytics</h2>
      <p>Track improvement over time visually</p><br/>

      <h3>Fatigue Progress</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={logs}>
          <Line type="monotone" dataKey="fatigue" stroke="blue" strokeWidth={2}/>
          <CartesianGrid stroke="#ccc"/>
          <XAxis dataKey="date"/>
          <YAxis/>
          <Tooltip/>
        </LineChart>
      </ResponsiveContainer>

      <br/><br/>

      <h3>Performance Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={logs}>
          <Bar dataKey="performance"/>
          <CartesianGrid stroke="#ccc"/>
          <XAxis dataKey="date"/>
          <YAxis/>
          <Tooltip/>
          <Legend/>
        </BarChart>
      </ResponsiveContainer>

      {logs.length===0 && <p>No workout logs yet to display 📉</p>}
    </div>
  );
}
