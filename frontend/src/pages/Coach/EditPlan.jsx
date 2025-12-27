import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import { useParams } from "react-router-dom";

export default function EditPlan() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);

  const loadPlan = async () => {
    const res = await axios.get(`/plans/${id}`);
    setPlan(res.data);
  };

  const updatePlan = async () => {
    await axios.put(`/plans/${id}`, plan);
    alert("Plan Updated!");
  };

  const updateWorkout = (i, key, value) => {
    const updated = { ...plan };
    updated.workouts[i][key] = value;
    setPlan(updated);
  };

  useEffect(() => { loadPlan(); }, []);

  if (!plan) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Edit Training Plan</h2>

      <input value={plan.title} onChange={(e)=>setPlan({...plan,title:e.target.value})}/>
      <br /><br />

      <h3>Workouts</h3>
      {plan.workouts.map((w, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input value={w.name} onChange={(e)=>updateWorkout(i,"name",e.target.value)} />
          <input value={w.reps} onChange={(e)=>updateWorkout(i,"reps",e.target.value)} style={{ width:"80px" }} />
          <input value={w.duration} onChange={(e)=>updateWorkout(i,"duration",e.target.value)} style={{ width:"100px" }} />
        </div>
      ))}

      <button style={{ background:"green",color:"#fff" }} onClick={updatePlan}>
        Save Changes
      </button>
    </div>
  );
}
