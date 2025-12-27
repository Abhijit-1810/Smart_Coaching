import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import Layout from "../../components/Layout";
import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function AdminStats() {

  const [stats, setStats] = useState(null);

  const loadStats = async ()=>{
    const res = await axios.get("/admin/stats");
    setStats(res.data);
  }

  useEffect(()=>{ loadStats(); },[]);

  if(!stats) return <Layout role="admin"><h3>Loading...</h3></Layout>

  return (
    <Layout role="admin">
      <h2>📊 System Analytics Overview</h2>
      <p>Summary of platform usage & user activity</p><br/>

      <Grid container spacing={3}>

        <Grid item xs={12} md={4}>
          <Card><CardContent>
            <Typography variant="h5">Users</Typography>
            <Typography variant="h4">{stats.totalUsers}</Typography>
          </CardContent></Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card><CardContent>
            <Typography variant="h5">Coaches</Typography>
            <Typography variant="h4">{stats.totalCoaches}</Typography>
          </CardContent></Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card><CardContent>
            <Typography variant="h5">Athletes</Typography>
            <Typography variant="h4">{stats.totalAthletes}</Typography>
          </CardContent></Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card><CardContent>
            <Typography variant="h5">Training Plans</Typography>
            <Typography variant="h4">{stats.totalPlans}</Typography>
          </CardContent></Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card><CardContent>
            <Typography variant="h5">Workout Logs</Typography>
            <Typography variant="h4">{stats.totalLogs}</Typography>
          </CardContent></Card>
        </Grid>

      </Grid>
    </Layout>
  );
}
