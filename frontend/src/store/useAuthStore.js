import {create} from 'zustand'
import {axiosInstance} from '../lib/axios.js'
import toast from 'react-hot-toast'

export const useAuthStore=create(function(set,get){
    return{
        isCheckingAuth:true,
        isSigningUp:false,
        authUser:null,
        isloging:false,
        isUpdating:false,
checkAuth:async function () {
            try {
                const res=await axiosInstance.get('/auth/check')
                set({authUser:res.data})
            } catch (error) {
                console.log("Error in checkAuth",error.response);
                set({authUser:null})
            }
            finally{
                set({isCheckingAuth:false})
            }  
        },

signUp: async (newUser) => {
  set({ isSigningUp: true });

  try {
    const res = await fetch(
      'http://localhost:5000/api/auth/signup',
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(newUser)
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Signup failed");
    }

    set({ authUser: data });
    toast.success("Account created successfully");

  } catch (error) {
    console.log(error);
    toast.error(error.message || "Something went wrong");

  } finally {
    set({ isSigningUp: false });
  }
},

logout: async()=>{
    try {
        const res=await axiosInstance.post('/auth/logout')
        set({authUser:null})
        toast.success("Logged out successfully")
    } catch (error) {
        toast.error(error.response.data.message)
    }
},

login:async(User)=>{
  set({isloging:true})
  try {
   const res= await axiosInstance.post('/auth/login',User)
   set({authUser:res.data})
  } catch (error) {
    toast.error(error.response.data.message || error.message)
  }
  finally{
    set({isloging:false})
  }
},
UpdateProfile:async(data)=>{
  set({isUpdating:true})
  try {
    const res=await axiosInstance.put('/auth/update-profile',data)
    set({authUser:res.data})
    toast.success("Profile update successfully")
  } catch (error) {
    toast.error(error.response.data.message || error.message) 
  }
  finally{
    set({isUpdating:false})
  }
}
}
})
// export const useAuthStore=create((set,get)=>({
//     count:0,
//     increase:function(){
//         try {
//             set({count:this.count +1 })
//         } catch (error) {
//             console.log(error);
//         }
//     }

// }))

