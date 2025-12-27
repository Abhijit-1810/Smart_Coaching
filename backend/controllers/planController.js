import Plan from "../models/TrainingPlan.js";

// Create plan
export const createPlan = async(req,res)=>{
  const plan = await Plan.create(req.body);
  res.json({msg:"Plan created", plan});
};

// View plans for a coach or athlete
export const getPlans = async(req,res)=>{
  const plans = await Plan.find().populate("athleteId coachId","name email");
  res.json(plans);
};

// Delete plan
export const deletePlan = async(req,res)=>{
  await Plan.findByIdAndDelete(req.params.id);
  res.json({msg:"Plan deleted"});
};
