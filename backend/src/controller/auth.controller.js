import cloudinary from "../lib/cloudinary.js"
import { generateToken } from "../lib/utils.js"
import {userModel} from "../models/user.model.js"
import bcrypt from 'bcryptjs'

export const signup=async (req,res)=>{
    const {fullName,email,Password}= req.body 
    try {
        if(!fullName || !email || !Password) return res.status(400).json({message:"All feild are required"})
        if(Password.length<6){
            return res.status(400).json({message:"Password must be atleast 6 character"})
        }
        const user =await userModel.findOne({email})
        if(user) return res.status(400).json({message:"Email already exist"});

        const salt=await bcrypt.genSalt(10)
        const hashPassword=await bcrypt.hash(Password,salt)

        const newUser =new userModel({
            fullName,
            email,
            Password:hashPassword
        })
        
            await newUser.save();
            generateToken(newUser._id,res)
            res.status(201).json({
                _id:newUser._id,
                fullName:newUser.fullName,
                email:newUser.email,
                profilePic:newUser.profiPic
            })
         

    } catch (error) {
        console.log("Error in signup controller",error.message);
        res.status(500).json({message:"Internal server error"})
        
    }
}

export const login=async(req,res)=>{
    const {email,Password}=req.body

    try {
        const user=await userModel.findOne({email})

        if(!user){
            return res.status(400).json({message:"Invalid credentials"})
        }

        const isPasswordCorrect = await bcrypt.compare(Password,user.Password);

        if(!isPasswordCorrect){
            return res.status(400).json({message:"Invalid password"})
        }

        generateToken(user._id,res)
        res.status(200).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profilePic:user.profilePic
        })
    } catch (error) {
        console.log("Error in login controller",error.message);
        res.status(500).json({message:"Internal server error"})
        
    }

}

export const logout=async(req,res)=>{
    try {
        res.cookie("jwt","",{maxAge:0});
        res.status(200).json({success:true,message:"Logged out successfully"})
    } catch (error) {
        console.log("Error in logout controller",error.message);
        res.status(500).json({message:"Internal Server Error"})
    }
}

export const updateProfileImage=async(req,res)=>{
    try {
        const {profilePic} =req.body
        const userId=req.user._id

        if(!profilePic){
            return res.status(400).json({message:"Profile pic is required"})
        }

        const uploadResponse=await cloudinary.uploader.upload(profilePic)
        const updatedUser=await userModel.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},
            {new:true}
        )
        res.status(200).json(updatedUser)
    } catch (error) {
        console.log("Error in updated profile",error);
        res.status(500).json({message:"Internal server error"})
        
    }
}

export const checkAuth=(req,res)=>{
    try {
        res.status(200).json(req.user)
    } catch (error) {
        console.log("Error in checkAuth controller",error.message);
        res.status(500).json({message:"Internal server error"})
        
    }
}
