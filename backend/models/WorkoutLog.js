import mongoose from "mongoose";

const workoutLogSchema = mongoose.Schema({
  athleteId:{ type: mongoose.Schema.Types.ObjectId, ref:"User" },
  planId:{ type: mongoose.Schema.Types.ObjectId, ref:"Plan" },
  performance:String,
  feedback:String,          // athlete feedback
  coachNote:String,         // ⬅ coach feedback added
  fatigueLevel:Number
},{ timestamps:true });


export default mongoose.model("WorkoutLog", workoutLogSchema);
