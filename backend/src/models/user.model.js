import mongoose from "mongoose";

 const userSchema=new mongoose.Schema({
    email:{
        type:String,
        unique:true,
        required:true
    },
    fullName:{
        type:String,
        required:true
    },
    Password:{
        type:String,
        required:true,
        minlength:6
    },
    profilePic:{
        type:String,
        default:""
    }
},{
    timestamps:true
})

export const userModel=mongoose.model("User",userSchema)
