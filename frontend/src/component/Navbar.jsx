
import React from "react";
import { Settings, User, LogOut, MessageSquare } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router";

const Navbar = () => {
  const {logout,authUser}=useAuthStore()
  const navigate=useNavigate()
  
  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-base-300 bg-base-100/95 text-base-content backdrop-blur px-4 sm:px-6">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between">

      {/* Left Side */}
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-1"
        onClick={()=>navigate('/')}
        aria-label="Go to chat"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-content">
          <MessageSquare size={18} />
        </span>
        <h1 className="text-lg font-bold tracking-tight text-primary">
          Chatty
        </h1>
      </button>

      {/* Right Side */}
      <div className="flex items-center gap-1 sm:gap-2">

        <button className="btn btn-ghost btn-sm gap-2" onClick={()=>navigate('/setting')}>
          <Settings size={16} />
          <span className="hidden sm:inline">Settings</span>
        </button>
        {authUser && (<><button className="btn btn-ghost btn-sm gap-2" onClick={()=>navigate('/profile')}>
          <User size={16}  />
          <span className="hidden sm:inline">Profile</span>
        </button>

        <button className="btn btn-ghost btn-sm gap-2" onClick={logout}>
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
        </> ) }


      </div>
      </div>
    </nav>
  );
};

export default Navbar;
