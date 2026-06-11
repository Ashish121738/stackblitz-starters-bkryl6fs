import { Timestamp } from "mongodb"
import mongoose from "mongoose"
import { subtodo } from "./sub_todo.models"
 const todo= new mongoose.Schema(
  {
    content:{
      type:String,
      required:true,
    },
    complete:{
      type:Boolean,
      default:false,
    },
    createdBy:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
    subtodo:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"sub-todo"
      }
    ]

 },{Timestamps:true})

 export const todo = mongoose.model("Todo",todo)

