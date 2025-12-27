import {  useState } from "react";
import axios from "../../api/axiosInstance";
import { Link } from "react-router-dom";

export default function PlanList() {
  const [plans, setPlans] = useState([]);

  const loadPlans = async () => {
    try {
      const res = await axios.get("/plans");
      setPlans(res.data);
    } catch (err) {
      alert("Failed to load plans" , err);
    }
  };

  const deletePlan = async (id) => {
    if (!window.confirm("Delete this training plan?")) return;
    try {
      await axios.delete(`/plans/${id}`);
      loadPlans();
    } catch (err) {
      alert("Error deleting plan" , err);
    }
  };

//   useEffect(() => {
//     loadPlans();
//   }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>📋 Training Plans</h2>

      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Athlete</th>
            <th>Coach</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {plans.map((p) => (
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>{p.athleteId?.name || "N/A"}</td>
              <td>{p.coachId?.name || "You"}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>

              <td>
                <Link to={`/coach/edit-plan/${p._id}`}>
                  <button style={{ marginRight: "10px" }}>Edit</button>
                </Link>
                <button style={{ color: "red" }} onClick={() => deletePlan(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
