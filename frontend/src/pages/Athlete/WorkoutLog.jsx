import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function WorkoutLog() {

  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [performance, setPerformance] = useState("");
  const [feedback, setFeedback] = useState("");
  const [fatigueLevel, setFatigueLevel] = useState(5);

  const loadPlans = async () => {
    const athleteId = localStorage.getItem("userId");
    const res = await axios.get("/plans");

    // filter plans assigned to the logged-in athlete
    setPlans(res.data.filter(p => p.athleteId?._id === athleteId));
  };

  const submitLog = async () => {
    try {
      await axios.post("/workout-log", {
        planId: selectedPlan,
        performance,
        feedback,
        fatigueLevel
      });
      alert("Workout Logged Successfully!");
      setPerformance("");
      setFeedback("");
      setFatigueLevel(5);
    } catch (err) {
      alert("Error submitting log",err);
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  return (
    <div style={{padding:"30px"}}>
      <h2>📝 Workout Log</h2>

      <select onChange={(e) => setSelectedPlan(e.target.value)}>
        <option>Select Training Plan</option>
        {plans.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
      </select>

      <br /><br />

      <textarea
        rows="4"
        placeholder="Performance Summary (What you completed)"
        value={performance}
        onChange={(e) => setPerformance(e.target.value)}
      /><br/><br/>

      <textarea
        rows="4"
        placeholder="Feedback (Difficulty/Notes)"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      /><br/><br/>

      <label>Fatigue Level: {fatigueLevel}/10</label>
      <input type="range" min="1" max="10"
        value={fatigueLevel}
        onChange={(e)=>setFatigueLevel(e.target.value)}
      />

      <br/><br/>

      <button onClick={submitLog} style={{background:"green",color:"#fff"}}>
        Submit Workout
      </button>
    </div>
  );
}
