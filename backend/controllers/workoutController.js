import WorkoutLog from "../models/WorkoutLog.js";

export const addWorkoutLog = async (req, res) => {
  try {
    const log = await WorkoutLog.create(req.body);
    res.json({ msg: "Workout logged", log });
  } catch(e){
    res.status(400).json({ msg:"Error logging workout" });
  }
};

export const getLogsByAthlete = async (req,res)=>{
  const athleteId = req.params.id;
  const logs = await WorkoutLog.find({ athleteId }).populate("planId","title");
  res.json(logs);
};

export const getAllLogsForCoach = async (req,res)=>{
  try{
    const logs = await WorkoutLog.find()
      .populate("planId", "title")
      .populate("athleteId", "name email");
    res.json(logs);
  }catch(err){
    res.status(500).json({ msg:"Error fetching logs" });
  }
};


export const addCoachFeedback = async(req,res)=>{
  try{
    const { note } = req.body;
    const log = await WorkoutLog.findByIdAndUpdate(
      req.params.id,
      { coachNote:note },
      { new:true }
    );
    res.json({msg:"Feedback added", log});
  }catch(err){
    res.status(400).json({msg:"Error adding feedback"});
  }
};