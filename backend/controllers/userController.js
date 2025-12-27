import User from "../models/User.js";

// Get all coaches or athletes
export const getUsersByRole = async(req,res)=>{
  const role = req.params.role;
  const list = await User.find({role});
  res.json(list);
};
