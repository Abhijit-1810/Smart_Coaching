import { useState } from "react";
import axios from "../../api/axiosInstance";

export default function CreatePlan() {
  const [title, setTitle] = useState("");
  const [athleteId, setAthleteId] = useState("");
  const [date, setDate] = useState("");
  const [workouts, setWorkouts] = useState([{ name: "", reps: "", duration: "" }]);

  const addWorkout = () => {
    setWorkouts([...workouts, { name: "", reps: "", duration: "" }]);
  };

  const handleChange = (i, key, value) => {
    const temp = [...workouts];
    temp[i][key] = value;
    setWorkouts(temp);
  };

  const submitPlan = async () => {
    try {
      await axios.post("/plans", { title, athleteId, date, workouts });
      alert("Training Plan created successfully!");
    } catch (error) {
      alert("Error creating plan" , error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Create Training Plan</h2>

      <input placeholder="Plan Title" onChange={(e) => setTitle(e.target.value)} />
      <br /><br />

      <input placeholder="Athlete ID" onChange={(e) => setAthleteId(e.target.value)} />
      <br /><br />
      
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <br /><br />

      <h3>Workouts</h3>

      {workouts.map((w, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input placeholder="Exercise Name" onChange={(e) => handleChange(i, "name", e.target.value)} /> 
          <input placeholder="Reps" style={{ width:"80px" }} 
            onChange={(e) => handleChange(i, "reps", e.target.value)} /> 
          <input placeholder="Duration" style={{ width:"100px" }} 
            onChange={(e) => handleChange(i, "duration", e.target.value)} />
        </div>
      ))}

      <button onClick={addWorkout}>+ Add Workout</button>
      <br /><br />

      <button style={{ background: "green", color: "#fff" }} onClick={submitPlan}>
        Save Plan
      </button>
    </div>
  );
}
