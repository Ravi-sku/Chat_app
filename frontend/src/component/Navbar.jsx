
import React from "react";
import { ArrowLeft, Settings, User, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const Navbar = () => {
  const {logout,authUser}=useAuthStore()
  console.log((authUser));
  
  return (
    <nav className="h-12 bg-[#17131f] text-white flex items-center justify-between px-4">

      {/* Left Side */}
      <div className="flex items-center gap-3">

        <h1 className="text-sm font-bold text-violet-300">
          Chatty
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6 text-xs text-gray-300">

        <button className="flex items-center gap-1 hover:text-white">
          <Settings size={14} />
          Settings
        </button>
        {authUser && (<><button className="flex items-center gap-1 hover:text-white">
          <User size={14} />
          Profile
        </button>

        <button className="flex items-center gap-1 hover:text-white" onClick={logout}>
          <LogOut size={14} />
          Logout
        </button>
        </> ) }


      </div>

    </nav>
  );
};

export default Navbar;
