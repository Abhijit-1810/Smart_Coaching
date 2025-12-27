import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function AthleteList() {
  const [athletes, setAthletes] = useState([]);

  const loadAthletes = async () => {
    const res = await axios.get("/users/athlete");
    setAthletes(res.data);
  };

  const deleteAthlete = async (id) => {
    if (!window.confirm("Delete athlete account?")) return;
    await axios.delete(`/users/${id}`);
    loadAthletes();
  };

  useEffect(() => { loadAthletes(); }, []);

  return (
    <div style={{ padding:"30px" }}>
      <h2>🏃 Athlete List</h2>

      <table border="1" cellPadding="10" style={{ width:"100%", marginTop:"20px" }}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {athletes.map((a) => (
            <tr key={a._id}>
              <td>{a.name}</td>
              <td>{a.email}</td>
              <td><button style={{ color:"red" }} onClick={() => deleteAthlete(a._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {athletes.length === 0 && <p>No athletes found 🕒</p>}
    </div>
  );
}
