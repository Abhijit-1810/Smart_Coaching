import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import CoachDashboard from "./pages/Coach/CoachDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AthleteDashboard from "./pages/Athlete/AthleteDashboard";
import ProtectedRoute from "./utils/ProtectedRoute.js";
import AuthProvider from "./context/AuthContext.jsx";
import CreatePlan from "./pages/Coach/CreatePlan";
import PlanList from "./pages/Coach/PlanList";
import EditPlan from "./pages/Coach/Editplan";
import AthletePlans from "./pages/Athlete/AthletePlans";
import WorkoutLog from "./pages/Athlete/WorkoutLog";
import WorkoutHistory from "./pages/Athlete/WorkoutHistory";
import ProgressCharts from "./pages/Athlete/ProgressCharts";
import CoachList from "./pages/Admin/CoachList";
import AthleteList from "./pages/Admin/AthleteList";
import AddUser from "./pages/Admin/AddUser";
import AdminStats from "./pages/Admin/AdminStats";
import CoachLogs from "./pages/Coach/CoachLogs";
import ProtectedRoute from "./utils/ProtectedRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/coaches" element={<ProtectedRoute role="admin"><CoachList /></ProtectedRoute>} />
          <Route path="/admin/athletes" element={<ProtectedRoute role="admin"><AthleteList /></ProtectedRoute>} />
          <Route path="/admin/add-user" element={<ProtectedRoute role="admin"><AddUser /></ProtectedRoute>} />
          <Route path="/admin/stats" element={<ProtectedRoute role="admin"><AdminStats /></ProtectedRoute>} />

          <Route path="/coach" element={<ProtectedRoute role="coach"><CoachDashboard /></ProtectedRoute>} />
          <Route path="/coach/create-plan" element={<ProtectedRoute role="coach"><CreatePlan /></ProtectedRoute>} />
          <Route path="/coach/plans" element={<ProtectedRoute role="coach"><PlanList /></ProtectedRoute>} />
          <Route path="/coach/edit-plan/:id" element={<ProtectedRoute role="coach"><EditPlan /></ProtectedRoute>} />
          <Route path="/coach/logs" element={<ProtectedRoute role="coach"><CoachLogs /></ProtectedRoute>} />

          <Route path="/athlete" element={<ProtectedRoute role="athlete"><AthleteDashboard /></ProtectedRoute>} />
          <Route path="/athlete/plans" element={<ProtectedRoute role="athlete"><AthletePlans /></ProtectedRoute>} />
          <Route path="/athlete/workout-log" element={<ProtectedRoute role="athlete"><WorkoutLog /></ProtectedRoute>} />
          <Route path="/athlete/history" element={<ProtectedRoute role="athlete"><WorkoutHistory /></ProtectedRoute>} />
          <Route path="/athlete/progress" element={<ProtectedRoute role="athlete"><ProgressCharts /></ProtectedRoute>} />
          <Route path="/athlete/progress" element={<ProtectedRoute role="protected"><ProtectedRoute /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
