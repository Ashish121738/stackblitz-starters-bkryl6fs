import mongoose from "mongoose"

const Userschema = new mongoose.Schema(
  {
    username:{
      type:String,
      required:true,
      unique:true,
      lowercaase:true 
    },
    email:{
      type:String,
      required:true,
      unique:true,
      lowercaase:true,
    },
    password:{
      type:String,
      required:[true,"Please enter your Password"],
    }
   }
  
 ,{imestamps:true}
  )

export const User = mongoose.model("User",Userschema)