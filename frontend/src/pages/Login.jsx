
import React, { useState } from "react";
import {
  MessageSquare,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2
} from "lucide-react";
import { Link } from "react-router";
import AuthImagePattern from "../component/AuthPattern";
import { useAuthStore } from "../store/useAuthStore";
import toast  from 'react-hot-toast'



const LoginPage = () => {
  const [formData,setFormData]=useState({
    email:"",
    Password:""
  })
  const {isloging,login}=useAuthStore()
  const [showPassword,setShowPassword]=useState(false)
  const isValidform=()=>{
      if(!formData.email.trim())  {
      toast.error("email is required")
      return  false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))  {
      toast.error("Please enter a valid email address")
      return  false
    };
     if(!formData.Password.trim())  {
      toast.error("password is required")
      return  false
    }
    if(formData.Password.length<6)  {
      toast.error("Password must be atleast 6 character")
      return false}
      return true
  }
  const handleSubmit=(e)=>{
    e.preventDefault()
    let success=isValidform()
    if(success){
      login(formData)
    }
  }
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">

        <div className="w-full max-w-md space-y-8">

          {/* Heading */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2">

              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageSquare className="size-6 text-primary" />
              </div>

              <h1 className="text-2xl font-bold mt-2">
                Welcome Back
              </h1>

              <p className="text-base-content/60">
                Login to your account
              </p>

            </div>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Email */}
            <div className="form-control">

              <label className="label">
                <span className="label-text font-medium">
                  Email
                </span>
              </label>

              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-base-content/40" />
                </div>

                <input
                  type="email"
                  className="input input-bordered w-full pl-5"
                  placeholder="you@gmail.com"
                  value={formData.email}
                  onChange={(e)=>{setFormData({...formData,email:e.target.value})}}
                  
                />

              </div>
            </div>

            {/* Password */}
            <div className="form-control">

              <label className="label">
                <span className="label-text font-medium">
                  Password
                </span>
              </label>

              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-base-content/40" />
                </div>

                <input
                  type={showPassword?"text":"password"}
                  className="input input-bordered w-full pl-5 pr-10"
                  placeholder="********"
                  value={formData.Password}
                  onChange={(e)=>{setFormData({...formData,Password:e.target.value})}}
                />

                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={()=>setShowPassword(!showPassword)}
                >{showPassword ?(<Eye className="size-5 text-base-content/40" /> ):(<EyeOff className="size-5 text-base-content/40" />)}
                </button>


              </div>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn btn-primary w-full" disabled={isloging}>
              {isloging ? <Loader2 className='size-5 animate-spin'/> : "login"}
            </button>

          </form>

          {/* Signup Link */}
          <div className="text-center">
            <p className="text-base-content/60">
              Don't have an account?{" "}
              <Link to="/signup" className="link link-primary">
                Create Account
              </Link>
            </p>
          </div>

        </div>
      </div>

      {/* Right Side */}
      <AuthImagePattern
        title="Welcome Back!"
        subtitle="Login to continue your conversations and stay connected with your friends."
      />

    </div>
  );
};

export default LoginPage;
