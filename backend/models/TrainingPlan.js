import mongoose from "mongoose";

const planSchema = mongoose.Schema({
  coachId: { type: mongoose.Schema.Types.ObjectId, ref:"User" },
  athleteId:{ type: mongoose.Schema.Types.ObjectId, ref:"User" },
  title:String,
  workouts:[{ name:String, reps:String, duration:String }],
  date:Date
},{ timestamps:true });

export default mongoose.model("Plan", planSchema);
