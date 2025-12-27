import User from "../models/User.js";
import Plan from "../models/TrainingPlan.js";
import WorkoutLog from "../models/WorkoutLog.js";

export const getAdminStats = async (req,res)=>{
  try{
    const totalUsers = await User.countDocuments();
    const totalCoaches = await User.countDocuments({role:"coach"});
    const totalAthletes = await User.countDocuments({role:"athlete"});
    const totalPlans = await Plan.countDocuments();
    const totalLogs = await WorkoutLog.countDocuments();

    res.json({
      totalUsers,
      totalCoaches,
      totalAthletes,
      totalPlans,
      totalLogs
    });

  }catch(err){
    res.status(500).json({msg:"Error fetching stats"});
  }
};
