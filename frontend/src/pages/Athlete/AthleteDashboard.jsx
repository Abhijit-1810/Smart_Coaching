import { Link } from "react-router-dom";
import "./athlete.css"; // optional styling
import Layout from "../../components/Layout";

export default function AthleteDashboard() {
  return (
    <div className="athlete-dashboard">
      <h2>🏃 Athlete Dashboard</h2>
      <p>Track your training schedule, log workouts & view progress</p>

      <div className="athlete-grid">
          <Layout role="athlete">
          <h2>🏃 Athlete Dashboard</h2>
          <p>Track plans, logs & progress</p>
        </Layout>

        <Link to="/athlete/plans" className="athlete-card">
          <h3>📅 View Assigned Plans</h3>
          <p>See workouts given by your coach</p>
        </Link>

        <Link to="/athlete/workout-log" className="athlete-card">
          <h3>📝 Log Workout</h3>
          <p>Submit daily performance & feedback</p>
        </Link>

        <Link to="/athlete/progress" className="athlete-card">
          <h3>📊 Track Progress</h3>
          <p>Visual progress report & analytics</p>
        </Link>

        <Link to="/athlete/history" className="athlete-card">
        <h3>📊 Workout History</h3>
        <p>View your logged training sessions</p>
        </Link>

        <Link to="/athlete/progress" className="athlete-card">
        <h3>📊 Progress Charts</h3>
        <p>Visual improvement graphs</p>
        </Link>
        <Layout role="athlete"> ...content here... </Layout>

      </div>
    </div>
  );
}
