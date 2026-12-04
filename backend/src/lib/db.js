import mongoose from 'mongoose'
import dns from 'dns'
import dotenv from 'dotenv'

dns.setServers([
    '1.1.1.1',
])
dotenv.config()
 const connectDB=async()=>{
    try {
       await mongoose.connect(process.env.MONGODB_URI)
       console.log("DB CONNECTED");
       
    } catch (error) {
        console.log("ERROR TO CONNECT DB", error);
        
    }
}
export {connectDB}
