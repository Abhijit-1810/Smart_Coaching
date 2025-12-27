import { Link } from "react-router-dom";
import "./admin.css";
import Layout from "../../components/Layout";


export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <h2>💼 Admin Dashboard</h2>
      <p>System overview and management panel</p>

      <div className="admin-grid">
         <Layout role="admin">
          <h2>💼 Admin Dashboard</h2>
          <p>Manage coaches, athletes, and system data</p>
        </Layout>
        <Layout role="admin"> ...content here... </Layout>

        <Link to="/admin/coaches" className="admin-card">
          <h3>👨‍🏫 Coaches</h3>
          <p>View & manage all coaches</p>
        </Link>

        <Link to="/admin/athletes" className="admin-card">
          <h3>🏃 Athletes</h3>
          <p>View & manage athlete accounts</p>
        </Link>

        <Link to="/admin/stats" className="admin-card">
          <h3>📊 System Analytics</h3>
          <p>Total users, plans & logs overview</p>
        </Link>

        <Link to="/admin/add-user" className="admin-card">
          <h3>➕ Add User</h3>
          <p>Create coach/athlete/admin</p>
        </Link>
         <Link to="/admin/stats" className="admin-card">
        <h3>📊 Stats Overview</h3>
        <p>View total data in system</p>
      </Link>
      </div>
    </div>
  );
}
