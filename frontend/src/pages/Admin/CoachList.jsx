import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function CoachList() {
  const [coaches, setCoaches] = useState([]);

  const loadCoaches = async () => {
    const res = await axios.get("/users/coach");
    setCoaches(res.data);
  };

  const deleteCoach = async (id) => {
    if(!window.confirm("Delete coach account?")) return;
    await axios.delete(`/users/${id}`);
    loadCoaches();
  };

  useEffect(()=>{ loadCoaches(); },[]);

  return (
    <div style={{padding:"30px"}}>
      <h2>👨‍🏫 Coaches</h2>

      <table border="1" cellPadding="10" style={{width:"100%",marginTop:"20px"}}>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {coaches.map(c=>(
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>
                <button style={{color:"red"}} onClick={()=>deleteCoach(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
