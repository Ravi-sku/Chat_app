import {create} from 'zustand'
import {axiosInstance} from '../lib/axios.js'

// export const useAuthStore=create(function(set){
//     return{
//         isCheckingAuth:true,
//         authUser:null,
//         checkAuth:async function () {
//             try {
//                 const res=await axiosInstance.get('/auth/check')
//                 set({authUser:res.data})
//             } catch (error) {
//                 console.log("Error in checkAuth",error.response);
//                 set({authUser:null})
//             }
//             finally{
//                 set({isCheckingAuth:false})
//             }
//         }
//     }
// })
export const useAuthStore=create((set,get)=>({
    count:0,
    increase:()=>{
        try {
            let currentcount=get().count
            set({count:currentcount+1})
        } catch (error) {
            console.log(error);
            
        }
    }

}))