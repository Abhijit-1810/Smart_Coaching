import { Link } from "react-router-dom";
import "./coach.css"; // optional styling file
import Layout from "../../components/Layout";

export default function CoachDashboard() {
  return (
    <div className="dashboard">
      <h2>🏆 Coach Dashboard</h2>
      <p>Welcome Coach! Manage your athletes and training plans here.</p>

      <div className="dash-grid">
           <Layout role="coach">
              <h2>🏆 Coach Dashboard</h2>
              <p>Create and manage training plans</p>
            </Layout>
        <Link to="/coach/create-plan" className="dash-card">
          <h3>📅 Create Training Plan</h3>
          <p>Assign workouts & schedules to athletes</p>
        </Link>

        <Link to="/coach/plans" className="dash-card">
          <h3>📋 View Training Plans</h3>
          <p>See, Edit or Delete training plans</p>
        </Link>

        <Link to="/coach/athletes" className="dash-card">
          <h3>🏃 Athletes List</h3>
          <p>Track their performance & progression</p>
        </Link>
        <Link to="/coach/logs" className="dash-card">
        <h3>📄 Athlete Logs</h3>
        <p>Review performance & progress</p>
      </Link>
      <Layout role="coach"> ...content here... </Layout>

      </div>
    </div>
  );
}
