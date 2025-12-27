import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import Layout from "../../components/Layout";
import { Button, Card, CardContent, Typography } from "@mui/material";

export default function CoachLogs() {
  const [logs, setLogs] = useState([]);

  const loadLogs = async ()=>{
    const res = await axios.get("/workout-log/coach/all");
    setLogs(res.data);
  };

  useEffect(()=>{ loadLogs(); },[]);

  return (
    <Layout role="coach">
      <h2>📄 Athlete Workout Logs</h2>
      <p>Track athlete performance and give feedback</p><br/>

      {logs.map((log)=>(
        <Card key={log._id} sx={{marginBottom:"20px"}}>
          <CardContent>
            <Typography variant="h6">{log.athleteId?.name}</Typography>
            <Typography>Plan: {log.planId?.title}</Typography>
            <Typography>Performance: {log.performance}</Typography>
            <Typography>Fatigue: {log.fatigueLevel}/10</Typography>
            <Typography>Date: {new Date(log.createdAt).toLocaleDateString()}</Typography>

            <Button 
              variant="contained"
              sx={{marginTop:"10px"}}
              onClick={()=>alert("Feedback feature below 😄")}
            >
              Give Feedback
            </Button>
          </CardContent>
        </Card>
      ))}

      {logs.length===0 && <p>No logs received yet 🕒</p>}
    </Layout>
  );
}
