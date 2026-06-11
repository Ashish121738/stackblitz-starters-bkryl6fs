import mongoose from "mongoose"

const sub_todo = new mongoose.Schema(
  {
    content:{
      type:String,
      required:true,

    },
    complete:{
      type:Boolean,
      default:false
    },
    createdBy:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    }
  },
{timestamps:true})

export const subtodo = mongoose.model("sub-todo",sub_todo)